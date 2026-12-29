# A pearl in a shell

Scene page: https://motionsites.tech/samples/pearl-shell/?utm_source=claude-skill&utm_medium=skill&utm_campaign=living-scenes

An open shell holding one large pearl rises in front of a huge name, over a calm sea at dawn. Waves and coral sway in
the two corners, and small pearls and bubbles float up. Nothing shouts: it is a painting that breathes.

It plays by itself. Take screenshots at 0.6, 4 and 9 seconds, and once with reduced motion.

## The pictures to make

The pictures don't come with the skill. Get them in one of the three ways in `SKILL.md`, and save them in `img/` with these
names (`.svg`, `.webp` or `.png`).

| Files | What they are |
|---|---|
| `hero_bg` | a calm sea at dawn, 1800x1200, the horizon a third up, a hazy headland at the right, the left half calm |
| `statue` | an open shell holding one large pearl, about 1000x1500, transparent, trimmed to its edges (the file is called `statue` in every scene of this kind) |
| `flowers_left`, `flowers_right` | waves and coral for the two bottom corners, 1000x1000, transparent |
| `petal_1` to `petal_6` | three small pearls and three bubbles, 160px, transparent |

### Drawing them in code

- **White text.** The name and the top bar are white, so the upper sky must be a middle tone. Pale skies hide them.
- **Light.** The sun is low at the right, near the horizon. Shell, pearl and waves are lit from the right, and the headland is a dark,
  hazy shape against it.
- The headline stands on the left corner picture, from its middle down. Keep that part dark and calm, with no light flowers or foam in
  it. On a phone it also crosses the main picture, so raise the shade there until every word can be read.

- **Background.** Sky in 8 to 12 flat bands from #7FB3B5 at the top to coral and pearl at the horizon, with long thin clouds. Sea in
  rows of short horizontal dashes, small and close at the horizon, long and wide near you, with a column of warm dashes under
  the light.
- **Shell.** A tall fan standing on its hinge: 11 to 15 ribs from one point at the bottom, ending in a scalloped edge. Each rib has a
  lit and a shaded side. Four or five growth lines run across all the ribs. Inside, coral at the hinge to pearl white at the
  edge. In front of it, the lower half, seen from the side as a shallow bowl, joined to the fan by a
  hinge at the back. At its foot, a little foam and a few tiny bubbles, so that it sits in the water. The pearl sits in the bowl and takes up a third
  of its width.
- **Pearl.** A circle with a base of #F3EEE8, a shaded crescent in blue-green, a warm bounce from the shell at the bottom, one small
  sharp highlight, and its shadow on the shell.
- **Corners** (`flowers_left`, `flowers_right`, 1000x1000, transparent). They grow from the bottom corner and lean towards the middle.
  Curling waves in three tones with cut-out foam edges, and branching coral in front. Fill the hollow under a curl with dark water, or the pale sky
  shows through behind the headline. The bottom and the outer side must be full, with no gap,
  because they stand at the screen edge. On the inner side every leaf must end inside the picture, not at a straight cut. Make the right one different from the left, not a mirror of it.
- **Bubbles.** A thin ring, a highlight and a lighter lower edge. No fill.

## What to change for the user

- The name (large, and small at the top left), the headline, the links, the buttons, the alt text and the page title.
- It suits jewellery, bridal, skincare, seaside hotels and spas. For another business, choose another scene.
- The headline is two short lines, each at most 28 letters in Latin script or 10 in Japanese. No paragraph under it.
- Every link and button needs somewhere to go. Leave out the ones the user can't fill, and say so. The main button stays: if it has
  no link yet, use a plain placeholder such as `#book` and tell the user first thing that it doesn't work until they send you the address.
- The labels in [ ] are the sample's. Write labels for where the user's links go. With only one link, keep the light button and the pill, and leave the rest out.
- The user's main action is the light button, and the outline button at the top right repeats it.

**The big name.** It was sized for 7 letters. After the fonts load, measure it in script.js and scale the font size down
until it is at most 86% of the screen width. A name of 5 letters or fewer may grow until it fills about 60%, as long as the main picture still covers only its lower part. Keep the name on one line. The
rim of the shell hides the lower part of some letters on purpose. Every letter must still be readable from its upper half. If a short
word or a sign such as "&" is hidden, lower the shell box until it is not: on the desktop, bottom down to -12vh. A long name on a wide screen usually needs about -8vh.

**Fonts.** Imbue has Latin letters only. For a Japanese name use Noto Serif JP 400 at 60% of the size below. For Japanese
text use Noto Serif JP 500 everywhere instead of Cormorant, the small name 24px (phone 20px), headline size clamp(26px,3vw,42px) (phone 25px), line-height 1.5.

## Blueprint

The numbers below are for a 7-letter Latin name. Where the notes above say something else for a long or a Japanese name, the notes win.

Build index.html, style.css and script.js for one screen. HTML, CSS and JavaScript only. Animate only transform and opacity.
The words in [ ] are the sample's.

■ Overall
- Google Fonts, display=swap: Imbue (300, 400) for the name, Cormorant Garamond (500, 600) for the rest.
- Colours: sea #7FB3B5, coral #E39B85, pearl #F3EEE8, sand #D9BFA0, deep indigo #23384A for the shade and the dark text only. No gold, no black. White text on the picture.
- The page is exactly one screen tall (100svh, minimum 620px), overflow hidden. Phone layout: width 760px or less, or any screen taller than it is wide (`max-aspect-ratio: 1/1`).

■ Layers, back to front
background → glow → big name → shell (`statue`) → pearls and bubbles (petals 1 to 6) (z 3) → flowers left and right (z 3, after the petals) → shade (z 4) → text (z 5) → top bar (z 50)

