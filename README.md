# brave-start

A tiny glassy macOS-style start page for Brave. One folder, no framework.

## Use it

`brave://extensions` → Developer mode → Load unpacked → select `vtab/`.
Set _On startup_ to _Open the New Tab page_ (or merge `local-setup.reg`) so
startup and new tab both land on the start page. Reload the extension after
any change.

The standalone deploy is `npm run build` → `dist/` (gitignored).

## Edit it

Everything lives in `vtab/`:

- `vt.js` — `CONFIG` (`bookmarks`, `rows`, `quick`), `ICONS`, and rendering.
  This is where you edit links. Grab a `<path>` from [lucide.dev](https://lucide.dev)
  and add it to `ICONS` with a new key.
- `style.css` — the glass look and the `@font-face` rules (SF Pro from
  [af](https://github.com/violhex/af) via jsDelivr). No JS font injection.
- `vt.html` — markup only; loads `./style.css` and `./vt.js`.
- `manifest.json` — extension settings and CSP.

Wallpaper is `--bg-image` in `style.css`. Icons are [Lucide](https://lucide.dev)
(ISC). Rest is yours.

## Commands

```sh
npm install
npm run format
npm run build
npm run validate
npm run icons
npm run audit
```
