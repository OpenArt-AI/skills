# Presenter references: recordings, photos and character sheets

How closely the result looks and moves like the real person depends mostly on what the model is given. A
recording of the person speaking carries their face from changing angles, their expressions and the way they
talk; a photo carries one moment. Choose the strongest reference available, and ask for a better one when
the user may have it.

## The user supplies a recording of the person

A video the user recorded of themselves, or of the presenter, speaking is the best reference and takes
priority over photos. Use it even when it is a casual selfie in poor light or a plain room: it supplies the
person, and the new setting, light and framing come from the prompt.

- Pass it as a video reference and name it by role and order: "the presenter in Video 1". State what it
  supplies (face, expressions, the way they speak and gesture) and what the prompt replaces (words, setting,
  light, wardrobe when it changes).
- It does not supply the new script. Their own words in it are reused only when the user asks.
- A voice comes from an audio reference, not from the video. When the user also sends a voice recording, or
  the video's sound is clean enough to use, bind it under [OpenArt execution](openart-execution.md).
- Choose a stretch where the face is clearly visible and the person is speaking. When the file is longer or
  larger than the upload accepts, ask for a shorter clip or trim it with a media tool where the agent runs.
- Photos sent alongside can add what the recording lacks, such as the wardrobe or product for this video.

Then plan, write and generate under the rest of this skill as usual.

## The user supplies only photos

Look at each photo before planning. The presenter gets a character sheet built from the photos under
[characters](character-sheet.md), and the video uses the sheet and the photos together: the sheet adds the
angles and the clean full figure a photo lacks, and the photos keep the likeness true. Several photos from
different angles make a better sheet than one.

A photo that would hold the result back on its own still serves as the source of the sheet: dim, harsh or
backlit light, a blurred or low-resolution face, a strong filter, an extreme angle, sunglasses or a mask.
Compare the sheet with the photo before using it. A photo that shows other people, or hides the face, makes
the sheet and stays out of the video request, and the user is told which images were used.

## Ask for a recording when there is none

When the user gives no reference of the presenter, or only photos, carry on with the task: write the Script
Plan as usual, with the presenter's character sheet in it. In the same response, also ask whether they have a
video of themselves or the presenter speaking to camera, and a voice recording if they want their own voice,
and say why it helps. The invitation sits beside the plan's closing question; it does not replace the plan
and does not wait for an answer.

Standard wording, translated naturally into the user's language:

"One thing that would make this noticeably better: if you have a short video of yourself talking to the
camera, even a quick phone selfie, send it over, along with a voice recording if you want your own voice.
Real footage shows the model your actual face, expressions and way of speaking, so the result looks and
moves much more like you. If you don't have one, we can go ahead with the plan as it is."

- Ask once per commission. Do not repeat it after the user declines or does not respond to it.
- When the response must end with the revised-script choice, place the invitation just before that closing.
- When the user wants an invented presenter, design them for this message and audience and create their
  character sheet from text. Keep the invitation to one sentence: a recording applies only if they would
  rather appear themselves.
- When the user then sends a recording, switch to it as the reference, update the references in the plan
  and prompt, and say what changed. A preview already made from photos is not upgraded with the recording;
  a new preview is a new generation within the user's authorization.
