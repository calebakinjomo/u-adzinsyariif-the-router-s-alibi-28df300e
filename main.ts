// The Router's Alibi — make.fun bounty entry.
// Writes one funny line, spoken by a WiFi router explaining why it dropped
// the connection at the worst possible moment, to /output/entry.txt.
// Deterministic, no network, no dependencies. Run with: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I cut your final boss fight because you never once thanked me, and the neighbour's router has been flirting with me all week.";

// Defensive guard: the gate requires 1-140 characters of UTF-8 text,
// not only whitespace, with no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(ENTRY, "utf8") > 140) {
  throw new Error(
    `entry must be at most 140 bytes, got ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file on disk must be byte-for-byte the
// line we intended to write; fail loudly on any mismatch.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(
    `read-back mismatch: wrote ${ENTRY.length} chars, file holds ${written.length} chars`,
  );
}
console.log(ENTRY);
