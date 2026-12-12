// One Line: The Moon's Review of Earth — make.fun hand-in program
// (Node 22, standard library only).
//
// This program writes the entry — one line of at most 140 characters,
// in the voice of the Moon reviewing Earth after four billion years —
// to /output/entry.txt, exactly as the kit requires: "a program in a
// new repository (main.py or main.ts) writes one text to
// /output/entry.txt". The sealed gate then checks the file is UTF-8
// text of 1 to 140 characters, not only white space.
//
// The line itself is the entry: the Moon's concrete observations — the
// tides it has pulled for four billion years, and the one species that
// finally learned to look back at it — capped by a quietly devastating
// punchline: that species now stares at glowing rectangles instead.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Deterministic: no network, no randomness, no clock — running it twice
// writes the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The review. 128 characters, one line, ASCII only, no trailing
// newline in the file: entry.txt holds exactly these bytes.
const LINE =
  "Four billion years I pulled your tides; the one species that " +
  "finally looked back at me now stares at glowing rectangles instead.";

// The gate counts characters; count code points, and refuse to write
// anything that would fail it (empty, whitespace-only, or over 140).
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  console.error(`main.ts: line is ${chars} characters, outside the 1-140 gate`);
  process.exitCode = 1;
} else if (LINE.includes('\n') || LINE.includes('\r')) {
  console.error('main.ts: line must be a single line');
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
  // Read it back and re-check: the file on disk must itself pass the
  // gate, byte for byte, so a bad write can never slip through silently.
  const written = readFileSync(join(out, 'entry.txt'), 'utf8');
  if (written !== LINE) {
    console.error('main.ts: entry.txt on disk differs from the line');
    process.exitCode = 1;
  } else {
    console.error(`main.ts: entry.txt written (${chars} characters, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);
  }
}