Each moving layer has two elements: an outer box that follows the mouse, and the picture inside it that does its own
motion. Otherwise one transform overwrites the other. Place the shell box with the separate CSS property `translate`. Run the opening as a transition on the picture, then start the breathing as an animation on the same picture once it has arrived, so they never fight.

■ Top bar (fixed, white, padding 18px clamp(20px,4vw,56px))
- Left: the name, Imbue 400, 30px (phone 24px). Right: two links ["Pearls", "How to choose"], 16px, weight 600, letter-spacing .12em, 28px apart; then an
  outline pill ["Book a fitting"], 13px, letter-spacing .1em, 1px white border at .7, padding 10px 20px. Its background is a dark tint, rgba(35,56,74,.28), so that the white
  text can be read on the bright sky.
- Phone: no links. The pill stays at the right, 12px, padding 9px 14px.

■ Placement
- Background: a box 4% bigger than the screen on every side, hero_bg with object-fit cover. Behind it, for slow connections, a gradient #9CC6C4 → #E8B9A8 (60%) → #7FB3B5.
- Glow: radial-gradient(45% 35% at 62% 62%, rgba(241,190,170,.55), transparent 70%) over the whole screen.
- Big name: top 9vh, centred, Imbue 300, clamp(110px,21vw,360px), line-height .9, letter-spacing -.01em, white at .88. Phone: top 13svh, 27vw.
- Shell: height 72vh, bottom -4vh, left 50%, translate -30% 0, width auto and max-width none (a max-width squashes it). Its rim hides the lower part of the name. Phone: height 52svh, bottom 17 to 22svh so that its foot stays clear of the headline, translate -50% 0, so that the pearl stays above the headline.
- Flowers: width min(42vw,620px), bottom -3vh, left one at left -4vw, right one at right -4vw. Phone: width 62vw, bottom -2svh, and 14vw past each side. Never lift them so far that the straight bottom edge of the picture shows.
- Shade, only so that the text can be read: radial-gradient(55% 55% at 12% 88%, rgba(35,56,74,.55), transparent 70%). Phone: instead, a vertical gradient over the
  bottom 42%, transparent → rgba(35,56,74,.75).
- Text: left clamp(20px,6vw,96px), bottom clamp(40px,10vh,110px), max-width 560px. Phone: 20px at both sides, bottom 44px.
  Headline ["The light of a calm morning," / "close to your heart."]: weight 500, clamp(30px,3.4vw,48px) (phone 28px), line-height 1.3, letter-spacing .02em, shadow 0 2px 24px rgba(35,56,74,.35).
  26px below, two pills, 12px apart, wrapping when they don't fit: the light one ["Book a fitting"] with linear-gradient(135deg,#F3EEE8,#F1D6CB) and dark text #23384A;
  the outline one ["See the pearls"], 1px white border at .75, white at .06. Both weight 600, 15px, letter-spacing .1em, padding 15px 30px (phone 14px, 13px 22px),
  2px up on hover.

■ Opening (once). ease-out is cubic-bezier(.2,.7,.1,1)
1. Big name: letter by letter, from 40% lower and transparent, 1.4s, first letter at .15s, each next one .08s later.
2. Shell: from .3s, from 6% lower and 1.02x, over 2.2s.
3. Flowers: fade in from .9s over 1.6s.
4. Shade: from 1s over 1.5s. Headline lines: at 1.2s and 1.45s, from 24px lower, 1.2s. Buttons: at 1.8s, from 16px lower, 1.2s.
Everything also fades in from transparent. Pearls and bubbles are already rising at the start. Start when the background, the main picture, the waves and the fonts have loaded (the name is measured), and 2.5s after opening at the latest. Draw the starting state first, wait two frames, then start.
For screen readers, give the big name one aria-label and hide its letters.

■ Quiet motion (never stops). "A cycle" is the whole way there and back, so with CSS `alternate` the duration is half a cycle
- Background: 36s each way, from scale 1.04 and 1% left to scale 1.10, 1.5% right and 1% up.
- Glow: opacity .45 ↔ .85, 9s a cycle. Shell: from 2.6s, .6% up and 1.008x and back, 10s a cycle, origin at the bottom centre.
- Flowers: sway from their own bottom corner, the left one 1.6 degrees (7s a cycle), the right one -1.4 degrees (8s a cycle).
- Pearls and bubbles: 16 on a desktop, 9 on a phone, the six kinds in turn, each 18–44px wide, starting just below the screen at a random left 0–100%.
  Each rises 118vh in 11–21s at a steady speed, drifting a random amount up to 6vw left or right. Give each a random negative delay of 0–20s, so that
  some are already rising at the start. Opacity 0 → .95 in the first 10%, → 0 in the last 15%. The picture inside sways 12px left and right,
  2.5–5.5s a cycle. Never rotate or squash them: they are round.

■ Mouse (only with a real pointer)
- Depth: background .15, big name .3, shell .5, waves .9. Mouse position is -.5 to .5 from the screen centre. Move each outer box the other way by position ×
  depth × 30px across and 18px down. Each frame, close 6% of the remaining distance.

■ Reduced motion
- Everything is in place from the start, nothing moves, and there are no floating pearls or bubbles. The few tiny bubbles painted into the shell picture stay.

## Checks for this scene

- At .6s the name is arriving. At 4s everything is there.
- The shell keeps its shape (not squashed, above all on the phone), and the pearl is clear of the text and the top bar.
- No straight cut edge shows where a wave picture ends, above all on the phone.
- The headline, the buttons and the pill can be read. If light foam sits behind the headline, raise the shade by .15.
- With reduced motion, the picture is complete, without pearls or bubbles.
