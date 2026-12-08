// Generate the unpacked extension in vtab/ from the single source of truth:
// index.html (CONFIG, ICONS, markup, wallpaper) + style.css (visual tokens).
// Never edit the generated files in vtab/; edit the root files instead.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "style.css"), "utf8");

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (scripts.length < 2) throw new Error("Expected CONFIG + ICONS inline scripts in index.html");

const rawConfig = scripts[0];
const logic = scripts[1];

// CONFIG for the extension: fonts are handled by CSS @font-face instead of JS.
const config = rawConfig
  .replace(/fontBase:\s*"[^"]*",\s*/, "")
  .replace(/fonts:\s*\[[\s\S]*?\],\s*/, "");

// Strip the JS @font-face injection block; CSS owns fonts now.
const ifStart = logic.indexOf("if (CONFIG.fonts");
const iconStart = logic.indexOf("function icon", ifStart);
const extLogic = (ifStart === -1 ? logic : logic.slice(0, ifStart) + logic.slice(iconStart)).trim();

const main = html.match(/<main class="card">[\s\S]*?<\/main>/)?.[0];
if (!main) throw new Error("Could not find <main class=\"card\"> in index.html");

// Fonts come from CONFIG.fonts in index.html.
const fontBase = rawConfig.match(/fontBase:\s*"([^"]+)"/)?.[1]?.replace(/\/$/, "") ?? "";
const fonts = [
  ...rawConfig.matchAll(
    /\{\s*family:\s*"([^"]+)",\s*weight:\s*(\d+),\s*src:\s*"([^"]+)",?\s*\}/g,
  ),
].map((m) => ({ family: m[1], weight: m[2], src: m[3] }));

const format = (src) =>
  /\.woff2$/i.test(src)
    ? "woff2"
    : /\.woff$/i.test(src)
      ? "woff"
      : /\.otf$/i.test(src)
        ? "opentype"
        : "truetype";
const fontUrl = (src) =>
  /^https?:|^\.?\//.test(src) ? src : `${fontBase}/${src}`;

const faceCss = fonts
  .map(
    (f) => `@font-face {
  font-family: "${f.family}";
  src: url("${fontUrl(f.src)}") format("${format(f.src)}");
  font-weight: ${f.weight};
  font-style: normal;
  font-display: swap;
}`,
  )
  .join("\n\n");

const bg =
  html.match(/--bg-image:\s*url\("([^"]+)"\)/)?.[1] ??
  css.match(/--bg-image:\s*url\("([^"]+)"\)/)?.[1] ??
  "none";

const extCss = `/* GENERATED from style.css + index.html. Edit those files instead. */
${css.trim()}

/* Fonts generated from CONFIG.fonts in index.html — no JS injection needed. */
${faceCss}

:root {
  --bg-image: url("${bg}");
}
`;

const extHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Start</title>
    <link rel="stylesheet" href="./style.css">
  </head>
  <body>
    ${main}
    <script src="./vt.js"></script>
  </body>
</html>
`;

const extJs = `// GENERATED from index.html. Edit index.html instead.
${config.trim()}

${extLogic}
`;

writeFileSync(join(root, "vtab", "style.css"), extCss);
writeFileSync(join(root, "vtab", "vt.html"), extHtml);
writeFileSync(join(root, "vtab", "vt.js"), extJs);

console.log("Generated vtab/style.css, vtab/vt.html, vtab/vt.js from index.html + style.css");
