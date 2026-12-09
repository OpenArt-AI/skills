// Builds an Agent Skills discovery index (RFC v0.2.0) and deterministic .tar.gz archives for skills/.
//
//   node .github/scripts/build-discovery.mjs --tag v0.4.0 --out dist
//   node .github/scripts/build-discovery.mjs --tag v0.4.0 --out dist --base-url http://127.0.0.1:8080/.well-known/agent-skills
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";

const REPO = "OpenArt-AI/skills";
const SCHEMA_URL = "https://schemas.agentskills.io/discovery/0.2.0/schema.json";
const SKILL_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SKILL_NAME_LENGTH = 64;
const MAX_DESCRIPTION_LENGTH = 1024;
const TAR_BLOCK_BYTES = 512;
const USTAR_NAME_MAX_BYTES = 100;

const compareAscii = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function fail(message) {
  console.error(`Discovery build failed: ${message}`);
  process.exit(1);
}

// SKILL.md frontmatter here is flat `key: value` lines; anything richer fails the build rather than parsing wrong.
function parseFrontmatter(markdown, filePath) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) fail(`Missing YAML frontmatter in ${filePath}`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (line.trim() === "") continue;
    const field = line.match(/^([A-Za-z0-9_-]+):[ \t]*(.*)$/);
    if (!field) fail(`${filePath}: frontmatter line is not a one-line \`key: value\`: ${line}`);
    data[field[1]] = field[2].trim();
  }
  for (const key of ["name", "description"]) {
    if (!data[key] || /^[|>"'[{#*&!%@`]|\s#/.test(data[key]) || /^(?:null|~|true|false|[+-]?\.?\d[\d.]*)$/i.test(data[key])) {
      fail(`${filePath}: frontmatter ${key} must be a non-empty plain one-line string`);
    }
  }
  // The skills CLI silently skips index entries whose description exceeds the RFC's 1024 characters.
  if (data.description.length > MAX_DESCRIPTION_LENGTH) {
    fail(`${filePath}: description is ${data.description.length} characters, over ${MAX_DESCRIPTION_LENGTH}`);
  }
  return data;
}

function collectSkillFiles(skillDir, skillName) {
  const files = [];
  const walk = (relDir) => {
    const absDir = relDir ? join(skillDir, relDir) : skillDir;
    for (const entry of readdirSync(absDir).sort(compareAscii)) {
      const relPath = relDir ? `${relDir}/${entry}` : entry;
      const absPath = join(absDir, entry);
      const stat = lstatSync(absPath);
      if (stat.isDirectory()) {
        walk(relPath);
      } else if (stat.isFile()) {
        files.push({
          relPath,
          bytes: readFileSync(absPath),
          executable: (stat.mode & 0o111) !== 0,
        });
      } else {
        fail(`Unsupported non-regular file in skills/${skillName}: ${relPath}`);
      }
    }
  };
  walk("");
  files.sort((a, b) => compareAscii(a.relPath, b.relPath));
  return files;
}

function writeOctal(header, offset, length, value) {
  const max = 8 ** (length - 1) - 1;
  if (!Number.isInteger(value) || value < 0 || value > max) {
    fail(`Tar octal field overflow: ${value}`);
  }
  header.write(`${value.toString(8).padStart(length - 1, "0")}\0`, offset, length, "ascii");
}

function createTarHeader(relPath, size, executable) {
  if (Buffer.byteLength(relPath, "utf8") > USTAR_NAME_MAX_BYTES) {
    fail(`Archive path exceeds ${USTAR_NAME_MAX_BYTES} bytes: ${relPath}`);
  }
  const header = Buffer.alloc(TAR_BLOCK_BYTES);

  header.write(relPath, 0, USTAR_NAME_MAX_BYTES, "utf8");
  writeOctal(header, 100, 8, executable ? 0o755 : 0o644);
  writeOctal(header, 108, 8, 0);
  writeOctal(header, 116, 8, 0);
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, 0);
  header.fill(0x20, 148, 156);
  header[156] = 0x30;
  header.write("ustar\0", 257, 6, "ascii");
  header.write("00", 263, 2, "ascii");
  writeOctal(header, 329, 8, 0);
  writeOctal(header, 337, 8, 0);

  let checksum = 0;
  for (const byte of header) checksum += byte;
  header.write(`${checksum.toString(8).padStart(6, "0")}\0 `, 148, 8, "ascii");
  return header;
}

