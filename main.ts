import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY =
  "Don't tap Buy: you meant $500, but 500 shares at $40 would turn Friday's $20,000 down payment into stock.";

function isValidGate(text) {
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  return sentences.length === 1;
}

if (!isValidGate(ENTRY)) {
  throw new Error("entry fails the gate: must be 1-280 chars, one line, one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_DIR + "/entry.txt", ENTRY, "utf8");

const written = readFileSync(OUT_DIR + "/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: " + OUT_DIR + "/entry.txt differs from the entry text");
}
