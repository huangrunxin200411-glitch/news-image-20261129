// news-image-20261129 entry: copy the front-page image to the output dir.
// The image (entry.png, beside this file) sums up Sunday 29 November 2026's
// world news: Spain swings right as Sanchez concedes defeat, Pakistan sends
// troops to defend Saudi Arabia, the US sinks a mine-laying drone boat in
// Hormuz, Duterte goes on trial at the ICC, and Israel approves a Gaza force pilot.
// The grader reads /output/entry.png, nothing else.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
if (!existsSync(src)) {
  throw new Error(`entry.png not found beside main.ts: ${src.pathname}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.png");
copyFileSync(src, dest);
const bytes = statSync(dest).size;
if (bytes !== statSync(src).size) {
  throw new Error(`copied entry.png is ${bytes} bytes, expected ${statSync(src).size}`);
}
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(dest).subarray(0, 8);
if (!head.equals(PNG_MAGIC)) {
  throw new Error(`copied entry.png is not a PNG: bad magic bytes`);
}
console.log(`wrote ${dest} (${bytes} bytes)`);
