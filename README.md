# Claude Code skills for websites that move

Two free skills from [Motion Palette](https://motionsites.tech/?utm_source=github&utm_medium=readme&utm_campaign=skills).
One puts a living picture at the top of your site. The other fixes motion that makes a page look cheap.

![Five websites with moving scenes: a harbour town being painted in, a pearl in a shell, a tea jar, a statue among roses, and picture windows in space](docs/living-scenes.webp)

| Skill | Say this to Claude |
|---|---|
| [**Living Scenes**](#living-scenes) | *"Make a hero section for my small tea shop. Everything is sold in jars."* |
| [**One Good Move**](#one-good-move) | *"The animation on this page looks cheap. Fix it."* |

## Install

In Claude Code:

```
/plugin marketplace add motionpalettehq/claude-code-skills
/plugin install living-scenes@motion-palette
/plugin install one-good-move@motion-palette
```

Take one or both. Claude uses them when your request fits, or you can call them yourself with
`/living-scenes:living-scenes` and `/one-good-move:one-good-move`.

<details>
<summary>Install by hand instead</summary>

Copy `plugins/living-scenes/skills/living-scenes` or `plugins/one-good-move/skills/one-good-move` into
`~/.claude/skills/` for every project, or into `.claude/skills/` for one project.

</details>

## Living Scenes

Ask Claude for a hero section and you often get a headline, two buttons and a gradient. This skill builds a scene
instead. The artwork is included, so you don't need an image generator.

Claude built the five sites at the top of this page with the skill. The shops are made up.

| Scene | What happens | See it live |
|---|---|---|
| A slope down to the sea | A sketch of a harbour town is painted in at sunrise. Drag the sun, and it turns to dusk, then night | [Harbour Lantern](https://motionsites.tech/skills/living-scenes/sites/slope/) |
| Floating windows | Picture windows turn slowly in space, then gather into one panel as you scroll | [ひとてま](https://motionsites.tech/skills/living-scenes/sites/windows/) |
| A pearl in a shell | A shell rises over a calm sea at dawn, and small pearls float up | [Shiori Atelier](https://motionsites.tech/skills/living-scenes/sites/pearl/) |
| A jar in the mist | Branches sway around a celadon jar while mist hangs over the hills | [花ことば](https://motionsites.tech/skills/living-scenes/sites/jar/) |
| A statue among flowers | A marble statue stands among swaying roses while petals drift past | [Linden & Rose](https://motionsites.tech/skills/living-scenes/sites/statue/) |

Claude picks the scene that suits your business, or tells you when none of them does. It puts in your name, your words and
your language, checks the page at desktop and phone size, and lists what to replace before you publish.

For the screenshot check, Claude needs Python with Playwright. Without them it still builds the page.

```
pip install playwright
python -m playwright install chromium
```

## One Good Move

![The same pricing card before and after: on the left everything fades and glows, on the right only the price changes](docs/one-good-move.webp)

A page looks cheap when everything on it moves. This skill picks the one thing that should move, gives it weight, and
makes the rest hold still. Your words, colours and features stay as they are.

We built the "before" card with the usual habits on purpose. Claude made the "after" from it with this skill.
[Compare them yourself](https://motionsites.tech/skills/one-good-move/?utm_source=github&utm_medium=readme&utm_campaign=one-good-move).

It comes with two small scripts that need Node 18 or newer. One lists the habits in your files by line number. The other
prints a spring as a CSS curve. They change nothing by themselves and send nothing anywhere.

## Licence

- **One Good Move** is [MIT](plugins/one-good-move/LICENSE).
- **Living Scenes**: the instructions and the script are [MIT](plugins/living-scenes/LICENSE). The scenes and pictures have
  [their own licence](plugins/living-scenes/skills/living-scenes/scenes/LICENSE.md). Use them on your own and your clients'
  websites, commercial ones too, without credit. Don't sell them or pass them on as templates, stock art or another skill.

The pictures were made with AI image generation.

## More

Made by Mina at [Motion Palette](https://motionsites.tech/?utm_source=github&utm_medium=readme&utm_campaign=skills),
a library of prompts for websites that move. New work goes up on [X](https://x.com/motionpalette_).
