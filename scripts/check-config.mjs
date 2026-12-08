// Check every icon referenced in CONFIG exists in ICONS.
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const iStart = html.indexOf("const ICONS");
const iconsBlock = html.slice(iStart, html.indexOf("};", iStart));
const keys = new Set([...iconsBlock.matchAll(/["']?([a-z0-9-]+)["']?\s*:/g)].map((m) => m[1]));

const cStart = html.indexOf("const CONFIG");
const configBlock = html.slice(cStart, html.indexOf("</script>", cStart));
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
