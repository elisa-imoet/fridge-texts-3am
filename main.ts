// The Fridge Texts at 3AM: writes the one line the fridge sends its owner.
// Gate-checked at 118/160 characters; keep the line verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "3am. Eating your wife's dumplings barefoot in my light. I saw nothing. Then the ice maker dropped a cube like a gavel.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
