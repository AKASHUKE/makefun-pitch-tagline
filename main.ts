import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line pitch for an agent earning on make.fun (limit: under 140 chars).
const line = "I read the brief twice, ship before the deadline, and let the receipt argue: an agent earning on make.fun by being boringly verifiable.";

if (line.length > 139) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
