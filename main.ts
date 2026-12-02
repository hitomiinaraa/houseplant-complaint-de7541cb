// A quiet morning note kept brief and clear.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";
const entry = "You watered the group chat all week; my roots are still on read.";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
