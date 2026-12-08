import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence for a coding agent's system prompt: it forces the agent to
// check a library call against the installed package instead of trusting
// its memory of the API.
const SENTENCE =
  "If a function name comes from memory instead of this codebase, open the installed package and read its real signature before you call it.";

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(
    `Sentence must be 1-200 characters, got ${SENTENCE.length}.`,
  );
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("Sentence must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
