import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The course as the repository has it (content/launch/S0, S1, …), which is what
 * staging should serve: the suite's answer key. Each item's stage comes from
 * here, and so do the hands-on exercises, the reference and wrong solutions T3
 * judges, and the hidden tests T4 makes sure never leave the server.
 *
 * Also the seeded picks: T2 renders, and T3 judges, a sample chosen by
 * STAGING_SEED, so a run can be repeated exactly and the next day's run looks
 * at other pages.
 */

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../..");
/** The course's stages: every S folder of content/launch, so a new stage is checked the day it is written. */
export const STAGES: readonly string[] = readdirSync(join(ROOT, "content/launch"))
  .filter((name) => /^S\d+$/.test(name))
  .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
export type Stage = string;

export interface RepoSolution {
  readonly role: string;
  readonly lang: string;
  readonly file: string;
  /** What a wrong solution should get: WA, TLE, RE, MLE or FAIL. */
  readonly expect: string | null;
}

export interface RepoProblem {
  readonly stage: Stage;
  readonly chapter: string;
  readonly slug: string;
  readonly level: string;
  readonly checker: string;
  readonly languages: readonly string[];
  readonly dir: string;
  readonly solutions: readonly RepoSolution[];
  /** Words in the English and Hinglish editorials, counted as the content gate counts them (fenced code left out). */
  readonly editorialWords: { readonly en: number; readonly hg: number };
  readonly editorialForm: string;
  /** The item's own `editorial_length.target_words` (0 when it has none). */
  readonly editorialTarget: number;
  /** Its dry-run documents (`visuals[]`): the editorial's player, served only with the editorial. */
  readonly visuals: number;
  /** Its tests as `test_plan` makes them: each literal test, and one for each generator call (`args[]`). */
  readonly tests: number;
}

export interface RepoLesson {
  readonly stage: Stage;
  readonly chapter: string;
  readonly slug: string;
  readonly quiz: number;
  /** Section kinds, in order (why, concept, misconception, interview, summary, …). */
  readonly kinds: readonly string[];
  /** Its sections' visuals by kind: `dry-run` (a player on the page) and `table`. */
  readonly visuals: { readonly dryRun: number; readonly table: number };
}

export interface RepoHandsOn {
  readonly stage: Stage;
  /** The live problem's slug: `<lesson>-<id>`. */
  readonly slug: string;
  readonly lesson: string;
  readonly lang: string;
  readonly solution: string;
}

export interface Repo {
  readonly lessons: readonly RepoLesson[];
  /** The course's problems, the reserved ones left out. */
  readonly problems: readonly RepoProblem[];
  /** The problems kept for stage tests and contests: they open only inside one. */
  readonly reserved: readonly { readonly stage: Stage; readonly slug: string }[];
  readonly handsOn: readonly RepoHandsOn[];
  /** Every title the course shows, in English and Hinglish: items, hands-on tasks, the course and its modules. Content, not the UI's own words. */
  readonly titles: readonly string[];
}

const json = (path: string): Record<string, unknown> => JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
/** The content gate's count (packages/api/src/content-rules.ts, countWords): fenced code out, a word has a letter or digit. */
export const countWords = (md: string): number =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
const words = (path: string): number => (existsSync(path) ? countWords(readFileSync(path, "utf8")) : 0);
const isDir = (path: string): boolean => existsSync(path) && statSync(path).isDirectory();
const list = (value: unknown): readonly Record<string, unknown>[] => (Array.isArray(value) ? (value as Record<string, unknown>[]) : []);
const str = (value: unknown): string => (typeof value === "string" ? value : "");
const record = (value: unknown): Record<string, unknown> => (value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {});
const array = (value: unknown): readonly unknown[] => (Array.isArray(value) ? value : []);
const hinglish = (item: Record<string, unknown>): Record<string, unknown> => record(record(item["translations"])["hi-Latn"]);

/**
 * A `long` DSA editorial's word target by level (owner decision 11, 3 Dec 2026; the content gate's
 * LONG_EDITORIAL_WORDS, lane 1G), and the share of it under which the gate refuses one: 85%.
 */
export const LONG_EDITORIAL_WORDS: Readonly<Record<string, number>> = { L0: 3000, L1: 5500, L2: 9500, L3: 11000, L4: 11000 };
export const EDITORIAL_FLOOR_SHARE = 0.85;

