---
name: pgc
description: Generate professional presenter-led PGC footage with Seedance through OpenArt MCP. Use for camera-facing product reviews, expert explainers, educational presentations and scripted spokesperson takes with deliberate lighting and stable camera framing. Includes intake, full reference analysis, script, performance, multi-clip continuity and audiovisual QA. Continuous presenter takes with native speech; no B-roll. Casual phone-native lifestyle sharing belongs to UGC.
---

# OpenArt PGC

Before interpreting any brief, script or timecoded draft, read
[intent and script development](references/intent-and-script-development.md). Preserve the intended message,
required facts and exact keywords; actively improve expression, reasoning, actions and flexible beat timing
in this skill's style. Input detail is not an instruction to execute verbatim. Explicit exact-execution
constraints and an approved version requested unchanged remain locked.

When the Script Plan revises supplied creative input, END that response by briefly explaining what changed
and why, then ask whether to use the revised script or follow the original input exactly. Resolve that
version choice before generation under [generation approval](references/generation-approval.md);
a Draft/full-quality choice alone is not acceptance of the rewrite.

Before authoring, read [shared video experience](references/video-experience.md) and
[product understanding](references/product-understanding.md). Before a generation decision, read
[generation approval](references/generation-approval.md), including native question UI and wording examples.
Complete the full prompt and its matching readable Script Plan before showing either for approval; keep
all spoken and on-screen text in that same version. Default to Seedance 2.5 Draft preview; explicit
high-quality/full-quality delivery defaults directly to Seedance 2.5. Reuse clear approval or an explicit
approval waiver. These shared rules own the experience flow across every video and variant.
For presenter-led promotions, also read [opening hooks](references/opening-hooks.md): establish relevance
in the first 3–5 seconds and show the product from the first image without forcing a spoken brand pitch.

Before the Script Plan fixes any on-screen text or clip count, read section 1 of
[finishing on this machine](references/finishing-execution.md), which says whether this video uses
finishing. When it does, read the rest of it, and [finishing craft](references/finishing-craft.md) before
building the added layer. When finishing needs its one-time setup on this computer, ask for it in the Script
Plan review and generate once the tools work, as section 2 of that guide describes.

The presenter gets a character sheet: a generated image of them from several angles, made before the video
and used as a reference in every generation, revision and variant, so they stay the same person. Before
showing the Script Plan, read [characters](references/character-sheet.md). When the user gave no image of
the presenter, design the presenter for this message and audience and generate the sheet from text. When
they gave photos, build the sheet from the photos and use both together. A recording the user supplied of
the presenter is the reference in place of a sheet. Say it in one sentence in the Script Plan review,
generate the sheets after the user's go-ahead, and ask the preview or full-quality choice in the reply that
shows them.

Read the entrypoint and these shared workflow guides, then follow the relevant references linked below.
Supporting Markdown is loaded on demand, not automatically in full. Read reference-analysis guides
for uploaded reference videos, product research for product URLs, direction before authoring, OpenArt
execution before fixing references, duration or request counts, and review before acceptance. Follow nested
links when that decision requires them.

PGC here means deliberately produced, camera-facing presenter footage: a considered camera position,
controlled lighting, clear sound and purposeful explanation. A studio, desk, workshop or well-lit home setup
can all fit. The speaker can be warm and conversational; professional does not mean rigid or an announcer voice.
Use this route for reviews, explainers, tutorials and spokesperson presentations within the footage boundary.
Casual selfie-style daily sharing is a different creative mode, not a lower-quality version of PGC.

Each generation is clean presenter footage: one continuous take with its generated speech and appropriate
native background music. Music is normally light and subordinate to the explanation; omit it for unscored
formats or explicit clean-dialogue requests. OpenArt Dub Video can make a language version of an accepted
take; see [OpenArt execution](references/openart-execution.md).

Where finishing is on, deliver one finished video: the accepted takes joined in script order, with
captions that follow the speech and any on-screen words the brief asks for, such as a name line, a price
or an end card, added after generation exactly as written. A single take with no added words is delivered
as generated, and a user who asks for clean footage gets the takes as they are.

Where finishing is off, deliver the takes as independent Seedance clips in script order with their
generation records, ready for the user's later editing. Do not concatenate, trim, composite, caption, add
music in post or dub through an external pipeline.
For installation and input/output expectations, see [README](README.md).

Match the user's conversation language and requested spoken language. A prompt's direction language does not
determine the language of its dialogue. Honor an explicit prompt-only request without submitting generation.

