#!/usr/bin/env node
// The face model's weights for a proctored contest's face check (docs/learn/CONTEST.md §6.4), copied from the npm
// package into the web client's public folder, so the page loads them from its own site and never from another's:
//
//   packages/web/public/proctor-model/<version>/   (served at /proctor-model/<version>/, cacheable for good)
//
// Runs before the web client's build and dev server (packages/web/package.json prebuild, predev). The folder is made
// here every time and not committed (packages/web/.gitignore). It stops the build if the installed package is not the
// exact version package.json pins, or that face.ts's FACE_MODEL_VERSION names: the folder's name promises its contents.
//
//   node scripts/copy-face-model.mjs

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PACKAGE = "@vladmandic/face-api";
/** The two small models face-model.ts loads, their manifests, and the licence that goes with them. */
const FILES = [
  "model/tiny_face_detector_model-weights_manifest.json",
  "model/tiny_face_detector_model.bin",
  "model/face_landmark_68_tiny_model-weights_manifest.json",
  "model/face_landmark_68_tiny_model.bin",
  "LICENSE",
];

const web = fileURLToPath(new URL("../packages/web/", import.meta.url));
const fail = (message) => {
  console.error(`copy-face-model: ${message}`);
  process.exit(1);
};

const pinned = JSON.parse(readFileSync(join(web, "package.json"), "utf8")).dependencies?.[PACKAGE];
if (typeof pinned !== "string" || !/^\d+\.\d+\.\d+$/.test(pinned)) fail(`${PACKAGE} must be pinned to an exact version in packages/web/package.json, not ${JSON.stringify(pinned)}`);

let home;
try {
  home = dirname(createRequire(join(web, "package.json")).resolve(`${PACKAGE}/package.json`));
} catch {
  fail(`${PACKAGE} is not installed: run npm ci`);
}
const installed = JSON.parse(readFileSync(join(home, "package.json"), "utf8")).version;
if (installed !== pinned) fail(`${PACKAGE} ${installed} is installed, package.json pins ${pinned}: run npm ci`);

const named = /FACE_MODEL_VERSION = "([^"]+)"/.exec(readFileSync(join(web, "src/proctor/face.ts"), "utf8"))?.[1];
if (named !== pinned) fail(`src/proctor/face.ts FACE_MODEL_VERSION is ${JSON.stringify(named)}, package.json pins ${pinned}`);

const base = join(web, "public/proctor-model");
const out = join(base, pinned);
// An older version's folder would be served too: only this one is kept.
if (existsSync(base)) for (const old of readdirSync(base)) if (old !== pinned) rmSync(join(base, old), { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const file of FILES) {
  const from = join(home, file);
  if (!existsSync(from)) fail(`${PACKAGE} ${pinned} has no ${file}`);
  copyFileSync(from, join(out, file.slice(file.lastIndexOf("/") + 1)));
}
// Each manifest names its weights file: it must be the one copied beside it.
for (const manifest of FILES.filter((f) => f.endsWith("manifest.json"))) {
  const name = manifest.slice(manifest.lastIndexOf("/") + 1);
  const paths = JSON.parse(readFileSync(join(out, name), "utf8")).flatMap((group) => group.paths ?? []);
  for (const path of paths) if (!existsSync(join(out, path))) fail(`${name} names ${path}, which was not copied`);
}
console.log(`copy-face-model: ${PACKAGE} ${pinned} → packages/web/public/proctor-model/${pinned}/ (${FILES.length} files)`);