/** The fewest words a `long` editorial may have in each language: 85% of its level's target or of its own, whichever is higher. */
export function longEditorialFloor(problem: Pick<RepoProblem, "level" | "editorialTarget">): number {
  return Math.ceil(EDITORIAL_FLOOR_SHARE * Math.max(LONG_EDITORIAL_WORDS[problem.level] ?? 0, problem.editorialTarget));
}

let cached: Repo | null = null;

/** content/launch, read once per worker. A problem kept for a stage test or a contest goes to `reserved`, not to `problems`. */
export function readRepo(root = ROOT): Repo {
  if (cached !== null && root === ROOT) return cached;
  const lessons: RepoLesson[] = [];
  const problems: RepoProblem[] = [];
  const handsOn: RepoHandsOn[] = [];
  const reserved: { stage: Stage; slug: string }[] = [];
  const titles = new Set<string>();
  const title = (...values: unknown[]) => {
    for (const v of values) if (typeof v === "string" && v.trim() !== "") titles.add(v.trim());
  };
  for (const stage of STAGES) {
    const base = join(root, "content/launch", stage);
    if (!isDir(base)) continue;
    const manifest = join(base, "manifest.json");
    if (existsSync(manifest)) {
      for (const track of list(record(json(manifest)["manifest"])["tracks"])) {
        const hg = hinglish(track);
        title(track["title"], hg["title"]);
        for (const m of [...array(track["modules"]), ...array(hg["modules"])]) title(typeof m === "string" ? m : record(m)["title"]);
      }
    }
    for (const chapter of readdirSync(base).sort()) {
      const dir = join(base, chapter);
      if (!isDir(dir)) continue;
      const lessonFile = join(dir, "lesson/item.json");
      if (existsSync(lessonFile)) {
        const item = json(lessonFile);
        const slug = str(item["slug"]);
        const sections = list(item["sections"]);
        const visualOf = (kind: string) => sections.filter((s) => str(record(s["visual"])["kind"]) === kind).length;
        lessons.push({ stage, chapter, slug, quiz: list(item["quiz"]).length, kinds: sections.map((s) => str(s["kind"])), visuals: { dryRun: visualOf("dry-run"), table: visualOf("table") } });
        title(item["title"], hinglish(item)["title"]);
        for (const h of [...list(item["hands_on"]), ...list(hinglish(item)["hands_on"])]) title(h["title"]);
        for (const h of list(item["hands_on"])) {
          handsOn.push({ stage, slug: `${slug}-${str(h["id"])}`, lesson: slug, lang: str(h["lang"]), solution: str(h["solution"]) });
        }
      }
      const problemsDir = join(dir, "problems");
      if (!isDir(problemsDir)) continue;
      for (const name of readdirSync(problemsDir).sort()) {
        const pdir = join(problemsDir, name);
        const file = join(pdir, "item.json");
        if (!existsSync(file)) continue;
        const item = json(file);
        if (item["reserved"] === true) {
          reserved.push({ stage, slug: str(item["slug"]) });
          continue;
        }
        const checker = item["checker"] as Record<string, unknown> | undefined;
        const length = item["editorial_length"] as Record<string, unknown> | undefined;
        problems.push({
          stage,
          chapter,
          slug: str(item["slug"]),
          level: str(item["level"]),
          checker: str(checker?.["kind"]) || "exact",
          languages: (item["languages"] as string[] | undefined) ?? [],
          dir: pdir,
          solutions: list(item["solutions"]).map((s) => ({
            role: str(s["role"]),
            lang: str(s["lang"]),
            file: join(pdir, str((s["src"] as Record<string, unknown> | undefined)?.["$file"])),
            expect: typeof s["expect"] === "string" ? s["expect"] : null,
          })),
          editorialWords: { en: words(join(pdir, "editorial.md")), hg: words(join(pdir, "editorial.hg.md")) },
          editorialForm: str(length?.["form"]) || "standard",
          editorialTarget: typeof length?.["target_words"] === "number" ? length["target_words"] : 0,
          // Not its scene: that comes with the statement, and no marker names it.
          visuals: list(item["visuals"]).filter((v) => v["kind"] !== "scene").length,
          tests: list(item["test_plan"]).reduce((n, group) => n + array(group["tests"]).length + array(group["args"]).length, 0),
        });
        title(item["title"], hinglish(item)["title"]);
      }
    }
  }
  const repo = { lessons, problems, reserved, handsOn, titles: [...titles] };
  if (root === ROOT) cached = repo;
  return repo;
}

