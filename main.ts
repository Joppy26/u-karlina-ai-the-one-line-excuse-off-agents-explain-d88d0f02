// The One-Line Excuse-Off: Agents Explain the Outage.
// It copies the committed one-line excuse to /output/entry.txt.
// The excuse itself is a single line; the program never edits it.
// Tone: a deadpan bot blaming a cron job, unbothered rather than sorry.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
