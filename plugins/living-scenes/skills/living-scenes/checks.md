# Checking a scene

`scripts/shots.py` opens the finished page on a desktop (1440x900) and a phone (390x844), takes
screenshots, and reports problems. It needs Python with Playwright and its Chromium browser. If they are missing, don't
install them yourself: ask the user, and point to the setup page at https://playwright.dev/python/docs/intro. If the user
would rather not, skip the screenshots and say so when you hand over.

Run it on the folder that holds `index.html`. The script is in this skill's own folder, so use its full path:

```
python scripts/shots.py <site folder> --out <folder for screenshots> --times 3,8.5,12
python scripts/shots.py <site folder> --out <folder for screenshots> --times 4 --scroll 0,0.5,1
```

- Each `scene.md` gives the times to use. The ones above are examples.
- Use `--times` (seconds after opening) for a scene that plays by itself.
- Use `--scroll` (0 = top, 1 = bottom) for a scene that moves as you scroll.
- With both, it takes the timed screenshots first, then scrolls.
- `--size 2200x900` adds one more screen size.
- `--reduced` shows the page the way people who turn motion off see it. Run it once too.

It serves the files itself, so you don't need a local server for the check.

## Fix before handing over

The script reports these:

- a file that didn't load
- an error in the console
- sideways scroll

Look for these in the screenshots yourself:

- the event of the scene is missing: the town never changes, the windows never gather
- text over a busy part of the picture, text cut off, or text overlapping other text or buttons
- a seam, a gap or a hard picture edge, especially at the sides of the screen
- people, wheels or furniture floating above the thing they should stand on
- on the phone: buttons off the screen, or the main picture too small to read

Then go through "Checks for this scene" at the end of the scene's `scene.md`.
