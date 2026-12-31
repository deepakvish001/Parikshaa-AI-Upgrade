#!/usr/bin/env node
// The built pages' source maps, taken out of what is published and laid out for Sentry (docs/OPERATIONS.md, "Sentry"):
// with them a fault of a page is shown at its line in our own source.
//
//   SOURCE_MAPS=on npm run build:clients && node scripts/source-maps.mjs      (.github/workflows/deploy-web.yml)
//
// Moves every map out of the two dist folders, so that none is served, and writes each beside a copy of its file under
// .source-maps/ at the address the page has it: assets/x.js, console/assets/x.js. Nothing is written into the pages' own
// files: Sentry finds a map by the commit (`--release`) and that address. Without maps there is nothing to do.

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Where each client is built, from the repository's root, and the address it is served under. */
const CLIENTS = [
  ["packages/web/dist", ""],
  ["packages/console/dist", "console"],
];

/** A map that names each source from the repository's root: "../../src/learn/X.tsx" is packages/web/src/learn/X.tsx. */
export function fromRoot(map, folder) {
  return { ...map, sources: map.sources.map((source) => (typeof source === "string" && !/^[a-z]+:|^\0/i.test(source) ? posix.normalize(posix.join(folder, source)).replace(/^(?:\.\.\/)+/, "") : source)) };
}

export function takeSourceMaps(root) {
  const out = join(root, ".source-maps");
  rmSync(out, { recursive: true, force: true });
  let taken = 0;
  for (const [dist, address] of CLIENTS) {
    const from = join(root, dist);
    if (!existsSync(from)) continue;
    for (const file of readdirSync(from, { recursive: true }).filter((name) => name.endsWith(".map"))) {
      const at = join(from, file);
      const code = at.slice(0, -".map".length);
      if (code.endsWith(".js") && existsSync(code)) {
        const to = join(out, address, file);
        mkdirSync(dirname(to), { recursive: true });
        const folder = relative(root, dirname(at)).split("\\").join("/");
        writeFileSync(to, JSON.stringify(fromRoot(JSON.parse(readFileSync(at, "utf8")), folder)));
        // The copy says where its map is; the page's own file does not.
        copyFileSync(code, to.slice(0, -".map".length));
        writeFileSync(to.slice(0, -".map".length), `\n//# sourceMappingURL=${posix.basename(file.split("\\").join("/"))}\n`, { flag: "a" });
        taken += 1;
      }
      rmSync(at);
    }
  }
  return taken;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const taken = takeSourceMaps(fileURLToPath(new URL("..", import.meta.url)));
  console.log(taken === 0 ? "No source maps (SOURCE_MAPS=on builds them)." : `${taken} source maps in .source-maps, and none left in what is published.`);
}
