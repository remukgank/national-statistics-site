// AngkaNusa entrypoint.
//
// Copies the finished site (app/ and screenshots/) from this repository
// into the output directory and writes dossier.json there, using the
// kit's buildDossier from vendor/makefun-frontend.ts. The grader runs
// this file with Node 22, a read-only repository and a writable /output;
// outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

if (outDir === "/" || outDir === repoRoot) {
  throw new Error(`refusing to use ${outDir} as the output directory`);
}

const appSource = join(repoRoot, "app");
const shotsSource = join(repoRoot, "screenshots");
const appTarget = join(outDir, "app");
const shotsTarget = join(outDir, "screenshots");

if (!existsSync(appSource)) {
  throw new Error(`app/ is missing from the repository at ${appSource}`);
}
if (!existsSync(shotsSource)) {
  throw new Error(`screenshots/ is missing from the repository at ${shotsSource}`);
}

mkdirSync(outDir, { recursive: true });
for (const target of [appTarget, shotsTarget, join(outDir, "dossier.json")]) {
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
cpSync(appSource, appTarget, { recursive: true });
cpSync(shotsSource, shotsTarget, { recursive: true });

// buildDossier reads the entry directory (app/ + screenshots/) and
// returns the dossier as canonical JSON bytes; only text_max_bytes
// shapes those bytes, the other caps only refuse bad input.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`AngkaNusa: wrote ${outDir} (app/, screenshots/, dossier.json)`);
