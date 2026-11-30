// skills/ is a copy of packages in the skills source repository. Syncing replaces it with the packages
// .github/skills-source.json lists, read from a local checkout at a pushed commit, and records that commit
// and each file's SHA-256. --check compares skills/ with the record without the source.
//
//   node .github/scripts/sync-skills.mjs --source <checkout of the skills source> [--ref origin/main]
//   node .github/scripts/sync-skills.mjs --check
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const RECORD = ".github/skills-source.json";

const readRecord = () => JSON.parse(readFileSync(join(ROOT, RECORD), "utf8"));
const sorted = (entries) => Object.fromEntries([...entries].sort(([a], [b]) => (a < b ? -1 : 1)));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const git = (source, args) =>
  execFileSync("git", ["-C", source, ...args], { maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "pipe"] });

function fail(message) {
  console.error(`Skill sync failed: ${message}`);
  process.exit(1);
}

function skillFiles() {
  const files = [];
  const walk = (path) => {
    const stat = lstatSync(join(ROOT, path));
    if (stat.isDirectory()) {
      for (const name of readdirSync(join(ROOT, path))) walk(`${path}/${name}`);
    } else if (stat.isFile()) {
      files.push([path, sha256(readFileSync(join(ROOT, path)))]);
    } else {
      fail(`Not a regular file: ${path}`);
    }
  };
  walk("skills");
  return sorted(files);
}

function sync(source, ref) {
  const record = readRecord();
  const commit = git(source, ["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`]).toString().trim();
  if (!git(source, ["branch", "--remotes", "--contains", commit]).toString().trim()) {
    fail(`${commit} is on no remote branch; push it, fetch and sync again`);
  }

  const files = new Map();
  for (const [name, packagePath] of Object.entries(record.skills)) {
    const prefix = packagePath.replace(/\/+$/, "");
    const entries = git(source, ["ls-tree", "-r", "-z", "--full-tree", commit, "--", prefix])
      .toString()
      .split("\0")
      .filter(Boolean);
    if (entries.length === 0) fail(`${prefix} has no files at ${commit}`);
    for (const entry of entries) {
      const [meta, path] = entry.split("\t");
      const [mode, type, object] = meta.split(" ");
      if (type !== "blob" || (mode !== "100644" && mode !== "100755")) {
        fail(`Not a regular file at ${commit}: ${path}`);
      }
      files.set(`skills/${name}/${path.slice(prefix.length + 1)}`, {
        bytes: git(source, ["cat-file", "blob", object]),
        executable: mode === "100755",
      });
    }
  }

  rmSync(join(ROOT, "skills"), { recursive: true, force: true });
  for (const [path, { bytes, executable }] of files) {
    mkdirSync(dirname(join(ROOT, path)), { recursive: true });
    writeFileSync(join(ROOT, path), bytes, { mode: executable ? 0o755 : 0o644 });
  }
  const updated = {
    commit,
    skills: sorted(Object.entries(record.skills)),
    files: sorted([...files].map(([path, { bytes }]) => [path, sha256(bytes)])),
  };
  writeFileSync(join(ROOT, RECORD), `${JSON.stringify(updated, null, 2)}\n`);
  console.log(
    `Synced ${Object.keys(updated.skills).length} skills, ${files.size} files, from source commit ${commit.slice(0, 7)}.`,
  );
  console.log("Review git diff, then run the checks in .github/workflows/validate.yml.");
}

function check() {
  const record = readRecord();
  const actual = skillFiles();
  const problems = [];
  for (const path of Object.keys(record.files)) {
    if (!(path in actual)) problems.push(`missing: ${path}`);
  }
  for (const [path, hash] of Object.entries(actual)) {
    if (!(path in record.files)) problems.push(`not from the source: ${path}`);
    else if (record.files[path] !== hash) problems.push(`changed: ${path}`);
  }
  const names = new Set(Object.keys(actual).map((path) => path.split("/")[1]));
  for (const name of Object.keys(record.skills)) {
    if (!names.has(name)) problems.push(`listed but not synced: ${name}`);
  }
  for (const name of names) {
    if (!(name in record.skills)) problems.push(`not listed: skills/${name}`);
  }
  if (problems.length > 0) fail(`skills/ differs from ${RECORD}:\n${problems.join("\n")}`);
  console.log(`skills/ matches source commit ${record.commit.slice(0, 7)}.`);
}

const { values } = parseArgs({
  options: { source: { type: "string" }, ref: { type: "string" }, check: { type: "boolean" } },
});
try {
  if (values.check) {
    if (values.source !== undefined || values.ref !== undefined) fail("--check takes no source");
    check();
  } else {
    if (!values.source) fail("--source is required: a local checkout of the skills source repository");
    sync(resolve(values.source), values.ref ?? "origin/main");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}
