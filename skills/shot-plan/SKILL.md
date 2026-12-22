---
name: shot-plan
description: Fallback skill for making video through OpenArt MCP. A skill written for the specific kind of video has priority; use this one whenever no such skill fits the request. Short films, short dramas, animation, comedy, explainers, vlogs and personal videos are examples only, and a skill dedicated to any of them takes priority. Turns an idea or brief into a story and script, or improves a supplied script, shot list or draft and lets the user choose between it and their original; shows a Shot Plan, then a preview, then the final video. Up to 30 seconds in one generation by default; longer films in planned segments on request. Also takes script-only and plan-only requests. Requests that promote or sell a product, brand, service, app, store or event have dedicated ad skills (UGC, professional presenter, talking head, brand commercial, performance ads, product listing video, hook variants, ad variation).
---

# OpenArt Shot Plan

A video is decided in its plan. The model can only render what the plan gives it: a reason to keep watching,
particular people doing particular things, words that sound spoken, and an ending that lands. This skill
turns a request into that plan and then makes the video through OpenArt.

It is the fallback for video: a skill written for the specific kind of video comes first, and every
request that no such skill fits is made here. Short films, short dramas, animation, comedy, mood pieces
and explainers are examples of what arrives. Talk with the user in their language; write speech and
on-screen text in the language they want for the video. For installation and deliverables, see
[README](README.md).

## Does a more specific skill cover this?

A skill written for a specific kind of video has priority over this one: when an available skill fits the
request, that skill makes it. The ad skills are the main ones. When the purpose of the request is to
promote or sell something, it is an ad and the matching ad skill makes it. Judge by purpose, not by what
appears on screen. A short film in which a character drinks a named soda is still a short film.

Every request that no available skill fits is made here, whatever its genre, format or length, so no
video request is left without a skill. The kinds of video this skill names are examples; when a skill
dedicated to one of them is available, that skill makes it.

## Read first

- Before interpreting any brief, script or timed draft: [intent and script development](references/intent-and-script-development.md).
- Before authoring: [shared video experience](references/video-experience.md), and OpenArt execution before
  fixing references, duration or request counts.
- Before the Shot Plan fixes any on-screen text: section 1 of
  [finishing on this machine](references/finishing-execution.md), which says whether this video uses
  finishing. When it does, read the rest of it, and [finishing craft](references/finishing-craft.md) before
  building the added layer.
- When a person or character the viewer follows appears: [characters](references/character-sheet.md),
  before showing the Shot Plan.
- Before asking for a generation decision: [generation approval](references/generation-approval.md).
- For the creative work, in order: [creative direction](references/creative-direction.md),
  [script craft](references/script-craft.md), [shot plan](references/shot-plan.md).
- When the user asks for a film longer than one generation: [longer films](references/longer-films.md).
- Before accepting a result: [review and delivery](references/review-and-delivery.md).

The Shot Plan is what the shared workflow calls the Script Plan; its rules for that plan apply here.

## Understand the commission

Settle four things: who will watch; what they should feel, remember or do afterwards; who or what the video
is about; and its form - length, aspect ratio, platform, language and tone. Use everything the user gave you:
reference images, links, earlier turns.

Ask only what would change the whole video, and ask related things together. Decide the rest yourself and
state those assumptions in one line of the plan so the user can correct them.

## Choose the length

Plan for one generation unless the user asks for more. A single generation holds up to the form's maximum
duration, currently 30 seconds on Seedance 2.5, and can contain many shots. Inside one generation the people,
light, voices and performance belong to one take, which separate clips joined afterwards cannot match. A
film that fits in one generation is therefore made as one generation, with its shots written into that one
prompt.

When the user names a runtime longer than one generation, such as two or five minutes, follow
[longer films](references/longer-films.md). When they name no length and the story wants more room, shape it
to fit one generation.

## Write the script, the Shot Plan and the prompts together

These are three views of one version. The script decides what happens and what is said. The Shot Plan decides
how it is shot. The prompts are the complete text given to the model. Finish all three before showing the
user anything, and write the prompts from the request and the script themselves, so that they are the
original authored version and not a later transcription of the plan.

