#!/usr/bin/env node
/**
 * One slug and one title per item across every stage of the launch content (content/launch/S0, S1, ...), and no
 * address a starter pack takes.
 *
 *   node scripts/content-launch-dupes.mjs [content/launch]
 *
 * Each stage is imported as its own bundle (docs/STAGING.md §2a), and the import refuses an item whose slug the site
 * already has from another bundle: so a problem slug, or a lesson slug, used in two stages fails the later stage's
 * copy. It refuses one a starter pack put on the site too (a problem or lesson that was not uploaded), so a launch
 * slug that is a pack's address fails on every site that took the pack in, as the staging demo site took the DSA
 * pack. The import also refuses a second item of the same type with the same title in one bundle; across stages
 * this check holds titles to the same rule, so a learner never meets two problems of one name. It reads the
 * item.json files (plain JSON, no dependencies) and checks:
 *
 * - problem slugs: every non-lesson item, and the problems a lesson brings with it (its quiz questions and hands-on
 *   tasks, at the addresses content-publish.ts childSlug gives them), since all of them are problems on the site;
 * - lesson slugs;
 * - both against every starter pack the API can install, those waiting for the owner's approval included: the
 *   addresses packAddresses() in packages/api/src/starter-packs.ts gives, read from the built
 *   packages/api/dist/starter-packs.js. Run "npm run build" first, and again after changing a pack;
 * - titles, per content type, ignoring case, in English and in each translation.
 *
 * Stage folders and the folders in them may be symbolic links (a scratch copy that links the stages it does not
 * change): they are followed. It prints every clash with the files involved (and the pack, for a pack's address) and
 * exits 1 when there is one, 2 when it cannot read the content or the build or finds no item at all (the wrong
 * folder is never a pass), and 0 when every slug and title is used once.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PACKS_BUILT = join(ROOT, "packages", "api", "dist", "starter-packs.js");
/** Where a pack's addresses come from, for the report. */
const PACKS_SOURCE = "packages/api/src/starter-packs.ts";

/** The slug a lesson's quiz question or hands-on task gets on the site (packages/api/src/content-publish.ts). */
export function childSlug(lesson, suffix) {
  const tail = `-${suffix}`;
  return `${lesson.slice(0, 80 - tail.length).replace(/-+$/, "")}${tail}`;
}

/** "parikshaa.content/dsa-problem@1" → "dsa-problem". */
const typeOf = (schema) => /^parikshaa\.content\/([a-z-]+)@\d+$/.exec(String(schema ?? ""))?.[1] ?? null;

/** A folder entry is a folder, or a symbolic link to one. */
function isFolder(dir, entry) {
  if (entry.isDirectory()) return true;
  if (!entry.isSymbolicLink()) return false;
  try {
    return statSync(join(dir, entry.name)).isDirectory();
  } catch {
    return false;
  }
}

/** Every item.json under a stage folder, in a stable order (test folders hold no items). */
function itemFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(dir, entry.name);
    if (isFolder(dir, entry)) {
      if (entry.name === "tests" || entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      out.push(...itemFiles(path));
    } else if (entry.name === "item.json") out.push(path);
  }
  return out;
}

/**
 * The clashes in a launch content folder.
 * @param {string} root the folder that holds the stage folders
 * @param {{ packs?: readonly { name: string, lessons: readonly string[], problems: readonly string[] }[] }} [options]
 *   the starter packs' addresses (packAddresses for each pack); a launch slug that is one of them is a clash
 * @returns {{ items: number, stages: string[], unreadable: string[], clashes: { kind: string, key: string, uses: { stage: string, file: string, what: string }[] }[] }}
 */
