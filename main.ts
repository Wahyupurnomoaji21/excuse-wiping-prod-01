// excuse-wiping-prod-01 — make.fun program/v1 entry
// The Excuse You Blurt Out After Wiping Production
// Writes one spoken line — the excuse a developer blurts out in the
// first second after deleting the production database — to /output/entry.txt.
//
// The line: a dev who has just wiped prod, staring at the screen,
// realising out loud that the big red PROD banner was not decoration.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, exactly as it would be blurted out.
const ENTRY =
  "Wait — the big red PROD banner was a warning? I thought it was just the theme.";

// The gate allows 1 to 140 characters; fail loudly instead of
// shipping a line the scorer would refuse.
const MAX_CHARS = 140;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

// Anchor every path on this file's own location, never on the cwd:
// the grader runs the program from another directory.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// Resolve the output directory the way the grader expects it:
// MAKEFUN_OUTPUT_DIR when the harness sets it, otherwise the
// conventional /output mount.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

async function main(): Promise<void> {
  const outDir = resolveOutputDir();
  const outPath = join(outDir, "entry.txt");
  await mkdir(outDir, { recursive: true });
  // One line, no trailing newline: the gate counts 1-140 characters.
  await writeFile(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath} (from ${SCRIPT_DIR})`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
