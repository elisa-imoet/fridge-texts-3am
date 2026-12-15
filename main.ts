// The Fridge Texts at 3AM: writes the one line the fridge sends its owner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "3am. You hid the good chocolate behind the spinach and acted surprised to find it. Babe, I watched you hide it. I have no hands.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
