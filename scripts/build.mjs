// Build: minify index.html (inline JS) and style.css, emit to dist/.
import { minify } from "html-minifier-terser";
import CleanCSS from "clean-css";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const indexHtml = readFileSync(join(root, "index.html"), "utf8");
const styleCss = readFileSync(join(root, "style.css"), "utf8");

const result = await minify(indexHtml, {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  minifyJS: true,
  minifyCSS: false,
  removeAttributeQuotes: false,
  removeOptionalTags: false,
  removeEmptyElements: false,
});
const html = typeof result === "string" ? result : result?.html;
if (typeof html !== "string") throw new Error("html-minifier-terser did not return html");

const minResult = new CleanCSS({ minify: true }).minify(styleCss);
const minCss = typeof minResult.styles === "string" ? minResult.styles : minResult.styles?.[0];
if (typeof minCss !== "string") throw new Error("clean-css did not return css");

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "index.html"), html);
writeFileSync(join(root, "dist", "style.css"), minCss);

console.log("Built dist/index.html + dist/style.css");
