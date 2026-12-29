#!/usr/bin/env node
// Python for the browser, for Labs' notebooks (docs/learn/DATA-LABS.md §2): Pyodide and the packages it brings, into the
// web client's public folder, so a learner's page loads them from its own site and never from another's:
//
//   packages/web/public/python/<version>/   (served at /python/<version>/, cacheable for good)
//
// Runs before the web client's build and dev server (packages/web/package.json prebuild, predev). What to fetch, from where
// and each file's SHA-256 are packages/web/src/learn/notebook/python-kit.json, which the page reads too; a file that is
// there already with the right hash is kept, and one with a wrong hash always stops the build. The folder is not committed.
//
// With no network to the kit's host, a build on CI or in an image (CI, or PYTHON_KIT=required) stops: it would ship a
// notebook that cannot start. On a developer's machine it warns and goes on, and only the notebook is missing.
//
//   node scripts/fetch-python-kit.mjs

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import kit from "../packages/web/src/learn/notebook/python-kit.json" with { type: "json" };

const web = fileURLToPath(new URL("../packages/web/", import.meta.url));
const required = process.env["PYTHON_KIT"] === "required" || !["", undefined, "false", "0"].includes(process.env["CI"]);
const TRIES = 3;

const base = join(web, "public/python");
const out = join(base, kit.version);
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

class WrongFile extends Error {}
/** A file as it is on the disk, or null when it is not there. */
const read = (path) => {
  try {
    return readFileSync(path);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
};

async function get(file) {
  const path = join(out, file.name);
  const there = read(path);
  if (there !== null && sha256(there) === file.sha256) return false;
  let why;
  for (let n = 0; n < TRIES; n++) {
    if (n > 0) await new Promise((r) => setTimeout(r, 2000 * n));
    try {
      const response = await fetch(new URL(file.name, kit.from), { signal: AbortSignal.timeout(120_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (sha256(bytes) !== file.sha256) throw new WrongFile(`${file.name} from ${kit.from} is not the file python-kit.json names (its SHA-256 differs)`);
      // Whole or not at all: a build stopped half way leaves no half file under its name.
      writeFileSync(`${path}.part`, bytes);
      renameSync(`${path}.part`, path);
      return true;
    } catch (error) {
      if (error instanceof WrongFile) throw error;
      why = error;
    }
  }
  throw new Error(`${file.name}: ${why?.cause?.message ?? why?.message}`);
}

// Another version's folder, or a file the kit no longer has, would be served too.
mkdirSync(out, { recursive: true });
for (const old of readdirSync(base)) if (old !== kit.version) rmSync(join(base, old), { recursive: true, force: true });
for (const old of readdirSync(out)) if (old !== "NOTICE.txt" && !kit.files.some((f) => f.name === old)) rmSync(join(out, old), { recursive: true, force: true });
writeFileSync(join(out, "NOTICE.txt"), `Pyodide ${kit.version}, unchanged, under the Mozilla Public License 2.0. Source: https://github.com/pyodide/pyodide/tree/${kit.version}\nEach .whl file carries its own licence in its .dist-info folder.\n`);

try {
  const fetched = await Promise.all(kit.files.map(get));
  const mb = kit.files.reduce((n, f) => n + f.bytes, 0) / 1e6;
  console.log(`fetch-python-kit: Pyodide ${kit.version} → packages/web/public/python/${kit.version}/ (${kit.files.length} files, ${mb.toFixed(1)} MB, ${fetched.filter(Boolean).length} fetched)`);
} catch (error) {
  if (error instanceof WrongFile || required) {
    console.error(`fetch-python-kit: ${error.message}`);
    process.exit(1);
  }
  console.warn(`fetch-python-kit: ${error.message}\nfetch-python-kit: this build has no Python for the browser: a notebook in Labs will not start. Everything else works.`);
}
