// One-line slogan for make.fun — "Build. Compete. Get paid. make.fun."
// Writes the slogan to /output/entry.txt (gate: 1-140 chars, single line, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Build. Compete. Get paid. make.fun.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} chars to ${join(outDir, "entry.txt")}`);
