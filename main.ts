// The Funniest Gym Excuse — make.fun entry (program/v1, Node 22).
// Writes one line, the funniest excuse for skipping the gym today,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt), and checks
// the competition gate: UTF-8 text, 1-200 characters, one line only,
// not whitespace-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My gym bag filed a restraining order after eleven days as a laundry basket, so I'm respecting its boundaries today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Round-trip check: what was written must be byte-identical to the line.
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line byte-for-byte");
}
console.log(`wrote entry.txt (${chars} chars, 1 line)`);
