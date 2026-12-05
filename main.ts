import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Come to Indonesia: rendang still steaming at breakfast, bare feet in warm sand, and outriggers crossing a bay beneath a volcano shedding its night cloud.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