- **A few sentences from the user.** Develop the story and the script yourself. This is where you contribute
  most.
- **A detailed script, shot list or AI-written draft.** Detail shows effort, not quality. Find what it is
  trying to express and write the strongest version of that. Facts, names, numbers, wording the user marked
  as required and anything they locked stay as given; phrasing, beat order and time slices are material to
  work with.
- **Word-for-word execution requested, or a version already approved.** Follow it. One line on your largest
  concern is welcome; the decision is theirs.

## Who makes the words on screen

A video model draws performance, light and movement well, and lettering poorly: it misspells, drifts and
cannot use a chosen font. Where finishing is on, the generation makes a clean picture and every added
word is laid over it afterwards, exactly as written: subtitles, titles, labels, the closing caption, the
end card. Text that physically exists in the scene, such as a shop sign or a letter in someone's hand, is
still part of the picture. Plan each shot with room for the words it will carry.

Where finishing is off, on-screen text is written into the prompt and made by the generation, as the rest
of this skill describes.

## Keep each character the same person

A video model draws a person afresh in every generation, so a character described only in words changes
from one generation to the next. Each person or character the viewer follows therefore gets a character
sheet: a generated image of them from several angles, made before the video and used as a reference in
every generation and revision of it. When the user gave no image, design the character for this film and
generate the sheet from text. When they gave photos, build the sheet from the photos and use both together.
[Characters](references/character-sheet.md) gives the prompt, the settings, and how a sheet is shown,
accepted, used and changed.

## Show the Shot Plan

The user reviews the Shot Plan, in the layout given in [shot plan](references/shot-plan.md). The full prompts
stay available on request. Everything a viewer will see or hear is in the plan: every spoken line, every
on-screen word, the music and the ending. What is absent from the plan stays out of the video.

In the same reply give the generation route and its cost. Start with a Seedance 2.5 Draft preview by default;
when the user asked for a high-quality final, generate it directly at full quality. When the plan includes
character sheets, say so in one sentence in this reply, generate them after the user's go-ahead, and ask the
preview or full-quality choice in the reply that shows them. When finishing needs its
one-time setup on this computer, ask for it in this reply too and generate once the tools work, as section 2 of
[finishing on this machine](references/finishing-execution.md) describes.

## When you changed their draft, let them choose

If your version changes the wording, structure, action, on-screen text or timing the user supplied, end that
reply with one or two sentences on what you kept, what you changed and why, then ask: this version, or their
original exactly as written. Generate after they answer. If they choose the original, write its prompts and
plan faithfully.

A short request with no script of its own has nothing to choose between; review the plan in the normal way.

## Generate, review and deliver

Apply [OpenArt execution](references/openart-execution.md), read while planning. Review the preview in full,
picture and sound, with [review and delivery](references/review-and-delivery.md) before showing it. When the
user is satisfied, upgrade that same preview through the upgrade its result offers. A change to speech,
action or any other creative choice makes a new preview, not an upgrade.

Where finishing is on, show the preview with its added layer in place, so the user judges the video they
will receive. A change to added wording, timing or style is a new render and needs no new generation.
Finish the upgraded picture for delivery with the same page; only the picture file changes.

A script-only or plan-only request ends at that deliverable and submits no generation.

## Only a new aspect ratio

A request that only changes the aspect ratio of a video the user already has needs no script and no Shot
Plan. Follow `Aspect ratio versions` in [OpenArt execution](references/openart-execution.md): read the
tool's form, say what a resized version is, quote each ratio and the total, run after approval, and review
every result in playback.

## Only a character sheet

A request for only a character sheet, with no video yet, needs no script and no Shot Plan. Follow
[characters](references/character-sheet.md): build the sheet from the user's photos or design the character
from their description, quote it, generate after approval, inspect it, and show it with the question of
whether the character is right or what to change. The accepted sheet is the reference for every video of
this character that follows.
