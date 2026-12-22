# Finish the video on this machine

Read this while planning, before the Script Plan fixes any on-screen text. Finishing is a local step after
generation: it lays captions, titles, labels, graphics and end cards over the generated picture, joins
segments, and renders the delivered file. It runs only where this agent runs commands on the user's
machine. In replies call it finishing; keep tool and package names out of what you tell the user unless
they ask.

## 1. Does this video use finishing?

Three questions, in order. The first "no" settles it: finishing is off for this video, you stop reading
here, skip [finishing craft](finishing-craft.md), and follow the rest of the skill as written.

1. **Does this agent run commands on the user's own computer?** Run one command:

   | Shell | Command |
   | --- | --- |
   | bash, zsh | `echo "local=$CLAUDECODE$CODEX_THREAD_ID cloud=$CLAUDE_CODE_REMOTE"` |
   | PowerShell | `"local=$env:CLAUDECODE$env:CODEX_THREAD_ID cloud=$env:CLAUDE_CODE_REMOTE"` |

   A value after `local=` and none after `cloud=` means yes. A value after `cloud=`, a session started as
   a cloud task, or no tool that runs commands means no: what such a session writes never reaches the
   user's computer.
2. **Does the video have anything finishing adds?** Words on screen that are not part of the scene
   (captions, a hook, a title, labels, a price, a CTA, an end card), more than one segment to join,
   footage to trim or to cover with a supporting picture, or a music file from the user. A title the user
   named and a word you would otherwise leave out because a generation might misspell it both count:
   finishing is how they reach the screen as written. A single generation with none of these is delivered
   as generated: nothing is installed and nothing is rendered.
3. **Are the tools ready?** Section 2 checks in a few seconds. When they are not, the user decides whether
   to install them, and no generation is submitted until that is settled.

## 2. Tools: check, ask, and have them working before generating

Set these in the environment of every command below, in this shell's syntax:
`HYPERFRAMES_NO_TELEMETRY=1`, `HYPERFRAMES_NO_UPDATE_CHECK=1`, `HYPERFRAMES_SKIP_SKILLS=1`, `CI=1`.

**Check.** Run `hyperframes doctor --json`. It always exits 0, so read its `checks`: the tools are ready
when the checks named `Node.js`, `FFmpeg`, `FFprobe` and `Chrome` are all `ok`. The other checks do not
decide it. Timed captions also need `whisper-cpp` to be `ok`. A command that is not found means the tools
are not installed. A `video-tools` folder in the user's home holds an earlier portable install: when it
exists, name its folders first on `PATH` in the command before deciding.

**Tools before generation.** A plan made for finishing asks the video model for a picture without its
words, and that picture is worth paying for only once the tools work. Run the check as soon as the plan
shows this video uses finishing, and submit the first generation after the check has passed: straight
after approval when the tools are already there, and after the install when they are not.

**Ask before installing anything.** The question reaches the user in the same reply as the Script Plan
review, as one more choice. Write it for someone who has never installed software from a chat: three or
four short sentences in their language, saying what gets installed and what it does for them. Describe
each piece by its job, such as a video tool or a helper that listens to the speech, and keep product,
package and model names for a user who asks.

- What it is: a free, one-time install of a few programs on this computer: a video tool that puts the
  words on the video after it is made, and the programs that tool needs to run. When captions follow
  speech, it includes a helper that listens to the voice so each caption lands on the right word.
- Where it goes: the programs are installed on the computer like any others and stay there, so later
  videos skip this step. The user can ask you to remove them at any time.
- Why it is worth it: every word on screen comes out exactly as written, sharp and steady, captions keep
  time with the voice, and clips are joined into one file. Without it the video model draws the words
  itself, and they can come out misspelled or wobbly.
- What it takes: the time and the disk space, as one number each. With nothing installed yet, quote about
  5 minutes and 1 GB; when only the video tool is missing, about 3 minutes and 700 MB; when only the
  listening helper is missing, about a minute and 200 MB. It uses no credits, and the video is generated
  once the install is done.
- The choice: install now, or make this video without it.

For example: "One thing before I start: to put the captions and the price on screen exactly as you wrote
them, I'd install a free video tool on this computer, along with the programs it needs to run. That takes
about 5 minutes and 1 GB, once. They stay installed for later videos, and I can remove them whenever you
ask. Without them the video model draws the words itself, and they can come out misspelled. Install them,
or make this one without?"

