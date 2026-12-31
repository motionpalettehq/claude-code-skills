# Animated Short Film

Give Claude one sentence and get a short animated film with a hero, a story and sound, saved as an MP4. Claude draws
every picture in code and calculates every sound. You don't need an image, video or music generator.

[Watch the 12-second example](https://motionsites.tech/skills/animated-short-film/?utm_source=github&utm_medium=readme&utm_campaign=animated-short-film):
a small cat pulls a loose thread, and the whole night comes undone.

## Try it

- *"Make a 12-second film about a lighthouse that is afraid of the dark."*
- *"Make a short animated ad for my umbrella repair shop."*
- *"Make a vertical film about a snail who wins a race by mistake."*

Claude writes the story first, then shows you one picture and waits for your OK. After that it joins the whole film
roughly, looks for its worst parts and fixes them, at least three times.

## Install

`/plugin install animated-short-film --marketplace motionpalettehq/claude-code-skills`

## What it needs and what it does

You need Node 22 or newer, ffmpeg, and Chrome, Edge or Chromium. There are no packages to install.

It comes with three small scripts. One makes the soundtrack, one turns the drawings into a video, and one looks for long
waits, pictures where something is missing, and sound that is too loud or too quiet. They work on your computer, write
only inside your film's folder, and send nothing anywhere.

The skill collects no data.

## If something goes wrong

Claude can't hear the sound, so listen to it before you publish. If the film looks wrong, tell Claude what you see and
roughly when, or write to us through [our contact page](https://motionsites.tech/contact/).

## Licence

[MIT](LICENSE). The films you make are yours.