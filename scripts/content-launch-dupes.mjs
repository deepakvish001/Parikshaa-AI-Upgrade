#!/usr/bin/env node
/**
 * One slug and one title per item across every stage of the launch content (content/launch/S0, S1, ...).
 *
 *   node scripts/content-launch-dupes.mjs [content/launch]
 *
 * Each stage is imported as its own bundle (docs/STAGING.md §2a), and the import refuses an item whose slug the site
 * already has from another bundle: so a problem slug, or a lesson slug, used in two stages fails the later stage's
 * copy. The import also refuses a second item of the same type with the same title in one bundle; across stages
 * this check holds titles to the same rule, so a learner never meets two problems of one name. It reads only the
 * item.json files (plain JSON, no dependencies) and checks:
 *
 * - problem slugs: every non-lesson item, and the problems a lesson brings with it (its quiz questions and hands-on
 *   tasks, at the addresses content-publish.ts childSlug gives them), since all of them are problems on the site;
 * - lesson slugs;
 * - titles, per content type, ignoring case, in English and in each translation.
 *
 * It prints every clash with the files involved and exits 1 when there is one, 2 when it cannot read the content,
 * and 0 when every slug and title is used once.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The slug a lesson's quiz question or hands-on task gets on the site (packages/api/src/content-publish.ts). */
export function childSlug(lesson, suffix) {
  const tail = `-${suffix}`;
  return `${lesson.slice(0, 80 - tail.length).replace(/-+$/, "")}${tail}`;
}

/** "parikshaa.content/dsa-problem@1" → "dsa-problem". */
const typeOf = (schema) => /^parikshaa\.content\/([a-z-]+)@\d+$/.exec(String(schema ?? ""))?.[1] ?? null;

/** Every item.json under a stage folder, in a stable order (test folders hold no items). */
function itemFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "tests" || entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      out.push(...itemFiles(path));
    } else if (entry.name === "item.json") out.push(path);
  }
  return out;
}

/**
 * The clashes in a launch content folder.
 * @param {string} root the folder that holds the stage folders
 * @returns {{ items: number, stages: string[], unreadable: string[], clashes: { kind: string, key: string, uses: { stage: string, file: string, what: string }[] }[] }}
 */
export function findDuplicates(root) {
  const stages = readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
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
  const clashes = [...seen.values()].filter((c) => c.uses.length > 1);
  return { items, stages, unreadable, clashes };
}

function main(argv) {
  const root = resolve(argv[0] ?? "content/launch");
  let found;
  try {
    if (!statSync(root).isDirectory()) throw new Error("not a folder");
    found = findDuplicates(root);
  } catch (error) {
    console.error(`content-launch-dupes: cannot read ${root}: ${error.message}`);
    return 2;
  }
  for (const line of found.unreadable) console.error(`UNREADABLE ${line}`);
  for (const c of found.clashes) {
    console.log(`DUPLICATE ${c.kind} "${c.key}" is used ${c.uses.length} times:`);
    for (const u of c.uses) console.log(`  ${u.stage}  ${u.what}  (${u.file})`);
  }
  const summary = `${found.items} items in ${found.stages.join(", ") || "no stages"}: ${found.clashes.length} duplicate${found.clashes.length === 1 ? "" : "s"}`;
  if (found.unreadable.length > 0) {
    console.error(`${summary}, ${found.unreadable.length} unreadable`);
    return 2;
  }
  if (found.clashes.length > 0) {
    console.error(`${summary}. Give the later stage's item its own slug (and folder) and title, and point its stage's references at it.`);
    return 1;
  }
  console.log(`${summary}. Every problem slug, lesson slug and title is used once.`);
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
