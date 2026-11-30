// The Solana One-Liner Open — make.fun bounty u-hamsyh-the-solana-one-liner-open-d06f1b73
// Writes the entry (one line, <=200 chars) to /output/entry.txt.
// Node 22, stdlib only. No network, no secrets, no env reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Send money across the world on Solana and it lands before you put your phone down \u2014 for less than a penny.";

function validateEntry(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 200) {
    throw new Error(`entry must be 1-200 characters, got ${len}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("entry.txt verification failed: written content differs");
}
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
