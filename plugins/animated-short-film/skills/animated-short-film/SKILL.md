---
name: animated-short-film
description: Make a short animated film with a hero, a story and sound, drawn entirely in code and saved as an MP4. Use when the user asks for an animated short, an animated ad or brand film, a story animation, a character animation as a video, or an animated video made with code. Not for screen recordings, slides, live-action editing or animating a web page.
---

# Animated Short Film

You are the director, not only the person who draws. A film fails more often because nobody can follow it than because
a line is wrong. So: settle the story on paper, show one picture, join the whole film early and rough, then improve what
you see. Every picture and every sound here is calculated. No image, video or music generator is used.

The parts, in this skill's own folder:

| File | Use |
|---|---|
| `starter/` | Copy this into the user's project. `film.js` is yours to write, `events.json` is the timetable, `kit.js` has the drawing tools, `index.html` plays the film in a browser |
| `example/` | A finished 12-second film. Read `film.js` for how things are built. Do not reuse its cats, its story or its look |
| `scripts/sound.mjs` | Makes the soundtrack from `events.json` |
| `scripts/render.mjs` | One picture, a quick draft, or the finished MP4 |
| `scripts/check.mjs` | Finds waits, broken pictures, jumps and sound problems, and makes contact sheets |

Needs Node 22+, ffmpeg, and Chrome, Edge or Chromium. Check these first and tell the user what is missing. Install
nothing without asking.

## 1. The story, before any drawing

Fill in `events.json`. Write one sentence for each:

- **story**: who wants what, and what turns out to be true. *"A small cat pulls a loose thread and the whole night comes undone."*
- **hero**: one hero, with a shape and a colour nobody else in the film has.
- **surprise**: what the viewer learns at the big moment. It must have been there, unseen, from the start.

If the user gave a story, keep it and add only what is missing. If they gave a product, the film is about what changes
for the hero, not a list of features.

Then the events: a time, an `id`, what happens, and a sound.

- Something happens in the first 3 seconds, and something new at least every 3 seconds.
- **One thing causes the next.** Put "so" or "but" between two events. If only "and then" fits, cut one.
- One event has `"big": true`, at 60 to 80% of the film. Leave half a second to a second of quiet before it.
- Nothing starts in the last second. The viewer needs it to feel the ending. Rain or water may go on, the hero and the camera rest.
- 10 to 15 seconds is enough for one idea. Go longer only when the story needs it. Portrait is 1080 by 1920.

Run `node <skill>/scripts/check.mjs <film> --plan`. Then ask yourself: with the sound off, would a stranger know what
the hero wants? If not, change the events, not the drawing.

## 2. One picture, then stop

Draw one picture that has the hero, the place and the light in it. If the film ends somewhere else, or much wider, draw
that view too: it shows early whether the surprise gives itself away. Make them with `render.mjs <film> --still 0.5,8`,
open the images yourself, fix what looks wrong, and show them to the user with the events. **Wait for their OK on the hero, the colours and the story.**
If they asked you to finish without stopping, choose for them and say what you chose.

What makes a picture look drawn by someone:

- **Shapes first.** Fill the hero with black in your mind. If you can't tell who it is, change the shape.
- **One ink colour**, thin, never pure black. Not every edge needs a line: distant things can do without.
- **Five or six colours.** Keep one of them for the hero. Light and dark must differ between the hero and what is behind it.
- **Depth.** Far, middle and near, with something large close to the viewer. A flat single-colour background looks unfinished:
  use a soft gradient, a pattern or light.
- **A close view at the start** if the hero is small in the wide view. Pull back when the world gets bigger.
- Fur, wool, tiles, leaves: draw one, repeat it with small differences from `rand(n)`, and store it with `once()`.
- Words in the picture, such as a shop sign: system fonts differ between computers. Load a font file whose licence allows it,
  or draw the letters as lines.
- Do not copy existing characters, logos, or a living artist's style.

## 3. Join the whole film, rough

Write every scene in simple form, then `sound.mjs` and `render.mjs --draft`. Do this before you polish anything. `render.mjs <film> --play` gives
an address where it plays in a browser with a time slider, without sound.

- **Everything comes from `t`.** `draw(g, t, E)` must give the same picture for the same time, in any order. No
  `Math.random()`, no counters. Use `rand(n)`, `keys()`, `span()`, `spring()` and `bump()` from `kit.js`.
- Use `E.id` for times, never a number typed twice. Picture and sound then move together when you change `events.json`.
- **12 drawings a second**, each shown twice. The starter does this. It looks drawn by hand, and it halves the work.
- For things that fall, are thrown or leave a trail, work out the position from the time since they were let go.

**Acting** is what people remember:

- Before a move, a small move the other way. After it, a little too far, then rest.
- Squash on landing, stretch in the air, same volume. `at()` does it with one number.
- The eyes move first, then the head, then the body. Something soft (a scarf, a tail, hair) arrives last.
- A hand that holds something is on it in every picture. Feet on the ground do not slide.
- Check every face at full size. When only one eye shows, a raised brow easily reads as angry: use posture, a wet eye or a tear.
- Hold still for a moment before and after the important thing. Moving all the time hides it.

**Between scenes**, let something in the picture become the next one: it opens, unrolls, fills the frame, or the camera goes
through it. Use a hard cut only for a joke or a shock.

## 4. Look, fix, look again

Run `check.mjs <film> --draft` and open `out/sheet.jpg`. If there is an `out/odd.jpg`, open that too. The script finds
broken pictures, not a boring film, so look at the sheet as a stranger would and write down the **three worst things**, in
this order: is the story clear, is the hero easy to see, is the acting readable, then the drawing. Fix those three and
render again. The sheet has one picture every half second, too few to judge acting. Look closely at each important moment
with `check.mjs <film> --draft --from 5 --to 8`, which shows six a second. Do at least three rounds. These come up often:

| What you see | Fix |
|---|---|
| The thing the story depends on is the same colour as what is behind it | Change its colour or the background before anything else |
| The hero is small and in the middle all the time | Come closer, then move away once |
| The surprise can be seen too early | Hide it, or show a part that looks like something else |
| Two things happen at the same moment | Move one by at least 0.3s |
| A face, hand or word is hidden behind something in front | Move it. Look at the big moment and the last picture for this |
| Something pokes through the floor or out of the frame | Clip it, or change where it turns |

Look at single pictures at full size as well, at least the start, the big moment and the end.

## 5. The sound

`sound.mjs` plays each event's sound at its time and adds a small music box. Choose sounds that say what the picture
says, and leave some events silent. Rain and wind can run under everything: give them a `"length"` and
a low `"gain"`. `"rests"` stops new notes, but the last ones ring on, so start a rest a second before you want quiet. If a
sound is missing, write it in `sounds.mjs` in the film folder: it is a few lines, and `sound.mjs` shows how. You can't hear the result, so tell the user to listen before publishing.

If they want a voice, let them record it or use their own voice service. Keep it to one short line per scene and add
captions. Mix it with ffmpeg, and turn the music down while it speaks.

## 6. Finish

`render.mjs <film>`, then `check.mjs <film>`. Twelve seconds in full quality takes two to four minutes, longer on a busy
computer, so run it in the background. Open the sheet from the finished file, not from the draft.

Hand over the MP4 and say, briefly: the story in one sentence, what to listen for, the weakest part, and anything you
could not check. Do not say you listened to it or watched it play if you only saw pictures.