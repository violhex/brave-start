# brave-start

A little start page I use as my browser homepage. Glassy macOS look, one panel,
dark only. No build step, no framework — just an HTML file and a stylesheet.

## Use it

**Standalone:** open `index.html`, or point your browser at it.

**As a new-tab extension:** `brave://extensions` → Developer mode → Load
unpacked → select the `vtab/` folder. Set `On startup` to _Open the New Tab
page_ (or merge `local-setup.reg`) so startup and new tab both land on the
start page. The `vtab/` folder is generated — reload the extension after
`npm run build`.

## Edit your links

`index.html` is the single source of truth. Everything lives in the `CONFIG`
block at the top:

- `bookmarks` — the grid up top
- `rows` — the middle nav (`AI` / `Tools` / `Guides` expand inline)
- `quick` — the little text row at the bottom

Icons are keys in the `ICONS` object further down. Grab a `<path>` from
[lucide.dev](https://lucide.dev) and drop it in with a new key.

## Fonts

SF Pro, pulled from my [af](https://github.com/violhex/af) repo via jsDelivr.
`CONFIG.fontBase` / `CONFIG.fonts` in `index.html` are the source; `npm run
build` turns them into `@font-face` rules in `vtab/style.css`. The standalone
page injects them at runtime. Fallback is Inter.

## Notes

- Wallpaper is set with `--bg-image` in `index.html` (and generated into the
  extension CSS). Swap it for whatever.
- Icons are [Lucide](https://lucide.dev) (ISC). Rest is yours, do what you want.
- Generated files (`dist/`, `vtab/vt.html`, `vtab/vt.js`, `vtab/style.css`) and
  `local-setup.reg` are gitignored — only the sources are public.

## Commands

```sh
npm install
npm run format
npm run build
npm run validate
npm run icons
npm run audit
```
