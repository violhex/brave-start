// Build: minify vtab/ (the single source) into dist/ for a standalone deploy.
import { minify } from "html-minifier-terser";
import CleanCSS from "clean-css";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "vtab");
const out = join(root, "dist");

const html = await minify(readFileSync(join(source, "vt.html"), "utf8"), {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  minifyJS: false,
  removeAttributeQuotes: false,
  removeOptionalTags: false,
  removeEmptyElements: false,
});
if (typeof html !== "string") throw new Error("html-minifier-terser did not return html");

const minResult = new CleanCSS({ minify: true }).minify(
  readFileSync(join(source, "style.css"), "utf8"),
);
const css = typeof minResult.styles === "string" ? minResult.styles : minResult.styles?.[0];
if (typeof css !== "string") throw new Error("clean-css did not return css");

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), html);
writeFileSync(join(out, "style.css"), css);
writeFileSync(join(out, "vt.js"), readFileSync(join(source, "vt.js"), "utf8"));

console.log("Built dist/index.html + dist/style.css + dist/vt.js from vtab/");
