// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's week to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and validates it
// against the competition gate: UTF-8, 1-160 characters, not only
// whitespace. Exits non-zero on any failure.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Five standups this week, zero chairs: by Friday I realised I am the only one still standing, and HR has questions.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  const outPath = join(outputDir, "entry.txt");

  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 160) {
    console.error(
      `entry length ${chars.length} is outside the 1-160 character gate`,
    );
    process.exit(1);
  }
  if (ENTRY.trim().length === 0) {
    console.error("entry is only whitespace");
    process.exit(1);
  }
  // The gate expects one line of plain text: a newline or control
  // character in the entry would silently ship a broken artifact
  // (a multi-line entry.txt, or bytes the judge cannot read as text).
  if (/[\r\n]/.test(ENTRY)) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)) {
    console.error("entry contains control characters");
    process.exit(1);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  // Round-trip check: what landed on disk must be exactly the entry,
  // so a partial write or encoding slip fails loudly instead of
  // silently shipping a broken artifact to the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    console.error("round-trip check failed: entry.txt does not match entry");
    process.exit(1);
  }
  if ([...written].length !== chars.length) {
    console.error("round-trip check failed: character count changed on disk");
    process.exit(1);
  }
  console.log(`wrote ${chars.length} chars to ${outPath}`);
}

main();