function createTarGz(files) {
  const chunks = [];
  for (const { relPath, bytes, executable } of files) {
    chunks.push(createTarHeader(relPath, bytes.length, executable), bytes);
    const pad = (TAR_BLOCK_BYTES - (bytes.length % TAR_BLOCK_BYTES)) % TAR_BLOCK_BYTES;
    if (pad > 0) chunks.push(Buffer.alloc(pad));
  }
  chunks.push(Buffer.alloc(TAR_BLOCK_BYTES * 2));

  const gz = gzipSync(Buffer.concat(chunks), { level: 9 });
  // Zero mtime and pin OS byte to Unix so macOS (0x13) and Linux (0x03) emit identical archives.
  gz.writeUInt32LE(0, 4);
  gz[9] = 0x03;
  return gz;
}

function buildDiscovery({ tag, outDir, baseUrl }) {
  const skillsDir = resolve("skills");
  const skillDirs = readdirSync(skillsDir).sort(compareAscii);
  if (skillDirs.length === 0) fail("No skills found in skills/");

  mkdirSync(outDir, { recursive: true });

  const skills = [];
  let archiveCount = 0;
  let skillMdCount = 0;

  for (const dirName of skillDirs) {
    const absSkillDir = join(skillsDir, dirName);
    if (dirName.length > MAX_SKILL_NAME_LENGTH || !SKILL_NAME_RE.test(dirName)) {
      fail(`Invalid skill directory name: ${dirName}`);
    }

    const files = collectSkillFiles(absSkillDir, dirName);
    const skillMd = files.find((file) => file.relPath === "SKILL.md");
    if (!skillMd) fail(`Missing SKILL.md in skills/${dirName}`);

    const frontmatter = parseFrontmatter(skillMd.bytes.toString("utf8"), `skills/${dirName}/SKILL.md`);
    if (frontmatter.name !== dirName) {
      fail(`skills/${dirName}/SKILL.md: frontmatter name "${frontmatter.name}" does not match directory "${dirName}"`);
    }

    const isSingleFile = files.length === 1 && files[0].relPath === "SKILL.md";
    if (isSingleFile) {
      const artifactName = `${dirName}.SKILL.md`;
      if (baseUrl) writeFileSync(join(outDir, artifactName), skillMd.bytes);
      skills.push({
        name: dirName,
        type: "skill-md",
        description: frontmatter.description,
        url: baseUrl
          ? `${baseUrl}/${artifactName}`
          : `https://raw.githubusercontent.com/${REPO}/${tag}/skills/${dirName}/SKILL.md`,
        digest: `sha256:${sha256(skillMd.bytes)}`,
      });
      skillMdCount += 1;
    } else {
      const artifactName = `${dirName}.tar.gz`;
      const archive = createTarGz(files);
      writeFileSync(join(outDir, artifactName), archive);
      skills.push({
        name: dirName,
        type: "archive",
        description: frontmatter.description,
        url: baseUrl
          ? `${baseUrl}/${artifactName}`
          : `https://github.com/${REPO}/releases/download/${tag}/${artifactName}`,
        digest: `sha256:${sha256(archive)}`,
      });
      archiveCount += 1;
    }
  }

  const index = { $schema: SCHEMA_URL, skills };
  writeFileSync(join(outDir, "index.json"), `${JSON.stringify(index, null, 2)}\n`);
  console.log(
    `Built discovery index for ${tag}: ${skills.length} skills (${archiveCount} archive, ${skillMdCount} skill-md).`,
  );
}

const { values } = parseArgs({
  options: {
    tag: { type: "string" },
    out: { type: "string" },
    "base-url": { type: "string" },
  },
});
if (!values.tag) fail("--tag is required");
if (!values.out) fail("--out is required");
buildDiscovery({ tag: values.tag, outDir: resolve(values.out), baseUrl: values["base-url"]?.replace(/\/+$/, "") });
