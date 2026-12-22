# OpenArt Shot Plan

Plan and generate video through OpenArt MCP from a one-line idea, a brief or an existing script. This is
the default video workflow: short films, short dramas, animation, comedy, mood pieces, explainers and any
other video that no more specific OpenArt skill covers.

This workflow is included in the OpenArt plugin for Claude and installs into other agents with
`npx skills add OpenArt-AI/skills`. In ChatGPT and Codex, use the OpenArt app from the OpenAI
directory instead. It needs a connected
OpenArt account, suitable model access and credits for generation. Full audiovisual review
depends on playback available in the host. See [SKILL.md](SKILL.md).

## Typical requests

> A 20-second short: a girl waits at a bus stop in the rain, and in the end someone comes.

> Here is my script and shot list for a one-minute animated story. Make it better if you can, then show me the plan.

> A two-minute short film about a lighthouse keeper's last night. Plan the whole thing before generating anything.

> Write the script and shot plan only. Do not generate media.

## What you receive

A Shot Plan to review first: the core idea, the people and voices, every shot with its picture, camera,
exact speech and on-screen text, and the generation count and cost. Then a preview, and after you accept it
the final video, with the prompts, settings and review findings.

A film of up to about 30 seconds is made as one generation. A longer film is made only when you ask for a
longer length; it is planned once as a whole, generated in segments that continue from one another, and
delivered joined where the environment has an editing tool or as ordered segments where it has none.
Longer films are planned without a music score.

Advertising has skills of its own: product, brand and promotional videos go to the OpenArt ad skills, and
are made here when the matching ad skill is not installed.

## Characters

When a film has people or characters you follow, each one is first created as a multi-angle character
image and shown to you. Once you accept it, it is used in every generation and revision, so the person
stays the same. With no photo, the character is designed for your film. From your own photos, the image
is built from them and used together with them. It is listed in the plan with its cost, and you can skip
it. To change a character later, such as their clothes, ask; you see the new image before it is used.

## Words on screen

In an agent that runs commands on your computer, the video model makes a
clean picture and the words are added afterwards: subtitles that follow the speech, titles, labels and an
end card, exactly as written and in a chosen font, with the segments of a longer film joined into one
file. You see the preview with those words in place, and changing a word is a new render, not a new
generation. The first time, the agent tells you what it needs to set up on your computer, how large it is
and how long it takes, and asks before installing anything; later videos skip that step. In chat hosts
the on-screen words are made by the video model.

## Shared creation experience

Read the [video experience](references/video-experience.md). The complete prompt and the readable plan are
prepared together before generation approval, including all planned on-screen words. Native host question
UI is preferred where the tool permits the requested decision. Default to Seedance 2.5 Draft preview;
explicit high-quality delivery defaults to Seedance 2.5. A selected preview can be upgraded only through
its actual supported offer and the user's authorization.

Detailed scripts and timed drafts are developed as creative drafts by default. The skill keeps the facts
and required wording, improves the writing and staging, explains what changed and asks whether to use the
revised version or the original exactly. Explicit verbatim or timing locks and approved versions remain
binding. See [intent and script development](references/intent-and-script-development.md).