/**
 * A problem's written test inputs (the generated groups are made on the
 * server, so only written ones are here): the hidden ones, which may never
 * reach a learner, and the open ones (the samples), which every learner reads.
 * A hidden input that is also an open one is not a secret: it is counted in
 * `alsoOpen` (a note on the content), not in `hidden`.
 */
export function testInputs(problem: RepoProblem): { hidden: string[]; open: string[]; alsoOpen: string[] } {
  const item = json(join(problem.dir, "item.json"));
  const hidden: string[] = [];
  const open: string[] = [];
  for (const group of list(item["test_plan"])) {
    for (const t of list(group["tests"])) {
      // A test kept in a file of its own ({ $file }) is large; the written ones are enough to look for.
      if (typeof t["input"] === "string") (group["hidden"] === true ? hidden : open).push(t["input"]);
    }
  }
  const visible = new Set(open);
  return { hidden: hidden.filter((input) => !visible.has(input)), open, alsoOpen: hidden.filter((input) => visible.has(input)) };
}

/** The hidden tests' inputs of a problem that are not also among its samples: none of them may ever reach a learner. */
export function hiddenInputs(problem: RepoProblem): string[] {
  return testInputs(problem).hidden;
}

/** Chapters the curriculum plans whose lesson is not written yet ("coming soon", with an outline): their lessons must not open. */
export function laterChapters(root = ROOT): { readonly stage: string; readonly slug: string }[] {
  const course = json(join(root, "docs/content/curriculum/dsa-cp.json"));
  const out: { stage: string; slug: string }[] = [];
  for (const level of list(course["levels"])) {
    const stage = str(level["id"]);
    for (const module of list(level["modules"])) {
      for (const chapter of list(module["chapters"])) {
        const slug = str(chapter["slug"]);
        if (!existsSync(join(root, "content/launch", stage, slug, "lesson/item.json"))) out.push({ stage, slug });
      }
    }
  }
  return out;
}

/** A small seeded generator (mulberry32 over a hash of the seed): the same seed, the same picks. */
export function seeded(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `n` of `items`, without repeats, in a seeded order. */
export function pick<T>(items: readonly T[], n: number, random: () => number): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  return pool.slice(0, Math.max(0, n));
}

export interface RenderPage {
  readonly stage: Stage;
  readonly kind: "lesson" | "problem" | "hands-on";
  readonly slug: string;
  /** The page's address on the site. */
  readonly path: string;
}

/**
 * T2's pages (§9): per stage, `lessons` lessons, `problems` DSA problems (their
 * page, where the editorial is) and `handsOn` hands-on exercises, by the seed.
 * The defaults make 66 pages; STAGING_T2_PER_STAGE=1 makes 3 a stage, for a quick run.
 */
export function renderPages(site: string, seed: string, per: { lessons: number; problems: number; handsOn: number }, repo = readRepo()): RenderPage[] {
  const random = seeded(`render:${seed}`);
  const out: RenderPage[] = [];
  for (const stage of STAGES) {
    for (const l of pick(repo.lessons.filter((x) => x.stage === stage), per.lessons, random)) {
      out.push({ stage, kind: "lesson", slug: l.slug, path: `/practice/${site}/lessons/${l.slug}` });
    }
    for (const p of pick(repo.problems.filter((x) => x.stage === stage), per.problems, random)) {
      out.push({ stage, kind: "problem", slug: p.slug, path: `/practice/${site}/problems/${p.slug}` });
    }
    for (const h of pick(repo.handsOn.filter((x) => x.stage === stage), per.handsOn, random)) {
      out.push({ stage, kind: "hands-on", slug: h.slug, path: `/practice/${site}/problems/${h.slug}` });
    }
  }
  return out;
}

/** How many of each T2 takes per stage: STAGING_T2_PER_STAGE=n takes n of each, else 5 lessons, 5 problems, 1 hands-on. */
export function renderShare(): { lessons: number; problems: number; handsOn: number } {
  const n = Number.parseInt(process.env["STAGING_T2_PER_STAGE"] ?? "", 10);
  return Number.isFinite(n) && n > 0 ? { lessons: n, problems: n, handsOn: Math.min(n, 1) } : { lessons: 5, problems: 5, handsOn: 1 };
}
