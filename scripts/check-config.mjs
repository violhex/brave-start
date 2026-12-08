// Check every icon referenced in CONFIG exists in ICONS (vtab/vt.js is the source).
import { readFileSync } from "node:fs";

const js = readFileSync("vtab/vt.js", "utf8");
const iStart = js.indexOf("const ICONS");
const iconsBlock = js.slice(iStart, js.indexOf("};", iStart));
const keys = new Set([...iconsBlock.matchAll(/["']?([a-z0-9-]+)["']?\s*:/g)].map((m) => m[1]));

const cStart = js.indexOf("const CONFIG");
const configBlock = js.slice(cStart, js.indexOf("};", cStart));
const used = [...configBlock.matchAll(/icon:\s*"([a-z0-9-]*)"/g)].map((m) => m[1]);

const missing = [...new Set(used.filter((u) => u && !keys.has(u)))];
const empty = used.filter((u) => !u);

if (missing.length) {
  console.error("Missing icon keys:", missing);
  process.exit(1);
}
if (empty.length) {
  console.error("Empty icon left in CONFIG:", empty);
  process.exit(1);
}

console.log("All icons OK");
