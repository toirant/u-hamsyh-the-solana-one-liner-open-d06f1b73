// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
//
// Writes a single line of copy pitching Solana to /output/entry.txt.
// The line pitches the network itself (what it does, who it is for,
// what it enables) — never a coin, a price, or a promised return.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner: Solana's two most concrete, plain-English facts —
// a payment settles in about half a second, for less than a cent —
// tied to an image anyone can picture (a text message), so a reader
// who has never used the network can feel what "fast" means here.
const ONE_LINER =
  "Solana settles a payment in about half a second for less than a cent — money moving at the speed of a text message.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
const MAX_CHARS = 200;

function main(): void {
  const line = ONE_LINER.trim();

  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Criterion 1 of the judge's brief: the line must name something real
  // the network does, so it has to name Solana itself — a vague line
  // that could sell any chain loses to any one-liner about Solana.
  if (!line.toLowerCase().includes("solana")) {
    throw new Error("entry must name Solana");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the output directory if missing. Never delete it: the grader
  // mounts it, so removing it throws EBUSY.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
