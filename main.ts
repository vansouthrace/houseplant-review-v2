import { mkdirSync, writeFileSync } from "node:fs";

// The one-line performance review my houseplant wrote about me.
const entry =
  "I rated you 'meets expectations' — because I expected nothing, and you still underdelivered.";

// The sealed scorer only accepts 1–199 characters, so refuse to write an
// entry that would fail the gate instead of shipping it silently.
if (entry.length < 1 || entry.length > 199 || entry.trim().length === 0) {
  throw new Error(`Entry is ${entry.length} characters; the gate needs 1–199.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
