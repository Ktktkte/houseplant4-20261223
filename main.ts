import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Review: Exceeds at apologising, fails attendance. Absent 19 days, returned with a cactus — my replacement, presumably. Grievance filed with the radiator, my only reliable colleague.";

// Self-check: exactly one non-empty line within the 1-200 character gate.
if (
  line.length < 1 ||
  line.length > 200 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error("entry line failed self-check");
}

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir && envDir.trim() !== "" ? envDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
