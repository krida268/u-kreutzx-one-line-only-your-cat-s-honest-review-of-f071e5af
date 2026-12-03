// One Line Only: Your Cat's Honest Review of You — make.fun entry.
// Writes one cat review line (1-120 chars) to entry.txt in the output
// directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from six candidates (star-rating laptop-bed, bathroom-door
// singing, room-service timing, the sneezing guest's wet shoes, the
// door paradox, and this one). The winner turns the 3am zoomies back
// on the human: she set the 9pm feeding schedule, so the "betrayal"
// at 3am is her own doing. Cat verdict voice, concrete shared-house
// detail, punch in the last phrase, and well past the usual can
// opener and empty bowl material.
const ENTRY =
  "She feeds me at 9pm, then acts betrayed by my 3am cardio. " +
  "Her schedule, her problem.";

// Gate guard: the sealed scorer accepts 1-120 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry length ${chars} outside gate 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
