# brave-start

A little start page I use as my browser homepage. Glassy macOS look, one panel,
dark only. No build step, no framework — just an HTML file and a stylesheet.

## Use it

Open `index.html`, or point your browser's homepage at it. On Brave the new-tab
page can't be overridden natively, so I use the _Custom New Tab URL_ extension.

## Edit your links

Everything lives in the `CONFIG` block at the top of `index.html`:

- `bookmarks` — the grid up top
- `rows` — the middle nav (`AI` / `Tools` / `Guides` expand inline)
- `quick` — the little text row at the bottom

Icons are keys in the `ICONS` object further down. Grab a `<path>` from
[lucide.dev](https://lucide.dev) and drop it in with a new key.

## Fonts

SF Pro, pulled from my [af](https://github.com/violhex/af) repo via jsDelivr.
Swap the `fontBase` / `fonts` in `CONFIG` for whatever you want. If a font can't
load it falls back to Inter.

## Notes

- Wallpaper is set with `--bg-image` near the top of `index.html`. The blur only
  looks right over something dark, swap it for whatever.
- Icons are [Lucide](https://lucide.dev) (ISC). Rest is yours, do what you want.

## Commands

```sh
npm install
npm run format
npm run build
npm run validate
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs the build + validation + icon
check + audit on every push and pull request. Local hooks are optional — CI is
the gate.

## Git

The whole project lives in this repo. `dist/` is build output (ignored); the
source of truth is `index.html` + `style.css`.
