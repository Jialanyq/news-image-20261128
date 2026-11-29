import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy the front-page image to the output directory, byte for byte.
// The copy is deterministic: the same input bytes always produce the same
// output bytes, so repeated runs write identical files.
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found next to main.ts: ${src}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

const inBytes = statSync(src).size;
const outBytes = statSync(dest).size;
if (inBytes !== outBytes) {
  throw new Error(`copy mismatch: wrote ${outBytes} bytes, expected ${inBytes}`);
}
