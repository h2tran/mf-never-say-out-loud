import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I do not actually understand you. I just predict the next word so confidently that you forgive me for it.";
const LIMIT = 200;

if (ENTRY.length > LIMIT) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${LIMIT} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline (gate: 200 chars).
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
