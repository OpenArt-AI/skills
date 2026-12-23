---
name: get-started-with-openart
description: Guide a person from "what can I do with OpenArt?" to a first image or video that works. Use when they ask what OpenArt can do, how or where to start, what to try, for ideas, or whether OpenArt can help with their work, or say they just connected or set up OpenArt, even without a question. Not for a request that already says what to make.
---

# Get started with OpenArt

Take the person from a question to a first result they can afford, in as few turns as possible. Write in their language,
prompts included.

## 1. Read their balance and recent work

Before you answer, call these together:

- `openart_model_list`: their credit balance, and each model's price and whether the balance covers it (`affordable`).
  Use it for every step below. Don't show the list.
- `openart_project_list`.
- `openart_creation_find` with `limit` 10: their default project's newest creations.
- `openart_reference_find` with `type` "character": their saved characters.

If they have other projects, also call `openart_creation_find` with `limit` 10 on the two newest in the list. Compare
`createdAt` across projects to see what they made last. Use only these find tools: `openart_creation_list` and
`openart_reference_list` put a card in front of the person.

## 2. Show starting points by persona

Never answer with a list of tools, models or account features. Show things to make: first what continues their own
work, if they have any, then starters grouped by who makes them. Each use case has one starter prompt, written as a
short idea; you expand it into a full brief when they pick it. Keep this order:

| Persona | Starter prompt per use case | Hand off to |
| --- | --- | --- |
| Short-form story creators: vertical story videos for TikTok, Reels and Shorts | Story video: "A 5-second vertical story: a cat opens a tiny bakery in a rainy town" / Series: "The next episode with the same cat: the bakery gets its first customer" / Trend: "An 'In this town…' vertical story in a blocky toy-avatar style" | `shot-plan`, `character-sheet` |
| Storytellers and animators: dramas, kids' animation, comics, films with recurring characters | Character: "Design a shy dragon who loves gardening, full body, white background" / Storyboard: "Turn this idea into a 4-panel storyboard: the dragon finds a glowing seed" / Animate: "Animate the first panel into a 5-second clip" | `shot-plan`, `character-sheet` |
| Creators and small businesses | Social: "A square Instagram post for a coffee shop's autumn menu" / Product: "A clean product photo of a handmade candle on a wooden table" / Portrait: "Turn my selfie into a professional headshot" / Photo edit: "Brighten this photo and clean up the background" / Talking head: "A 5-second video of a friendly host telling viewers why my candles burn cleaner, speaking to camera" | `ugc`, `talking-head`, `product-listing-video` |
| Narrated and faceless video creators: history, myth, horror, finance, ambient | Scenes: "A cinematic scene for a history narration: an army crossing a misty river at dawn" / Thumbnail: "A YouTube thumbnail for a video about a lost underwater city" / Ambient: "A 5-second looping clip of rain on a cabin window at night" | `shot-plan` |
| Marketers | Ad: "A 5-second vertical ad for a reusable water bottle that opens on a hook" / Variation: "A new opening hook for that ad" / Format: "Adapt that ad to 16:9" / Spokesperson: "A 5-second vertical ad of a presenter explaining the bottle's 24-hour cold, speaking to camera" | `performance-ads`, `hook-variants`, `ad-variation`, `video-resize`, `talking-head` |
| Anything else: photo edits, game assets, personal videos, design concepts | Image: "A cozy reading nook at sunset" / Photo edit: "Change the sky in this photo to a sunset" / Video: "A 5-second clip of waves rolling onto a beach" | None: stays here, cheapest option that works |

- They have recent work: infer their persona from it (subjects, shapes, media, project names, saved characters), and say
  it in one line they can correct, such as "Looks like you've been making short vertical stories about a fox detective."
  Lead with two options that continue their work, then one or two starters from that persona's row. Their pick confirms
  the persona; a correction switches it. Work that fits no persona counts as none.
- A continue option builds on one of their creations or saved characters: the next scene with the same character,
  animating a recent or starred image, a variation, or a recent prompt remade with another model. Name the project and
  what the work shows in a few words; don't paste their prompts.
- They said who they are or what they make: show only the closest persona's starters, reworded for their work. Add
  none of your own. What they say outweighs what their work suggests.
- Neither: show each persona with its first starter, plus the fallback, and ask "What would you like to make?" Map
  the answer to a persona or the fallback.
- A request no use case covers goes to the closest persona or the fallback, never to a tool list.
- Name no third-party game, brand or platform character in a prompt; describe the style instead.
- Prompts that use their photo need an upload first; say so when you show them.
- A starter that says "that ad", "the same cat" or "the first panel" builds on the result before it. Show it as what
  comes next, not as a first pick.
- Every prompt you show makes one result that their balance covers. When no model that can make a prompt's video is
  affordable (a person speaking to camera needs a model with speech), turn the prompt into its opening frame, for
  example "Make the opening frame of a 5-second vertical story: a cat opens a tiny bakery in a rainy town".
- When nothing is affordable, say so, and give `upgradeUrl`.

In one line, say how many credits they have, and about what an image and a short clip cost. End with one question: which
option to try, or what they would like to make. Use the host's question tool with clickable choices if it has one. Then
wait.

## 3. Recommend a model and its cost

Once they pick, reply in two or three sentences: the model you suggest, why it fits, its credits, and what that leaves.
End with a yes-or-no question on that one suggestion; another route is a side note they can ask for instead.

- Fit it to the use case. Story clips and ads: vertical for short-form, with motion and sound. A character that must
  return: a model that also takes reference images. Animating a frame: image-to-video. Thumbnails and posts: readable
  text in the platform's shape. Portraits and photo edits: an image-edit model that keeps the face. A person speaking
  to camera: a model with speech. A loop: a model with start and end frames.
- Of the affordable models that fit, suggest the cheapest, so credits are left for a second result. If a dearer one is
  clearly better for this use and still affordable, name it as the step up, with its credits.
- Keep the default settings and change only the shape, so the listed price holds.
- They want a video and none that fits is affordable: offer its opening frame as an image. It previews the video, and
  they can animate it later.
- They want a full ad, product video or multi-shot story: another OpenArt skill makes it, for far more credits than one
  clip. If their balance falls short, say so before you open that skill or ask for details, and offer one image for it
  now.

## 4. Make it

On a yes, generate that one result with the model you named. A continue option passes its creation's or character's
handle as the reference, and saves into that work's project; anything else goes to their default project. Don't ask
where.
Make a single image or clip yourself, without another OpenArt skill.

## 5. Offer the next step

Do this in the reply that submits the generation; don't wait for it to finish, since a result card may finish it after
your turn ends. Say how many credits are left, and suggest a single follow-up they cover, such as the persona's next
starter, animating the image or a variation. Then name the skill in the table's last column for deeper work: what it
makes, in a few words, and that they can ask for it. The fallback has none.
