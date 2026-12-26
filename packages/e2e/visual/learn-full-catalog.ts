import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Page } from "@playwright/test";
import { LAUNCH_CATALOG } from "@parikshaa/core/browser";

/**
 * The whole built-in catalog as a site has it once every stage is published, answered to the page in the API's place:
 * a stack seeded for a picture has a handful of lessons, and the pages of the approved mock are drawn full. Titles are
 * the catalog's and the curriculum's own; the counts, levels and standings are made from each one's place, so a picture
 * is the same every time.
 */
type Json = Record<string, unknown>;
interface Chapter {
  readonly slug: string;
  readonly problems?: { readonly total?: number };
}
interface Curriculum {
  readonly levels: readonly { readonly id: string; readonly modules: readonly { readonly slug: string; readonly title_en: string; readonly chapters: readonly Chapter[] }[] }[];
}
const CURRICULUM = JSON.parse(readFileSync(join(import.meta.dirname, "../../../docs/content/curriculum/dsa-cp.json"), "utf8")) as Curriculum;
const PLANS = JSON.parse(readFileSync(join(import.meta.dirname, "../../../docs/content/curriculum/study-plans.json"), "utf8")) as { readonly plans: readonly { readonly slug: string; readonly modules: readonly { readonly title: string; readonly problems: readonly string[] }[] }[] };

const words = (slug: string): string => slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
const LEVELS = ["easy", "easy", "medium", "medium", "hard"] as const;
const problem = (slug: string, i: number, languages: readonly string[] = [], done = false): Json => ({ kind: "problem", slug, title: words(slug), difficulty: LEVELS[i % 5], estMinutes: 10 + 5 * (i % 5), status: done ? "done" : null, locked: false, languages });

/** The launch track: every chapter with a lesson and three problems; S0 to S3 done, and the first two chapters of S4. */
function track(): Json {
  const modules = CURRICULUM.levels.flatMap((level) =>
    level.modules.map((m, at) => {
      const past = Number(level.id.slice(1)) < 4;
      const items = m.chapters.flatMap((c, i) => {
        const here = level.id === "S4" && at === 0 && i < 2;
        return [
          { kind: "lesson", slug: c.slug, title: words(c.slug), difficulty: null, estMinutes: 30, status: past || here ? "done" : null, locked: false, quiz: 6 },
          ...[1, 2, 3].map((n) => problem(`${c.slug}-${n}`, n + i, ["cpp", "java"], past || (here && n < 3))),
        ];
      });
      return { slug: m.slug, title: m.title_en, done: items.filter((x) => (x as Json)["status"] === "done").length, items };
    }),
  );
  return { slug: "dsa-cp", title: "DSA and CP", description: "", items: 0, done: 0, modules };
}

/** A language's own track: modules of problems alone. */
const LANGUAGE = ["First programs and errors", "Variables, input and arithmetic", "Decisions", "Loops and patterns", "Functions", "Arrays", "Strings", "Classes and objects", "Memory and pointers"];
const languageTrack = (slug: string): Json => ({
  slug,
  title: slug,
  description: "",
  items: 0,
  done: 0,
  modules: LANGUAGE.map((title, m) => ({ title, done: m === 0 ? 3 : 0, items: Array.from({ length: 12 }, (_, i) => problem(`${title.toLowerCase().replace(/[^a-z]+/g, "-")}-${i + 1}`, i % 3, ["cpp"], m === 0 && i < 3)) })),
});

type Node = (typeof LAUNCH_CATALOG.nodes)[number];
const nodes = (kind: string): readonly Node[] => LAUNCH_CATALOG.nodes.filter((n) => n.kind === kind);

function card(node: Node, i: number): Json {
  const meta = node.meta as unknown as Json;
  const source = (node.source ?? {}) as unknown as Json;
  const said = Number(/^(\d+)/.exec(node.subtitle)?.[1] ?? 0);
  const plan = PLANS.plans.find((p) => p.slug === node.slug);
  const problems = plan === undefined ? said || 1426 - 40 * i : plan.modules.reduce((n, m) => n + m.problems.length, 0);
  const lessons = node.kind === "course" && source["from"] ? 60 + i : 0;
  return {
    kind: node.kind,
    slug: node.slug,
    title: node.title,
    subtitle: node.subtitle,
    group: meta["group"],
    codeLang: meta["codeLang"] ?? null,
    tone: meta["tone"],
    motif: meta["motif"],
    label: meta["label"],
    badge: null,
    track: source["track"] ?? null,
    stats: { sections: 0, modules: 0, lessons, problems, quizzes: 0, minutes: 0 },
    progress: { done: node.slug === "interview-75" ? 21 : 0, total: problems + lessons },
    live: true,
    textLanguage: "en",
    textLanguages: ["en"],
    ...(node.kind === "course" ? { from: source["from"] ?? null, to: source["to"] ?? null, default: meta["default"] === true } : {}),
    pinnable: true,
  };
}

const COURSES = nodes("course").map(card);
const SHEETS = nodes("sheet").map(card);