Before authoring or revising prompts, read [creative preflight](references/creative-preflight.md).
Product images and a short brief are a valid starting point; actively design progression and
performance within this skill's boundary. Audit the final prompt for unjustified restrictions before submission.

## Establish the footage brief

Read existing decisions and material before asking questions. Establish the intended message, presenter,
spoken language, aspect ratio, target speech length, requested Seedance version if any, and fixed choices.
Use [intake and script](references/intake-and-script.md) to classify references, develop missing copy, and record
what stays or changes. Do not demand personal uploads when a fictional presenter is appropriate.

For a supplied video, use [reference understanding](references/reference-understanding.md): examine the whole
source, including sound and ending, and separate its performance from its editing and graphic treatment.
Transfer the requested delivery, framing and rhetorical structure into presenter footage. A creative reference
does not automatically supply the target person's identity, voice or product claims.

If the user needs an exact edit of source footage or a finished ad with supporting visuals, explain that this
workflow makes new presenter takes: it does not edit source footage or add supporting shots. Do not silently
promise that a new take preserves source pixels, timing or audio.

Before developing or improving copy, read [recommendation writing](references/recommendation-writing.md) and
[latte reference script](references/recommendation-examples.md). Build specific reasons and meaningful same-shot
product use before adding performance directions. Professional presentation still needs human warmth,
audience relevance and naturally integrated commercial information.

A promotion meant to run as a paid social ad can borrow the spoken order of a proven format: a creator
explainer, proof before the how-to, quick steps, a short brand explainer. When the request names or
describes one, or leaves the structure open on a brief that plainly suits one, read
[ad formats](references/ad-formats.md) and build from that format's script strategy, its opening and close,
and what a single take can carry, fitting the number of points to what the presenter can say unhurried in
the time. The user's own script, order and length stay as set, and every clip stays a continuous presenter
shot.

## Direct and divide the performance

Read [performance and prompts](references/performance-and-prompts.md) for identity, voice, physical action,
reference binding and exact dialogue. Use existing references directly when supported. An optional still-image
generation through OpenArt MCP may establish a missing identity/scene anchor; it is a dependency, not B-roll.
Read [music and sound](references/music-and-sound.md) to choose a fitting music treatment or a deliberate
unscored exception, and retain that decision in each prompt and listening review.

Read [segmentation and continuity](references/segmentation-and-continuity.md) when speech needs multiple requests
or when making variants. Keep a short performance in one take if supported; split longer speech at complete
thoughts within the live model limits. Every clip remains a continuous presenter shot. Preserve full script coverage
without forcing rapid speech or silently dropping words. Where finishing is on, the accepted clips are joined
in order into one file; where it is off, deliver them as ordered clips.

## Generate through OpenArt MCP

Apply [OpenArt execution](references/openart-execution.md), read while planning, before fixing references, voice
or clip lengths. List available Seedance models/modes and inspect the exact input schema. Check native speech/audio and
reference support. Model identifiers, durations and reference limits are not constants supplied by this skill.

Resolve actual uploaded media and supported attachment labels. Submit complete authored prompts and save task IDs
and request receipts immediately. Honor authorized scope, reuse accepted takes, and recover outstanding jobs before
submitting replacements. When the selected capability cannot produce the requested speech or reference fidelity,
report that gap; do not silently switch to another model family, a silent video, or an external dubbing pipeline.

Where finishing is on, show the preview with its captions in place, so the user judges the video they will
receive. A change to added wording, timing or style is a new render and needs no new generation. Finish the
upgraded takes for delivery with the same page; only the picture files change.

## Review and deliver

Use [review and delivery](references/review-and-delivery.md) for each clip and for consistency across the set.
Check complete speech, pronunciation, lip sync, identity, wardrobe, gaze, hands, framing, audio, and unwanted
cuts or graphics. A first frame, contact sheet, transcript, or successful job alone does not establish acceptance.

Regenerate only a failed passage within the authorized scope. Do not hide defects with B-roll, trim away incorrect
speech, or splice audio as a repair. Preserve successful takes and record unresolved issues precisely.

Where finishing is on, deliver the finished file first, reviewed as rendered: every join with sound and
every caption against the approved speech. The original clips stay available alongside it. Where it is off,
deliver the original generated clip files or accessible output links. Either way include their order and
script mapping, prompts, generation receipts, and per-clip QA status. If playback was unavailable, mark
affected checks as unverified. Separate clips are raw footage, not a continuous finished video, and a
joined file is takes cut together, not one uninterrupted performance.
