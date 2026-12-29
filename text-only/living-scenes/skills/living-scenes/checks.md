# Checking a scene

Look at the finished page in a real browser, with whatever you already have that takes screenshots: a browser tool, or
Playwright if it is on this computer. Don't install anything yourself. If you have nothing, ask the user, and point to
the setup page at https://playwright.dev/python/docs/intro. If the user would rather not, skip the screenshots and say so
when you hand over.

## Take these screenshots

- Two sizes: desktop 1440x900, and phone 390x844 with touch.
- Load the page fresh for each size. The seconds in a `scene.md` count from the moment the page has loaded, so start the
  clock there and don't reload between two times. The first load in a new browser is slow, so open the page once to warm it
  up. If you still miss an early time, say which one.
- For a scene that moves with the scroll, scroll to 0, half and the end of the page, and wait 1.5 seconds at each stop.
- Once more with `prefers-reduced-motion: reduce` turned on, the way people who turn motion off see it.

## Ask the browser these questions

- Did every file load? Look at the failed requests.
- Is the console free of errors?
- Does the page scroll sideways? Try to scroll right by 500px and read `scrollX`. It must stay 0.

## Look at the pictures

Open every screenshot. Fix these before handing over:

- the event of the scene is missing: the town never changes, the windows never gather
- text over a busy part of the picture, text cut off, or text overlapping other text or buttons
- a drawing you can't name at a glance, or one that looks unfinished next to the others
- a seam, a gap or a hard picture edge, especially at the sides of the screen
- people, wheels or furniture floating above the thing they should stand on
- on the phone: buttons off the screen, or the main picture too small to read

Then go through "Checks for this scene" at the end of the scene's `scene.md`.
