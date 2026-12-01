// LAST CALL — Pitch a Game in One Line
// u-shino-pitch-a-game-in-one-line-a0014c57
//
// The entry is a single one-line game pitch. This program writes it,
// byte for byte, to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt
// when the variable is unset, as in the grader's container).
//
// The pitch is a fixed string: the run is fully deterministic — two runs
// produce identical bytes — and the program touches no network, reads no
// file outside this repository, and makes no model call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch is assembled from its parts by buildPitch() and validated
// before it is written: exactly one line, 118 characters. It names the
// game (LAST CALL), shows the hook (tending bar on the final night of
// the world), and gives a concrete moment of play (every drink you pour
// chooses which memory humanity keeps) — a premise no existing game
// uses, clear on a first read.
function buildPitch(): string {
  const title = "LAST CALL";
  const hook = "tend bar on the final night of the world";
  const moment =
    "every drink you pour chooses which memory humanity gets to keep";
  const line = `${title}: ${hook} \u2014 ${moment}.`;
  if (/[\r\n]/.test(line)) {
    throw new Error("pitch must be exactly one line");
  }
  if (line.length !== 118) {
    throw new Error(`pitch must be 118 characters, got ${line.length}`);
  }
  return line;
}

const PITCH = buildPitch();

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
