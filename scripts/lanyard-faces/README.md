# Lanyard card faces

The hero lanyard is a real 3D card. Its two faces are painted from
`public/lanyard/card-front.png` and `public/lanyard/card-back.png`, which are
rendered from the two HTML sources in this folder at 1024 x 1440.

The design is the owner's Stitch ID-card pair: a pale porcelain front with an
arch portrait, and a deep navy back with target roles, links and relocation.
It is rebuilt here as plain HTML and CSS so the card faces stay offline,
script-free textures. No Stitch markup, buttons or runtime libraries ship.

## Render the faces

```bash
npm run lanyard:render
```

The script opens each HTML file in Chromium at 1024 x 1440, waits for the
Google fonts (Syne, Inter, IBM Plex Mono) and the portrait, removes the
presentation shadow and corner radius (the 3D card supplies those), checks that
the card does not overflow and that the top bar stays below the die-cut band,
then overwrites the two PNGs in `public/lanyard/`.

## Add the portrait

Drop the square photo here as `portrait.jpg`, `portrait.jpeg`, `portrait.png`
or `portrait.webp`, then run `npm run lanyard:render` again. The script replaces
the placeholder with it and covers the 1:1 `[data-portrait-frame]`.

The raw photo is git-ignored: only the rendered card face is committed and
served. Without a photo, the neutral placeholder is rendered.

## Rules the faces must keep

- Facts come only from `PROFILE.md`; the employer is `ObjectWays`, never
  "Objectways Technologies".
- No skill scores: the toolkit uses honest descriptors, not pips.
- No phone number, personal email or home address.
- The physical die-cut slot is cut by the 3D card, so the artwork leaves the top
  54px clear instead of drawing its own slot.
- The portrait frame is exactly 1:1; the arch is a mask over that square.
- Keep small light-face labels at `#475569` or darker; keep navy-face labels at
  `#94a3b8` or brighter. Never use low-alpha text.
- No scripts, buttons, flip controls, copy buttons or hover states in either
  source. The 3D card owns flipping and dragging.
