// Entrypoint for this make.fun entry (Node 22, standard library only).
//
// Run it with MAKEFUN_OUTPUT_DIR set to a directory: it copies app/ and
// screenshots/ into that directory and writes dossier.json describing the entry.
// Run it twice and the output is byte-for-byte identical — the build is fully
// deterministic: no timestamps, no random values, no network.
//
// Usage (from this repository root):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, cpSync, rmSync, existsSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = resolve(import.meta.dirname);
const out = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(root, "out");

if (existsSync(out)) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(root, "app"), join(out, "app"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
