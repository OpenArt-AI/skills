# OpenArt Ad Variation

Create and revise complete presenter-led ads through OpenArt MCP.
The skill covers reference analysis, adaptation, scripts, performance, B-roll, captions, motion, sound,
source-preserving edits, timing, review and delivery. Image, video, audio and all other supported operations
must use OpenArt MCP. The agent chooses supplementary tools only for operations OpenArt MCP does not provide.

This workflow is bundled in the OpenArt plugin for Claude and installs into other agents with
`npx skills add OpenArt-AI/skills`; either way it needs the OpenArt MCP server connected. In ChatGPT
and Codex, use the OpenArt app from the OpenAI directory instead. Keep [SKILL.md](SKILL.md) with its
guides, references and examples.

Prepare prompts and the readable Script Plan together, show exact speech and screen text plus edit intent,
and obtain approval before generating. Default video mode is Seedance 2.5 Draft; explicit high-quality
requests use Seedance 2.5 full quality. Disclose changes to supplied creative input and offer the revised
or exact-original choice under the shared workflow. Pure edits need no unnecessary generation.

In an agent that runs commands on your computer, the video model makes clean
pictures and the edit is made afterwards on your computer: cuts and joins, supporting pictures over the
speech, captions that follow it, titles, graphics and the final mix, with every word exactly as written.
You see previews with the edit in place, and changing a word or a cut is a new render, not a new
generation. The first time, the agent says what it needs to set up on your computer and asks before
installing anything. In other hosts, cuts, captions, mixing and rendering need media editing tools where
the agent runs.

A presenter generated for new material is first created as a multi-angle character image and shown to you.
Once you accept it, it is used in every generation, revision and variant, so the presenter stays the same
person. With no photo, the presenter is designed for your product and audience. From your own photos, the
image is built from them and used together with them. When your own ad footage shows the presenter, that
footage is the reference. It is listed in the plan with its cost, and you can skip it.

Music follows the original context-sensitive sound principles. Preserve supplied source audio when
required; plan appropriate BGM for finished ads, with deliberate exceptions such as unscored interviews.

For a video commission, deliver the complete video and requested variants, not just advice. Use the simplest sufficient editing method; no editable project, component framework, material manifest or rebuild instructions are required. For a strategy-only request, deliver the strategy without generating media.
