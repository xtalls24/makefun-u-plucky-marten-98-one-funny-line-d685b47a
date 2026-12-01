import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My therapist says I should open up more. So I opened a frozen yogurt shop instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
