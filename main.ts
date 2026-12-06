// What You'd Do With Your Last $100 — make.fun entry
// Node 22, stdlib only, deterministic. No network, no randomness,
// no file reads outside the repo. Writes the exact entry text
// (one line) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$60 on the bus ticket home, $25 filling Mom's fridge, $15 on one proper dinner we cook together — because my last $100 should buy her a week of not worrying about me, not one more thing for myself.";

// Validate before writing: exactly one line, 1–280 characters,
// not only whitespace.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty or only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1–280 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
