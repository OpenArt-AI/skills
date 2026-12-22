# Finishing craft

Read this before building the added layer. The generated picture carries the performance and the world;
the added layer carries the words. A viewer sees the result once, at full speed, usually on a phone and
often with the sound off, so every added element has one job: be read, at the moment it matters, without
covering what the shot is about.

The numbers here are starting points for 1080 px frames. A reference the user gave, or their brand's own
style, comes first.

## What earns a place

Add what the plan lists and nothing else. Each added element answers a question the viewer has at that
second: what is being said, what this is, why it matters, what to do next. One message on screen at a time;
when two things compete, the later one waits.

The words belong to the picture. Take colour from the scene or the brand, choose one display family and
one weight contrast for the whole video, and keep one treatment for each kind of element, so captions
always look like captions and labels like labels.

## Kinds of added words

Decide what each added line is before styling it. There are three kinds, and each is treated differently.

- **Captions** are the spoken words, dialogue or voiceover, shown as they are said. They are plain and
  constant: white, one size, low in the frame, the same from the first group to the last.
- **Display words** are the designed text of the piece: the hook, a title, key-point labels, names, dates
  and places, a price called out over the picture. They are typography and part of the picture's look. The
  display family, a colour from the brand or the scene, size and weight do the work, and the words sit
  directly on the picture with nothing behind them.
- **Cards** are shapes that are the design themselves: a CTA button, a price badge, an end card. Their
  surface is a solid brand colour or a full-frame treatment of the picture, chosen on purpose.

A translucent grey or black box behind a title or a label makes designed text look like a subtitle, so
display words never get one.

## Text over picture

- **Size.** Text meant to be read is at least 28 px on a 1080 px short side. A headline runs 4 to 9 percent
  of the frame height, one or two lines. On a vertical frame type is about 1.3 times its landscape size.
- **Length.** A headline holds about six English words or eight Chinese characters a line. When a line is
  too long, cut words; the size stays.
- **Reading time.** A line holds for about half a second plus a third of a second for each word, and the
  last line of the video for at least two seconds.
- **Place.** Put words where the plan kept the frame calm, clear of faces, hands, the product and the
  action. On landscape keep them inside the central 80 percent of the frame.
- **Edge.** Captions and display words read through their own edge, a dark outline and a soft shadow around
  the letters, which leaves the picture visible around them.
  - Outline: near-black (`#000` to `#1a1a1a`), drawn behind the fill with `paint-order: stroke fill`.
    `-webkit-text-stroke` of 0.10 to 0.16 em on captions and 0.06 to 0.12 em on display words; half of that
    width shows outside the letter.
  - Shadow: `text-shadow` offset 2 to 4 px downward, blur 8 to 16 px, black at 45 to 60 percent.
  - Weight: 700 to 900 over bright or busy picture, 600 to 700 over dark, calm picture.
  - Display words over dark, calm picture may drop the outline and keep the shadow.
- **When the edge is not enough.** Move display words to a calmer part of the frame, or make them larger or
  heavier. For captions over picture so busy that the outlined words still cannot be read in the snapshot,
  a backing sized to the words, at most 40 percent opaque, is the last resort, and then every caption in
  the video carries it.
- **Stillness.** A line arrives, then stays still until it leaves. Movement belongs to the next element or
  to the picture.
- **Emphasis.** One word per line may take the accent colour, and it is the word that carries the meaning.

## Captions

- **Groups.** Two or three words for fast, energetic speech; three to five for conversation; four to six
  for calm delivery. Break a group at the end of a sentence, at a pause of 150 ms or more, or at the limit.
- **Timing.** One group on screen at a time. It appears with its first word and leaves after its last, and
  it ends at a cut when the picture changes under it. The first group of the video comes in 0.1 to 0.3
  seconds after the start.
- **Words.** The approved script decides spelling and wording; the transcript decides timing. Match them by
  position, and remove words the transcriber placed inside silence.
