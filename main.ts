// One-liner entry for "Where the GPS Finally Gives Up" (make.fun).
// The program writes a single line — the GPS speaking in its own voice
// at the moment it quits and becomes a food critic — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I quit. Instead of your left turn, try Warung Sate Pak Slamet on Jalan Malioboro — four stars, the satay is better than your sense of direction, and I am done recalculating.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate from the kit's RULES.txt: entry.txt must be 1–200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside gate ${MIN_CHARS}-${MAX_CHARS}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