function courseDetail(slug: string): Json | undefined {
  const node = nodes("course").find((n) => n.slug === slug);
  if (node === undefined) return undefined;
  const sections = LAUNCH_CATALOG.nodes
    .filter((n) => n.kind === "section" && n.parentId === node.id)
    .map((s) => {
      const level = CURRICULUM.levels.find((l) => l.id === (s.source as { readonly stage?: string } | null)?.stage);
      return { id: s.id, stage: level?.id ?? null, title: s.title, plannedChapters: (level?.modules ?? []).flatMap((m) => m.chapters.map((c) => c.slug)), modules: (level?.modules ?? []).map((m) => m.slug) };
    });
  return { ...COURSES.find((c) => c["slug"] === slug), body: "", faq: [], sections, langOnly: {} };
}

function sheetView(slug: string): Json | undefined {
  const sheet = SHEETS.find((s) => s["slug"] === slug);
  const plan = PLANS.plans.find((p) => p.slug === slug);
  if (sheet === undefined || plan === undefined) return undefined;
  let left = 21;
  const sections = plan.modules.map((m, k) => {
    const items = m.problems.map((p, i) => ({ ...problem(p, i + k, ["cpp", "java"], left-- > 0), quiz: 0, tier: [1, 1, 2, 2, 3][(i + k) % 5], extras: { video: null, links: [] } }));
    const done = items.filter((x) => (x as Json)["status"] === "done").length;
    return { id: `s${k}`, title: m.title, done, total: items.length, subsections: [{ id: `s${k}`, title: m.title, done, total: items.length, items }] };
  });
  const all = sections.flatMap((s) => s.subsections[0]!.items);
  const levels = (["Easy", "Medium", "Hard"] as const).map((label, i) => ({ tier: i + 1, label, done: all.filter((x) => x.tier === i + 1 && (x as Json)["status"] === "done").length, total: all.filter((x) => x.tier === i + 1).length }));
  return { ...sheet, body: "", faq: [], opening: "list", levels, sections, online: null };
}

/** The chapter of the mock's `ch-two-pointers`, as a site has it while its lesson is still to come. */
const CHAPTER: Json = {
  slug: "two-pointers",
  title: "Two pointers: O(n) with two fingers",
  track: "dsa-cp",
  course: "dsa-cpp",
  stage: "S4",
  module: "Array techniques",
  about: "Tell the opposite-end, same-direction and two-sequence forms of two pointers apart, and pick one.",
  outcomes: ["Find a pair with a given sum in sorted data in `O(n)`", "Remove duplicates in place"],
  sections: [{ title: "Opposite ends", detail: "Each step rules out one value for good.", points: ["The sum is too small", "The sum is too big"] }],
  examples: [{ title: "Two sacks for the mandi scale", idea: "Move the end that cannot be part of any answer." }],
  mistakes: ["Using it on data that is not sorted"],
  problems: Array.from({ length: 22 }, (_, i) => ({ ...problem(`two-pointers-${i + 1}`, 0, ["cpp"], i < 4), difficulty: i < 10 ? "easy" : i < 20 ? "medium" : "hard" })),
  progress: { done: 4, total: 22 },
  prev: { slug: "subarrays-and-kadane", title: "Subarray problems", written: true },
  next: { slug: "array-in-place-tricks", title: "In-place array tricks", written: true },
};

/** Answers this site's catalog, its courses, their tracks and its plans with the full catalog, on every page opened after. The context must block service workers: what one asks for is not the page's to answer. */
export async function serveFullCatalog(page: Page): Promise<void> {
  const answer = (body: Json | undefined) => ({ status: body === undefined ? 404 : 200, json: body ?? { error: "not_found" } });
  await page.route(/\/api\/practice\/[^/]+\/catalog(\?|$)/, async (route) => {
    const real = (await (await route.fetch()).json()) as Json;
    await route.fulfill(answer({ ...real, courses: COURSES, sheets: SHEETS }));
  });
  await page.route(/\/api\/practice\/[^/]+\/catalog\/courses\/[^/?]+/, (route) => route.fulfill(answer(courseDetail(/courses\/([^/?]+)/.exec(route.request().url())![1]!))));
  await page.route(/\/api\/practice\/[^/]+\/catalog\/sheets\/[^/?]+/, (route) => route.fulfill(answer(sheetView(/sheets\/([^/?]+)/.exec(route.request().url())![1]!))));
  await page.route(/\/api\/practice\/[^/]+\/catalog\/hubs\//, async (route) => {
    const real = (await (await route.fetch()).json()) as { roadmap: { steps: { cards: { kind: string; slug?: string }[] }[] } };
    const steps = real.roadmap.steps.map((step) => ({ ...step, cards: step.cards.map((c) => [...COURSES, ...SHEETS].find((x) => x["kind"] === c.kind && x["slug"] === c.slug) ?? c) }));
    await route.fulfill({ json: { ...real, roadmap: { ...real.roadmap, steps } } });
  });
  await page.route(/\/api\/practice\/[^/]+\/lessons\/two-pointers(\?|$)/, (route) => route.fulfill(answer(undefined)));
  await page.route(/\/api\/practice\/[^/]+\/catalog\/chapters\/two-pointers/, (route) => route.fulfill(answer(CHAPTER)));
  await page.route(/\/api\/practice\/[^/]+\/tracks\/[^/?]+/, (route) => {
    const slug = /tracks\/([^/?]+)/.exec(route.request().url())![1]!;
    return route.fulfill(answer(slug === "dsa-cp" ? track() : languageTrack(slug)));
  });
}
