# Characters: the same person in every generation

A video model draws each person afresh every time it is asked. A character described only in words comes
back with a different face, build or outfit in the next generation, so a revision meant to change one line
of dialogue changes the lead as well. A character sheet fixes this. It is one generated image that shows
the character from several angles: a close portrait, the head from the front, side and back, and the body
from the front, three-quarter and back. Given to every generation as a reference, it lets the model draw the
same person each time. It is an ordinary image and is passed like any other image reference.

## Who gets one

Each person or human-shaped character the viewer follows gets their own sheet: a lead, a presenter, a
creator, a recurring character. People who only pass through the background need none. An animal, a
creature or an object mascot is carried by an ordinary reference image.

What the user supplied for that character decides how the sheet is made:

| The user supplied | What happens |
| --- | --- |
| Nothing that shows the character | Design the character for this video and generate the sheet from text |
| Photos or other images of the character | Generate the sheet from those images, then use the sheet and the user's images together |
| A video that shows the character | The video is the reference. Make a sheet from it only when the user asks |

## Say it in the plan

The reply that shows the plan tells the user, in one plain sentence, that the characters will be created
first, why that helps and what it costs. Use words anyone understands; "character sheet" can be introduced
as a multi-angle image of the character. Standard wording, translated naturally into the user's language:

- No image of the character: "I'll first create Maya as a multi-angle character image, so she stays the same
  person in every generation and every revision (about N credits). Tell me if you'd rather skip it."
- The user's own photos: "I'll turn your photo of Tim into a multi-angle character image and use it together
  with your photo, so he stays recognisable from every angle (about N credits). Tell me if you'd rather
  skip it."

List each sheet in the plan and count it in the quote. A reply that goes ahead with the plan and does not
decline the characters covers them. When the user declines, generate the video as planned without sheets.

## The usual order

1. **Plan.** The script, the plan and the sentence above. When the plan revises the user's own draft, the
   version choice from [generation approval](generation-approval.md) closes this reply as usual.
   The preview or full-quality choice waits for step 3, so this reply asks only for the go-ahead on the plan
   and the characters.
2. **Characters.** The user's go-ahead starts the sheets. Generate one sheet per character and inspect each.
3. **Show them.** Show every sheet and ask whether the character is right or what to change. This reply
   carries the preview or full-quality choice with its cost, so the user decides how to spend on the video
   after seeing who is in it.
4. **Video.** Once the user has seen the sheets and accepted them, generate with them as references.

This is the usual order, not a script. Leave out any question the user has already answered: a user who
chose preview or full quality earlier is shown the sheets and asked only whether the characters are right.
A user who asked for generation without check-ins gets the sheets made and shown and the video generated
straight after, with no separate confirmation.

## Design a character from text

With no image to work from, the character is yours to design, and the sheet is where that design is
delivered. Start from the commission: who is watching, what this person does in the video, the product or
story around them, the place and the tone. Then decide the person: age, build, face, hair, skin, the way
they carry themselves, and the outfit and accessories they wear in this video. Choose someone specific who
belongs in this scene over a generic good-looking model, and follow every trait the user stated. Write the
result as visible facts a camera could record.

## Generate the sheet

Use `openart_generate_image` with GPT Image 2.6 Sunburst, which `openart_model_list` lists as
`gpt-image-2-6-sunburst`. Set `aspectRatio` to `16:9` and `imageCount` to 1, and quote the request with
`openart_model_cost`. One request makes one character's sheet.

- **From the user's images:** mode `image2image`, with every image of that person in `visualReferences`.
- **From text:** mode `text2image`.

The prompt is this template. From images, use it as written:

```text
Create a photorealistic character sheet of the exact same person in the reference image.
Character sheet layout:
LEFT:
One large front-facing close-up portrait, filling the full height of the left section, looking at camera.
CENTER:
Three small head-and-shoulders portraits stacked vertically:
Top: Front-facing view.
Middle: Side-profile view.
Bottom: Back view.
RIGHT:
Three body views side by side, same body scale, feet on one baseline:
Left: Front-facing body ONLY — hard crop at the base of the neck / top of the collar so the ENTIRE HEAD is outside the frame. Shoulders to feet, neutral pose, feet fully visible. No face, no skull, no floating head.
Middle: Three-quarter body ONLY — same hard neck/collar crop, ENTIRE HEAD outside the frame. Shoulders to feet, neutral pose, feet fully visible. Do NOT show a head on this panel.
Right: Full-body back view facing directly away from camera — head AND hair ARE visible from behind, feet fully visible.
Critical: the left and middle body panels must be headless neck-crops; only the back panel shows the head.
Section widths: approximately 34% left, 16% center, and 50% right.
All seven views must show exactly the same person, with consistent facial features, hairstyle, body proportions, outfit and accessories wherever visible.
Pure white background. Narrow white spacing between panels. No borders. No text.
```

From text, replace the first line with the character you designed and keep every other line:

```text
Create a photorealistic character sheet of this person: <age, build, face, hair, skin, bearing, outfit and accessories>.
```

When the video needs an outfit different from the one in the user's photo, add one sentence naming it after
the first line. For an illustrated or animated video, replace "photorealistic" with that video's style.

## Inspect before showing

Look at the result. It should hold seven views of one person on white with no text. The two headless body
views are intended: the face is read from the portraits, and the body views carry build and outfit. From
the user's photos, compare the face with the photos and regenerate a sheet that has drifted from them.
From text, check it against the design and the brief. When the image model declines to make a sheet from a
photo, use the photo itself as the reference and tell the user.

## Use it in the video

Pass each accepted sheet in the video request's `visualReferences` by its resource `id` and `url`, without
uploading it again. When the user supplied images of that person, pass those too: the sheet adds angles and
a clean full figure, and the user's own images keep the likeness true. A video the user supplied of the
person goes in as a video reference beside them.

In the prompt, put all of a character's references under that character, by media type and order, and say
what the sheet is, so the model reads it as a reference for one person and does not reproduce its layout:

```text
Tim is the man shown in Image 1, Image 2 and Image 3. Image 1 is a character sheet: the same man from
several angles on a white background. Images 2 and 3 are photos of him.
```

## Keep using it

The accepted sheet is that character from then on. Every later generation of this video uses it:
regenerations, revisions, variants and segments, and any further video in the conversation with the same
character. A new sheet is made only when the character changes.

## When the user changes the character

A change to the character, such as other clothes, a different haircut or an older face, is made on the
sheet first. Generate a new sheet in `image2image` from the user's images when there are any, otherwise from
the current accepted sheet, with one sentence after the first line of the template stating the change. Show
it the same way as the first one: the next video waits for the user's answer, and once they accept it, it
replaces the earlier sheet in everything generated afterwards.
