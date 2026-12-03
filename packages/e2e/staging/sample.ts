import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The course as the repository has it (content/launch/S0–S5), which is what
 * staging should serve: the suite's answer key. Each item's stage comes from
 * here, and so do the hands-on exercises, the reference and wrong solutions T3
 * judges, and the hidden tests T4 makes sure never leave the server.
 *
 * Also the seeded picks: T2 renders, and T3 judges, a sample chosen by
 * STAGING_SEED, so a run can be repeated exactly and the next day's run looks
 * at other pages.
 */

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../..");
export const STAGES = ["S0", "S1", "S2", "S3", "S4", "S5"] as const;
export type Stage = (typeof STAGES)[number];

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
  /** Words in the English and Hinglish editorials, as written (code blocks included). */
  readonly editorialWords: { readonly en: number; readonly hg: number };
  readonly editorialForm: string;
}

export interface RepoLesson {
  readonly stage: Stage;
  readonly chapter: string;
  readonly slug: string;
  readonly quiz: number;
  /** Section kinds, in order (why, concept, misconception, interview, summary, …). */
  readonly kinds: readonly string[];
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
  readonly problems: readonly RepoProblem[];
  readonly handsOn: readonly RepoHandsOn[];
}

const json = (path: string): Record<string, unknown> => JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
const words = (path: string): number => (existsSync(path) ? readFileSync(path, "utf8").split(/\s+/).filter((w) => w !== "").length : 0);
const isDir = (path: string): boolean => existsSync(path) && statSync(path).isDirectory();
const list = (value: unknown): readonly Record<string, unknown>[] => (Array.isArray(value) ? (value as Record<string, unknown>[]) : []);
const str = (value: unknown): string => (typeof value === "string" ? value : "");

let cached: Repo | null = null;

/** content/launch/S0–S5, read once per worker. */
export function readRepo(root = ROOT): Repo {
  if (cached !== null && root === ROOT) return cached;
  const lessons: RepoLesson[] = [];
  const problems: RepoProblem[] = [];
  const handsOn: RepoHandsOn[] = [];
  for (const stage of STAGES) {
    const base = join(root, "content/launch", stage);
    if (!isDir(base)) continue;
    for (const chapter of readdirSync(base).sort()) {
      const dir = join(base, chapter);
      if (!isDir(dir)) continue;
      const lessonFile = join(dir, "lesson/item.json");
      if (existsSync(lessonFile)) {
        const item = json(lessonFile);
        const slug = str(item["slug"]);
        lessons.push({ stage, chapter, slug, quiz: list(item["quiz"]).length, kinds: list(item["sections"]).map((s) => str(s["kind"])) });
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
        });
      }
    }
  }
  const repo = { lessons, problems, handsOn };
  if (root === ROOT) cached = repo;
  return repo;
}

/**
 * The hidden tests' inputs of a problem, as written in its item.json (the
 * generated groups are made on the server, so only written ones are here):
 * none of them may ever reach a learner.
 */
export function hiddenInputs(problem: RepoProblem): string[] {
  const item = json(join(problem.dir, "item.json"));
  const out: string[] = [];
  for (const group of list(item["test_plan"])) {
    if (group["hidden"] !== true) continue;
    for (const t of list(group["tests"])) {
      // A test kept in a file of its own ({ $file }) is large; the written ones are enough to look for.
      if (typeof t["input"] === "string") out.push(t["input"]);
    }
  }
  return out;
}

/** Chapters the curriculum plans after S5 (S6–S12): not live yet, so their lessons must not open. */
export function laterChapters(root = ROOT): { readonly stage: string; readonly slug: string }[] {
  const course = json(join(root, "docs/content/curriculum/dsa-cp.json"));
  const out: { stage: string; slug: string }[] = [];
  for (const level of list(course["levels"])) {
    const stage = str(level["id"]);
    if ((STAGES as readonly string[]).includes(stage)) continue;
    for (const module of list(level["modules"])) for (const chapter of list(module["chapters"])) out.push({ stage, slug: str(chapter["slug"]) });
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
