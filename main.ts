// Pitch a Game in One Line (make.fun): one line of at most 140 characters
// to sell a publisher on a game idea.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A cozy farming sim where every crop is a dead villager's memory — harvest gently: the final boss is grief, and it waters itself.";

// Write the line verbatim so every run is byte-identical; grief, in
// this build, waters itself reliably on every run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
