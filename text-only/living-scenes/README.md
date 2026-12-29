# Living Scenes

Build an animated hero section that feels like a living picture. Five scene blueprints are included: a
harbour town that turns from morning to night, a pearl in a shell, a tea jar in the mist, a statue among flowers, and
picture windows floating in space.

## Try it

- *"Make a hero section for my small tea shop. Everything is sold in jars."*
- *"I run a guest house by the sea. Build a homepage top that moves, with a button to book a room."*
- *"Make an animated first view for our weekend workshops: pottery, cooking and painting."*

Claude picks the scene that fits, draws its pictures or uses yours, puts in your name and your words, checks the page at desktop and phone size, and lists
what to replace before you publish.

## What it needs and what it does

- You don't need an image generator. Claude draws the pictures in code, in the style of a printed picture book. If you have photos
  or an image generator, it uses those instead.
- Drawing takes Claude a while, and the result is different every time. Tell Claude what you want changed in a picture.
- The screenshot check is optional. It needs Python with [Playwright](https://playwright.dev/python/docs/intro), which you
  install yourself, or another browser tool that Claude can use.
- This edition is text only. Another edition, with finished pictures and a screenshot script, is [on GitHub](https://github.com/motionpalettehq/claude-code-skills).
- The finished page loads its fonts from Google Fonts.
- When Claude hands over the page, it adds one line to its message with a link to the scene on motionsites.tech, our
  website, which also sells other designs. The line never goes into your page or code. Ask Claude to leave it out and it will.
- The skill collects no data and sends nothing to us.

## If something goes wrong

Tell Claude what looks wrong on the page, or write to us through [our contact page](https://motionsites.tech/contact/).

## Licence

The other instructions are [MIT](LICENSE). The scene blueprints have [their own licence](skills/living-scenes/scenes/LICENSE.md).