- **Chinese, Japanese and other unspaced scripts.** A transcriber returns a whole sentence as one unit.
  Split it into short phrases and share its time among them by character count.
- **Look.** White fill with the outline and shadow from Text over picture, and no box behind the words.
  One word in a group may take the accent colour.
- **Fit.** Size each group to its width: at most 680 px wide on a vertical frame and 1600 px on landscape,
  from a base of 78 px down to no less than 42 px. Centre it on the centre of the frame, in a full-width
  container. A hyphenated word, a price or a handle stays on one line.
- **Place.** On landscape, 80 to 120 px above the bottom edge. On a vertical frame the bottom of the
  caption sits 480 to 560 px above the bottom edge, about three quarters of the way down. A caption may sit
  anywhere from 220 px below the top edge to 420 px above the bottom edge, and keeps 140 px clear of the
  right edge. When a face, a hand or the product is under the caption in a shot, the caption drops for that
  shot to the bottom of that range, its bottom 420 px above the bottom edge.
- **Leaving.** Fade a group out in about 0.12 seconds and hide it at its end time, so no group lingers
  under the next.
- **Footage that already has captions.** Look at a few frames first. Picture with burned-in captions gets
  no second set.

## Motion

- **Arrive slowly, leave quickly.** An entrance eases out on a long tail (`expo.out`, `power4.out`) over
  0.15 to 0.4 seconds. An exit is one motion, 40 to 50 percent shorter, easing in.
- **Vary the entrance.** Within one video use two or three ways for words to arrive: word by word from a
  slight blur, a whole line sharpening, a colour change from pale to solid. The same fade-and-slide on every
  element reads as a template.
- **Overlap.** The next element starts when the previous is 30 to 50 percent done. Stagger words 60 to 120
  ms apart and list items 40 to 80 ms apart.
- **Follow the cause.** An added element enters on something in the picture or the sound: the word being
  spoken, the product landing in the hand, the beat. A card or label on screen for more than about eight
  seconds needs a second stage or should leave.
- **Springs.** Position and size may overshoot a little (a damping ratio of 0.7 to 0.85 reads as polished);
  opacity and colour do not bounce.
- **Rest.** Looping pulses, floating and slow drifting on text add motion without meaning. Let finished
  elements rest.
- **Joins.** Cut between segments on movement, with direction and speed matching across the cut. Straight
  cuts are the default; any other transition is caused by something on screen.

## Vertical frames

Platform controls cover the edges of a 1080 x 1920 frame: the account row at the top, the post text along
the bottom and the action buttons down the right. Keep every word and the product between 288 and 1440 px
from the top and between 140 and 940 px from the left. Centred words stay centred on the frame, at 540 px;
below 840 px from the top, where the buttons sit, they are at most 680 px wide. Outside that area use only
texture or decoration. Captions have the wider range given under Captions.

The first frame is the cover and the hook: a face, the result, or one strong line already on screen. The
viewer decides within about a second, and many watch muted, so speech is captioned and the picture carries
the hook without sound.

## Sound

- A music file the user supplies sits under speech at a volume of about 0.14 and ends on a short fade.
  Start it at a strong bar.
- Keep the generated speech as it is. When a cut would break a word, move the cut.

## Review before delivery

You wrote the timeline, so you know what happens. Look at it as a first-time viewer.

1. Open the contact sheet: a frame inside each added element and a frame after each cut. Judge it at the
   size a phone shows it.
2. Ask of each frame: can every added line be read at phone width; does anything cover a face, the product
   or the action; does each line stay long enough; does any element enter without a cause; with the words
   hidden, does the picture still tell the story.
3. Compare every added word with the plan, character by character.
4. Write each problem as one line, `time, where, problem, exact change`, fix wording first, then timing,
   then detail, and look again only at what changed.
5. Settle everything on the sheet before rendering. After rendering, confirm the file's measured
   duration, size and sound, and look at one frame from its last second. Report what you measured and what
   you looked at.
