import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line the GPS says out loud at the moment it gives up on you:
// flat, faintly passive-aggressive, and it blames the driver, not itself.
const LINE =
  "Nine missed turns. I quit. From now on, I'm just a very expensive clock that knows exactly where you are.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Never remove the output directory itself: the grader mounts /output
// as a volume, so removing it throws EBUSY. Clear only its children.
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

// Self-check the gate before writing: the entry must be 1-200 UTF-8
// characters and not only whitespace, or the sealed scorer rejects it.
// Fail loudly here instead of silently shipping an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${[...LINE].length} characters`,
  );
}

writeFileSync(join(out, "entry.txt"), LINE, "utf8");