export function findDuplicates(root, options = {}) {
  const stages = readdirSync(root, { withFileTypes: true })
    .filter((e) => isFolder(root, e) && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  /** @type {Map<string, { kind: string, key: string, uses: { stage: string, file: string, what: string }[] }>} */
  const seen = new Map();
  const unreadable = [];
  let items = 0;
  const use = (kind, key, at) => {
    const id = `${kind}\u0000${key}`;
    if (!seen.has(id)) seen.set(id, { kind, key, uses: [] });
    seen.get(id).uses.push(at);
  };
  for (const stage of stages) {
    for (const path of itemFiles(join(root, stage))) {
      const file = relative(process.cwd(), path);
      let item;
      try {
        item = JSON.parse(readFileSync(path, "utf8"));
      } catch (error) {
        unreadable.push(`${file}: ${error.message}`);
        continue;
      }
      const type = typeOf(item?.schema);
      const slug = typeof item?.slug === "string" ? item.slug : "";
      if (type === null || slug === "") {
        unreadable.push(`${file}: no content type in "schema" or no "slug"`);
        continue;
      }
      items++;
      const at = (what) => ({ stage, file, what });
      if (type === "lesson") {
        use("lesson slug", slug, at(`lesson ${slug}`));
        (Array.isArray(item.quiz) ? item.quiz : []).forEach((_, i) => use("problem slug", childSlug(slug, `q${i + 1}`), at(`quiz question ${i + 1} of lesson ${slug}`)));
        for (const h of Array.isArray(item.hands_on) ? item.hands_on : []) {
          if (typeof h?.id === "string") use("problem slug", childSlug(slug, h.id), at(`hands-on ${h.id} of lesson ${slug}`));
        }
      } else use("problem slug", slug, at(`${type} ${slug}`));
      const titles = [["en", item.title]];
      for (const [language, t] of Object.entries(item.translations ?? {})) titles.push([language, t?.title]);
      for (const [language, title] of titles) {
        if (typeof title !== "string" || title.trim() === "") continue;
        use(`${type} title (${language})`, title.trim().toLowerCase(), at(`${type} ${slug}: "${title.trim()}"`));
      }
    }
  }
  // A pack's address is a clash only with a launch item: packs never clash with each other (import() gives a
  // problem whose address is taken the next free one).
  for (const pack of options.packs ?? []) {
    const add = (kind, slugs, what) => {
      for (const slug of slugs) seen.get(`${kind}\u0000${slug}`)?.uses.push({ stage: "starter pack", file: PACKS_SOURCE, what: `${what} ${slug} of the ${pack.name} pack` });
    };
    add("lesson slug", pack.lessons, "lesson");
    add("problem slug", pack.problems, "problem");
  }
  const clashes = [...seen.values()].filter((c) => c.uses.length > 1);
  return { items, stages, unreadable, clashes };
}

/** Every starter pack's addresses, from the API's build (packAddresses in packages/api/src/starter-packs.ts). */
async function starterPacks() {
  const built = await import(pathToFileURL(PACKS_BUILT).href);
  return [...built.PACKS, ...built.PENDING_PACKS].map((name) => ({ name, ...built.packAddresses(name) }));
}

async function main(argv) {
  const root = resolve(argv[0] ?? "content/launch");
  let packs;
  try {
    statSync(PACKS_BUILT);
    packs = await starterPacks();
  } catch (error) {
    console.error(`content-launch-dupes: cannot read the starter packs from ${relative(process.cwd(), PACKS_BUILT)} (run "npm run build" first): ${error.message}`);
    return 2;
  }
  let found;
  try {
    if (!statSync(root).isDirectory()) throw new Error("not a folder");
    found = findDuplicates(root, { packs });
  } catch (error) {
    console.error(`content-launch-dupes: cannot read ${root}: ${error.message}`);
    return 2;
  }
  for (const line of found.unreadable) console.error(`UNREADABLE ${line}`);
  for (const c of found.clashes) {
    console.log(`DUPLICATE ${c.kind} "${c.key}" is used ${c.uses.length} times:`);
    for (const u of c.uses) console.log(`  ${u.stage}  ${u.what}  (${u.file})`);
  }
  const addresses = packs.reduce((n, p) => n + p.lessons.length + p.problems.length, 0);
  const summary = `${found.items} items in ${found.stages.join(", ") || "no stages"}, and ${addresses} addresses of the starter packs ${packs.map((p) => p.name).join(", ")}: ${found.clashes.length} duplicate${found.clashes.length === 1 ? "" : "s"}`;
  if (found.unreadable.length > 0) {
    console.error(`${summary}, ${found.unreadable.length} unreadable`);
    return 2;
  }
  if (found.items === 0) {
    console.error(`${summary}: no item found, so nothing was checked. Give the folder that holds the stage folders (content/launch).`);
    return 2;
  }
  if (found.clashes.length > 0) {
    console.error(`${summary}. Give the later stage's item, or the one with a starter pack's address, its own slug (and folder) and title, and point its stage's references at it.`);
    return 1;
  }
  console.log(`${summary}. Every problem slug, lesson slug and title is used once, and none is a starter pack's.`);
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
