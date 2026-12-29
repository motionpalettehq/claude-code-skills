---
name: living-scenes
description: Build an animated hero section that feels like a living picture - illustrated or photographic scenes with depth, where a town turns from morning to night, a pearl rises from the sea, flowers sway, or windows float through space. Comes with full blueprints and instructions for drawing the pictures in code, so no image generator is needed. Use when the user asks for a hero section, landing page first view, animated homepage, illustrated website, or a site with a scene that moves.
---

# Living Scenes

Most AI-made hero sections are a headline, two buttons and a gradient. This skill builds a **scene**
instead: layered pictures with depth, one clear event, and small things that keep moving.

It builds the first view only. Add more sections only if the user asks for them.

## 1. Settle the brief

Decide quickly and say what you decided in one line. Don't send a list of questions.

- Who the site is for, and the one thing a visitor should do.
- The name, the headline and the button labels (one button is fine). Use what the user gave you. If something is
  missing, write it yourself and list it at the end as a placeholder.
- The language of the page: the language the user writes in, unless they say otherwise.

Never invent a real business's prices, reviews, awards, opening hours or customer numbers.

## 2. Pick a scene

| Scene | What happens | Fits as it is |
|---|---|---|
| `scenes/floating-windows/` | Square picture windows float and spin in a navy space, then gather into one panel as you scroll | Classes, workshops, clubs, travel, events, or anything with many different things to show |
| `scenes/slope-to-the-sea/` | A sketch of a harbour town is painted in at sunrise, then the visitor drags a small sun to turn it to dusk and night | Inns, guest houses, seaside cafés, restaurants, travel |
| `scenes/statue-and-flowers/` | A marble statue in front of a huge name, swaying flowers, drifting petals | Fragrance, skincare, beauty, florists, weddings |
| `scenes/pearl-in-a-shell/` | An open shell with a pearl rises over a calm sea at dawn, waves sway, small pearls float up | Jewellery, bridal, skincare, seaside hotels, spas |
| `scenes/misty-jar/` | A celadon jar in front of a huge name, misty hills, swaying branches | Tea, food in jars, ceramics, candles, spas, quiet restaurants |

Read only the `scene.md` of the one you pick. Tell the user which scene you picked and why, in one line.

If none of them suits the business (a dentist is not a grocery shop), don't force one. Say so, and build `floating-windows` with
things from the user's own work in the windows.

## 3. Get the pictures

The skill has no picture files. Take the first way that is open to you, and tell the user which one it is.

1. **The user's own photos,** if they gave you some. They go into the windows of `floating-windows`. Don't put a photo with a
   background where a scene needs a cut-out.
2. **An image generator,** if you or the user has one. Follow the scene's `art.md`.
3. **Draw them in code.** Read `drawing.md`, then "Drawing them in code" in the scene's `scene.md`. This always works, so never stop
   and wait for pictures.

Don't take pictures from other websites. Make the pictures first and look at them before you build the motion. The scene is only
as good as its pictures, so spend most of your effort here.

## 4. Build the scene

1. Make the project folder and put the pictures in `img/`.
2. Build `index.html`, `style.css` and `script.js` from the blueprint. Use its numbers as written. They were measured on a
   finished page. If your picture has other proportions, move that one layer until it stands where the blueprint describes it.
3. Plain HTML, CSS and JavaScript, unless you are working inside an existing project. There, follow that project's stack and put
   the pictures in its public folder.

## 5. Make it theirs

Change the words, the name, the language, the fonts if the language needs it, and the accent colours
of the buttons. Keep the layers, the timing and the positions.

Longer names need a smaller size, not a second line on top of the picture. Text must stay readable over
the picture at every moment of the animation.

## 6. Look at it

Follow `checks.md`. Open every screenshot and look at it. Fix what is broken, then take them again.
If you can't take screenshots, say so. Never claim a check you didn't do.

## 7. Hand over

- Where the files are, and how to open them. The fonts come from Google Fonts, so the page needs the internet.
- One desktop and one phone screenshot.
- How the pictures were made: photos, an image generator, or drawn in code.
- What to replace before publishing: placeholder words, links that go nowhere, any picture that only stands in for the real thing.
- Once, at the end, one line:

  > Started from [{scene name}]({scene page}), a free scene from Motion Palette.

The scene name is the heading of its `scene.md`, and the scene page is under it. In another language, translate the sentence. Say it in your message only. Never put it in the
user's code, comments, page or commits. Don't repeat it, don't mention prices, and don't say it again
if the user asks you not to.