A user who agrees gets one plain line when the install starts and one when it is done; if it runs well
past the time you quoted, say so and offer to carry on without it. Those lines, and any progress note
between them, keep to the same words as the question: the video tool, the listening helper, a download
that needed a second try. Package, command and folder names stay out of them.

**Install what is missing**, then run the check again:

| Missing | Install |
| --- | --- |
| Node.js 22.19 or later, FFmpeg | The system's package manager: `winget install OpenJS.NodeJS.LTS` and `winget install Gyan.FFmpeg` on Windows, `brew install node ffmpeg` on macOS, the distribution's packages on Linux |
| The renderer | `npm install -g hyperframes`, the current release, then `hyperframes telemetry disable` |
| The `Chrome` check | `hyperframes browser ensure` |
| `whisper-cpp`, only when captions follow speech | The hint on that check. On Windows take its prebuilt route: unpack `whisper-bin-x64.zip` from the whisper.cpp releases page into the `video-tools` folder and point `HYPERFRAMES_WHISPER_PATH` at its `whisper-cli.exe` in each command; the compiler route is several gigabytes |

Where the package manager is missing, or stops for administrator rights, take the official portable builds
of Node.js and FFmpeg instead: unpack them into a `video-tools` folder in the user's home and name its
folders first on `PATH` in each command. An install that needs nothing clicked is the one to prefer.

Add one line for each thing installed to `video-tools/installed.txt` in the user's home: what it is and
the command that installed it. Settings the tools need go in each command's environment; do not write the
user's saved `PATH` or saved environment variables yourself.

**Remove on request.** Uninstall each item on that list with the tool that installed it
(`npm uninstall -g hyperframes`, `winget uninstall <id>`, `brew uninstall <name>`), then delete the
`video-tools` folder and the `.cache/hyperframes` folder in the user's home. Whatever was on the computer
before the install stays.

**When finishing will not be used.** The user declines, the install cannot reach the network, or a check
still fails after its install. Nothing has been generated yet, so give the user two routes and wait for
the answer:

- the video without added words: the plan and its quote stand, the picture is generated clean, and it is
  delivered without captions or other added words;
- the words made by the video model: plan again with finishing off, as the rest of the skill describes,
  and show the revised plan and its quote for approval before generating.

Finishing then stays off for this conversation, and the user is not asked again.

## 3. Plan with finishing on

Finishing changes what the generation is asked for, so decide it in the plan.

| Made by generation | Added in finishing |
| --- | --- |
| People, product, places, action and camera | Captions and subtitles |
| Speech, the sound of the place, music written into the prompt | Hooks, headlines, labels and callouts |
| Text that physically exists in the scene: a product label, a sign, a phone screen | Disclosures, offers, the CTA and the end card |
| | Joins between generated segments, and a music file the user supplies |

- In the Script Plan, mark each on-screen word as `in picture` or `added`. Added words keep their exact
  wording and approximate time, as the plan already requires.
- Write the prompt for the picture alone. Leave every added word out of it, and state once that the frame
  carries no subtitles, captions, titles or graphic overlays, while text that belongs to the scene stays as
  referenced.
- Compose each shot for the words it will carry: name the part of the frame that stays calm and uncluttered
  where the headline or captions will sit, and give a line its hold, with the subject settled, for as long
  as the words need to be read. A face that fills the frame leaves no room for words; frame a speaker with
  space above the head or below the chin when captions are planned.
- Finishing uses no credits. Say in the quote that the delivered file is rendered on this machine from the
  accepted generation, and that this adds a few minutes.
- When the user wants several ratios, finish the main ratio first. For each other ratio, render the same
  video joined but without its added words, bring that one file into OpenArt and resize it whole, then
  add the words on a page laid out for that frame. One resize per ratio covers every segment, and the
  picture the resize adds matches on both sides of each join. A single generation with no joins is
  resized as generated.
- Upload a rendered file yourself, from its path on this machine, by the upload route in OpenArt execution;
  the user does not need to attach it. When an upload is refused, tell the user and offer a new generation
  in that ratio.

## 4. The project

Make the folder yourself:

```text
<working folder>/finish/<video-name>/
  index.html        the page that is rendered
  assets/           accepted generations, images, audio, gsap.min.js
  assets/fonts/     font files the user supplied
  renders/          one file per render
```

The page loads its animation script from this folder. Copy `gsap.min.js` into `assets/` from the installed
renderer: under the folder `npm root -g` prints, it is in `hyperframes/dist/vendor/npm/gsap@<version>/dist/`;
take the newest version there.

