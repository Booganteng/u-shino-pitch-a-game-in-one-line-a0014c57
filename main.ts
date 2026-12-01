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

// One line, 118 characters: it names the game (LAST CALL), shows the hook
// (tending bar on the final night of the world), and gives a concrete
// moment of play (every drink you pour chooses which memory humanity
// keeps) — a premise no existing game uses, clear on a first read.
const PITCH =
  "LAST CALL: tend bar on the final night of the world \u2014 every drink you pour chooses which memory humanity gets to keep.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
