// The Solana One-Liner Open — make.fun bounty u-hamsyh-the-solana-one-liner-open-d06f1b73
// Writes the entry (one line, <=200 chars) to /output/entry.txt.
// Node 22, stdlib only. No network, no secrets, no env reads.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Send money across the world on Solana and it lands before you put your phone down \u2014 for less than a penny.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${[...ENTRY].length}`);
}
if (!ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