Download each accepted generation from its result `url` into `assets/`, read its length with `ffprobe`,
and look at a frame from each shot before placing anything: the words go where this take left room, which
is not always where the plan asked. When a preview was upgraded, finish the upgraded file. The tools keep
their working files in `.hyperframes/` inside the folder.

## 5. The page

The renderer seeks one paused timeline frame by frame, so everything visible is a function of timeline time.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/gsap.min.js"></script>
    <style>
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      #plate { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }
      .layer { position: absolute; left: 0; width: 1080px; text-align: center;
               font-family: "Montserrat"; font-weight: 800; }
      .layer span { display: inline-block; max-width: 800px; color: #fff; paint-order: stroke fill;
                    -webkit-text-stroke: 0.08em #111; text-shadow: 0 3px 12px rgba(0, 0, 0, 0.5); }
      #hook { top: 300px; font-size: 96px; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="12.0"
         data-width="1080" data-height="1920">
      <video id="plate" class="clip" src="assets/take-1.mp4" data-start="0" data-duration="12.0"
             data-track-index="0" playsinline data-has-audio="true"></video>
      <div id="hook" class="clip layer" data-start="0.2" data-duration="2.6" data-track-index="1">
        <span id="hook-text">Three minutes. One pan.</span>
      </div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#hook-text", { opacity: 0, filter: "blur(8px)" },
                { opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out" }, 0.2);
      tl.to("#hook-text", { opacity: 0, duration: 0.12, ease: "power2.in" }, 2.66);
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
```

- The root carries `data-composition-id`, `data-width`, `data-height` and `data-duration`; its duration is
  the length of the video. Set it from the `ffprobe` length of the picture so the file does not end in black.
- Every timed element has `class="clip"`, `data-start` and `data-duration` in seconds, and a stable `id`.
  It shows from its start up to, not including, its end.
- Build one paused timeline and register it last: `window.__timelines["main"] = tl`.
- Animate a child of a `.clip`, with `fromTo` and transforms or opacity. Leave `display` and `visibility`
  of the `.clip` itself, and `left`, `top`, `width` and `height`, out of tweens.
- A `<video>` keeps its sound with `data-has-audio="true"`, or is `muted`. Time the `<video>` itself, never
  a wrapper. `data-media-start` trims into the source. A supplied music file is an `<audio>` with an `id`
  and `data-volume`.
- To join segments, place each `<video>` back to back on one track: the next `data-start` is the previous
  start plus its duration.
- One source can appear several times: each range is its own `<video>` with its own `id` and
  `data-media-start`.
- To show another picture while the speech carries on, place it over the speaking clip for the range it
  covers, on its own track with a higher `z-index`: a `muted` `<video>`, or an image inside a timed
  `<div>`. The clip underneath keeps playing and is heard.
- A closer framing of a range is `transform: scale()` with a `transform-origin` in that `<video>`'s CSS.
- `data-volume`, from 0 to 1, also lowers the sound of a `<video>`.
- No clock time, unseeded randomness, timers, network requests or endless repeats. Media paths are
  relative: `assets/...`.
- Fonts come from three places, in this order, and nothing is downloaded for them:
  - the user's brand font file, placed in `assets/fonts/` with an `@font-face`;
  - a family the renderer carries, named in `font-family` with no file and no `@font-face`: Inter,
    Montserrat, Poppins, Outfit, Nunito, Roboto, Open Sans, Lato, Oswald, League Gothic, Archivo Black,
    Playfair Display, EB Garamond, JetBrains Mono, IBM Plex Mono, Space Mono, Source Code Pro and
    Noto Sans JP;
  - for a script those do not cover, such as Chinese or Korean, a font already installed on this computer,
    declared as `@font-face { font-family: "Words"; src: local("Microsoft YaHei"), local("PingFang SC"); }`
    with the names that script's system fonts have. The check answers with a `font_face_local_only`
    warning, which stands.
- Every text element names its family. A bare `serif` or `sans-serif` is drawn differently in the
  snapshot and in the rendered file.
- Paint order is `z-index`; `data-track-index` only groups clips that never overlap.

## 6. Caption timing

`hyperframes transcribe assets/take-1.mp4 --json --model base.en` returns each word with its start and
end, and writes `assets/transcript.json`; it takes a few seconds. For any other language use
`--model base --language <code>`, so the speech is transcribed and not translated.

Transcribe each file once, with that model. The transcript gives timing only: the approved script decides
every word and its spelling, so a misheard word keeps the script's spelling and the transcript's time, and
a word the transcript missed takes its time from the words around it. Running it again or with a larger
model over a few misheard words changes nothing the viewer sees. The transcript also shows where the
speech really falls, which can differ from the plan by a second or more; time each added line to the word
it belongs to. An upgraded file can be timed slightly differently from its preview, so its captions take
their times from its own transcript.
Grouping and placement are in [finishing craft](finishing-craft.md).

## 7. Build during the wait, then check, look, render

A generation takes minutes, and most of finishing does not need its file. While a generation runs, between
status checks, make the folder, copy the script and write the page with every added element at its planned
time. Once a preview exists, point the page at it and run Check and Look on it while the upgrade runs: the
upgraded file has the same framing, so the layout carries over. When the file to deliver arrives, what is
left is to swap it in, set the caption times from its transcript, look once and render. Run each step
once, and again only for what you changed.

| Step | Command | About |
| --- | --- | --- |
| Check | `hyperframes check --json` | 40 s |
| Look | `hyperframes snapshot --at <times> --no-end`, one time inside each added element and one after each cut, then open the `contact-sheet.jpg` it names | 20 s |
| Render | `hyperframes render --quality delivery --quiet -o renders/v<n>.mp4` | 2 to 3 times the video's length |
| Clean the container | `ffmpeg -i renders/v<n>.mp4 -map_metadata -1 -c copy <video-name>-v<n>.mp4` | 1 s |
| Confirm | `ffprobe` reports the planned duration, width and height, and an audio stream when sound was planned | 1 s |

- `check --json` prints progress before its report, so read the report it saves under
  `.hyperframes/artifacts/checks/`. Fix every finding of severity `error`. Among the warnings, act on
  overlap and contrast, and answer a contrast warning with the outline, shadow and weight in
  [finishing craft](finishing-craft.md) or by moving the words. `timeline_track_too_dense`,
  `nested_structure_needs_subcomposition` and `media_proxy_failed` concern an editor this workflow does not
  use, and `line_unread` on a caption group reflects the pace of the speech. Fix the findings in one edit,
  then check once more.
- Where words sit on a vertical frame comes from the measurements in finishing craft, set in the page's
  CSS. The check compares against tighter platform presets of its own, so `outside_safe_zone` warnings on
  words placed by those measurements stand as they are.
- `snapshot --review` captures every cut and beat and takes several minutes; keep to `--at`.
- Review the sheet with [finishing craft](finishing-craft.md) and settle everything on it before rendering:
  the render is the slowest step, and a fix found after it costs a second one. Include the last frame
  before each cut that a caption comes near, and every line that holds a hyphenated word, a price or a
  handle.
- The sheet shows what the render draws. After rendering, Confirm and open one frame from the last second;
  that is the review of the rendered file.
- Open the contact sheet as an image and judge it yourself. The review uses the tools from section 2 and
  nothing else, so install nothing more for it.
- `<n>` starts at 1 and goes up by one with every render. A preview, a wording change and the upgraded
  file each get their own number, so nothing is overwritten and no command stops to ask.

Deliver the rendered file with the highest number, with its path on this machine. The clean generations
stay in the user's OpenArt project.

## 8. When a command fails

| Symptom | Do |
| --- | --- |
| The browser is missing or exits at once | `hyperframes browser ensure`, then the check in section 2. Where the session's restrictions keep the browser from starting, finishing cannot render here: follow the last paragraph of this section |
| A download by the tools crawls on a machine that uses a proxy | The tools do not read the system's proxy settings. When `HTTPS_PROXY` is set in the environment, add `NODE_USE_ENV_PROXY=1` to the command so the download goes through it; otherwise tell the user how long it will take and offer to carry on without finishing |
| `gsap.min.js` is not in the renderer's folder | Download it once into `assets/` from `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`; the page keeps loading the local file |
| The render ends in black | Lower the root `data-duration` to the picture's `ffprobe` length |
| A timed `<video>` fails the check | Give it `data-has-audio="true"` or `muted` |
| A font renders as a fallback | Name a family from the list in section 5, or add the user's file under `assets/fonts/` with its `@font-face` |
| Footage freezes while seeking | Re-encode it with a keyframe every second: `ffmpeg -i in.mp4 -g 30 -c:a copy in-keyed.mp4` at 30 fps, and point the page at the new file |

When finishing cannot be completed after the generations are paid for, deliver the accepted clean
generations as they are, say plainly that the added words and the joins are missing, and let the user
choose: keep the clean version, or see a new quote for a version whose words the video model makes.
