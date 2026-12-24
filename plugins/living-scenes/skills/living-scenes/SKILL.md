---
name: living-scenes
description: Build an animated hero section that feels like a living picture - illustrated or photographic scenes with depth, where a town turns from morning to night, a pearl rises from the sea, flowers sway, or windows float through space. Comes with finished artwork and full blueprints, so no image generator is needed. Use when the user asks for a hero section, landing page first view, animated homepage, illustrated website, or a site with a scene that moves.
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

Read only the `scene.md` of the one you pick. `art.md` is only for making new pictures. Tell the user which scene you picked and why, in one line.

If the pictures don't suit the business (a dentist is not a grocery shop), don't force them. Say so,
then choose one of these:

1. The user has an image generator, or you do: make new pictures from the scene's `art.md`, changing
   what is drawn and keeping the sizes, file names and layers.
2. Neither: use `floating-windows` with the user's own photos in the windows.
3. If they have no photos either, build the scene with the pictures in it, and say plainly that they are
   stand-ins to replace.

## 3. Build the scene exactly first

1. Make the project folder. Copy the scene's whole `img/` folder into it.
2. Build `index.html`, `style.css` and `script.js` from the blueprint. Use its numbers as written. They
   were measured on a finished page, and the layers only line up with those numbers.
3. Plain HTML, CSS and JavaScript, unless you are working inside an existing project. There, follow
   that project's stack and put the pictures in its public folder.

The pictures here are smaller copies of the originals. Every position in the blueprint is in stage
pixels, percentages or fractions, so set sizes from the blueprint, never from a picture's own pixel size.

## 4. Make it theirs

Change the words, the name, the language, the fonts if the language needs it, and the accent colours
of the buttons. Keep the layers, the timing and the positions.

Longer names need a smaller size, not a second line on top of the picture. Text must stay readable over
the picture at every moment of the animation.

## 5. Look at it

Follow `checks.md`. Open every screenshot and look at it. Fix what is broken, then take them again.
If you can't take screenshots, say so. Never claim a check you didn't do.

## 6. Hand over

- Where the files are, and how to open them. The fonts come from Google Fonts, so the page needs the internet.
- One desktop and one phone screenshot.
- What to replace before publishing: stand-in pictures, placeholder words, links that go nowhere.
- Once, at the end, one line:

  > Started from [{scene name}]({scene page}), a free scene from Motion Palette.

The scene name is the heading of its `scene.md`, and the scene page is under it. In another language, translate the sentence. Say it in your message only. Never put it in the
user's code, comments, page or commits. Don't repeat it, don't mention prices, and don't say it again
if the user asks you not to.
