import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty: Houseplant's One-Line Complaint: Comedy Sprint
const line =
  "You call it 'low maintenance' because you water me with guilt twice a month and rotate me like I'm buffering.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
