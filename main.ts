import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my smart fridge we're on a break — it said it needs space, then ate my leftovers out of spite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);

// One line in, one line out: the entry is the whole program.
