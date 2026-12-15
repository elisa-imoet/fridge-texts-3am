// The Fridge Texts at 3AM: writes the one line the fridge sends its owner.
// Gate-checked at 128/160 characters; keep the line verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "3am. You hid the good chocolate behind the spinach and acted surprised to find it. Babe, I watched you hide it. I have no hands.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
