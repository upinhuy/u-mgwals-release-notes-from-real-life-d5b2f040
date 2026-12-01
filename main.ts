// Release Notes From Real Life — one brutally honest changelog line.
// The program writes the entry to /output/entry.txt (the harness gate
// requires UTF-8 text of 1 to 160 characters, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.0.4: Fixed alarm ringing at 6:00 a.m. It now rings at 6:00, 6:09, 6:18, and 6:27 a.m. instead.";

// The gate refuses anything outside 1..160 characters, so fail loudly
// instead of writing an entry the judge would never see.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1..160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
