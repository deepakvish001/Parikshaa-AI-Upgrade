import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LAUNCH_CATALOG, type CatalogIndex, type CourseCard, type CourseDetail, type CourseSection, type HubView, type SheetCard, type StepCard } from "@parikshaa/core/browser";
import type { TrackView } from "../practice/client.ts";
import { spansTrack } from "./catalog.ts";
import { courseFromDetail, courseOf, courseModules } from "./courses.ts";

/**
 * TP1 L2a's fixtures: the built-in launch catalog (core learn-catalog-default.ts) as the API serves it, with each
 * course's stages planned from the curriculum (docs/content/curriculum/dsa-cp.json, read here as the API's
 * `CURRICULA` is made from it), and its counts and the learner's progress laid out on a track the test gives, as the
 * API's `#card` counts them. So a page reads the eight launch courses exactly as on a site with no catalog of its own.
 *
 * Tests only: imported by fake-api.tsx and tests, never by a screen.
 */

interface Curriculum {
  readonly levels: readonly { readonly id: string; readonly modules: readonly { readonly slug: string; readonly chapters: readonly { readonly slug: string }[] }[] }[];
}

const CURRICULUM = JSON.parse(readFileSync(join(__dirname, "../../../../docs/content/curriculum/dsa-cp.json"), "utf8")) as Curriculum;

/** The launch track's stages: each one's chapters and modules, in order (the API's `stagesOf("dsa-cp")`). */
export const STAGES: readonly { readonly id: string; readonly chapters: readonly string[]; readonly modules: readonly string[] }[] = CURRICULUM.levels.map((l) => ({
  id: l.id,
  chapters: l.modules.flatMap((m) => m.chapters.map((c) => c.slug)),
  modules: l.modules.map((m) => m.slug),
}));

type Node = (typeof LAUNCH_CATALOG.nodes)[number];
interface Meta {
  readonly group: string;
  readonly codeLang: "cpp" | "java" | null;
  readonly tone: CourseCard["tone"];
  readonly motif: CourseCard["motif"];
  readonly label: string;
  readonly default?: boolean;
}
interface Source {
  readonly track: string;
  readonly from: string | null;
  readonly to: string | null;
}

const published = (kind: string) => LAUNCH_CATALOG.nodes.filter((n) => n.kind === kind && n.published).sort((a, b) => a.position - b.position);
const COURSE_NODES = published("course");
/** The built-in courses' slugs, in the catalog's order: the launch track's eight, then the courses of tracks of their own. */
export const COURSE_SLUGS: readonly string[] = COURSE_NODES.map((n) => n.slug!);

const zero = { sections: 0, modules: 0, lessons: 0, problems: 0, quizzes: 0, minutes: 0 };

function sectionsOf(node: Node): readonly CourseSection[] {
  const lang = (node.meta as unknown as Meta).codeLang;
  return LAUNCH_CATALOG.nodes
    .filter((n) => n.kind === "section" && n.parentId === node.id)
    .sort((a, b) => a.position - b.position)
    .map((s) => {
      const stage = STAGES.find((x) => x.id === (s.source as { readonly stage?: string } | null)?.stage);
      return {
        id: s.id,
        stage: stage?.id ?? null,
        title: s.title,
        plannedChapters: (stage?.chapters ?? []).filter((c) => lang === null || ((LAUNCH_CATALOG.langOnly as Record<string, string>)[c] ?? lang) === lang),
        modules: stage?.modules ?? [],
      };
    });
}

/** A course's page before its counts: the card without counts, and its sections. */
function bare(node: Node): CourseDetail {
  const meta = node.meta as unknown as Meta;
  const source = node.source as unknown as Source;
  return {
    kind: "course",
    slug: node.slug!,
    title: node.title,
    subtitle: node.subtitle,
    group: meta.group,
    codeLang: meta.codeLang,
    tone: meta.tone,
    motif: meta.motif,
    label: meta.label,
    badge: null,
    track: source.track,
    stats: { ...zero, sections: sectionsOf(node).length },
    progress: null,
    live: false,
    textLanguage: "en",
    textLanguages: ["en", "hi-Latn"],
    from: source.from,
    to: source.to,
    default: meta.default === true,
    pinnable: true,
    body: "",
    faq: [],
    sections: sectionsOf(node),
    langOnly: LAUNCH_CATALOG.langOnly,
  };
}

const BARE: readonly CourseDetail[] = COURSE_NODES.map(bare);

/** A course's page as the API serves it on `track` (its counts and, `signedIn`, the learner's progress; null: no track yet). */
export function courseDetail(slug: string, track: TrackView | null = null, signedIn = true): CourseDetail {
  const detail = BARE.find((d) => d.slug === slug);
  if (detail === undefined) throw new Error(`No launch course ${slug}`);
  // `track` is the launch track: a course of another one (the language tracks, SQL) has nothing here.
  if (detail.track !== "dsa-cp") return { ...detail, progress: signedIn ? { done: 0, total: 0 } : null };
  const course = courseFromDetail(detail, spansTrack(detail, BARE));
  const laid = courseOf(track, course);
  const items = courseModules(track, course).flatMap((m) => m.items);
  return {
    ...detail,
    stats: {
      sections: detail.sections.length,
      modules: courseModules(track, course).length,
      lessons: laid.lessons,
      problems: laid.problems,
      quizzes: items.reduce((n, i) => n + (i.quiz ?? 0), 0),
      minutes: items.reduce((n, i) => n + i.estMinutes, 0),
    },
    progress: signedIn ? { done: laid.done, total: laid.total } : null,
    live: laid.total > 0,
  };
}

/** A course's card (its page without the page's parts). */
export function courseCard(slug: string, track: TrackView | null = null, signedIn = true): CourseCard {
  const { body: _body, faq: _faq, sections: _sections, langOnly: _langOnly, ...card } = courseDetail(slug, track, signedIn);
  return card;
}

/** The launch sheet's card: its counts are not laid out here (lane L2b's page reads its own). */
export const LAUNCH_SHEET: SheetCard = {
  kind: "sheet",
  slug: "dsa-cp",
  title: "DSA and CP sheet",
  subtitle: "Every published lesson and problem of the course, module by module.",
  group: "sheet",
  codeLang: "cpp",
  tone: "teal",
  motif: "lines",
  label: "Sheet",
  badge: null,
  track: "dsa-cp",
  stats: { ...zero, sections: 14 },
  progress: null,
  live: true,
  textLanguage: "en",
  textLanguages: ["en", "hi-Latn"],
  pinnable: true,
};

const hubNode = published("hub")[0]!;
const roadmapNodes = published("roadmap").filter((r) => r.parentId === hubNode.id);

/** The catalog's index as the API serves it with no catalog rows, on `track`. */
export function launchCatalog(track: TrackView | null = null, signedIn = true): CatalogIndex {
  const courses = COURSE_SLUGS.map((slug) => courseCard(slug, track, signedIn));
  return {
    hubs: [{ slug: hubNode.slug!, title: hubNode.title, subtitle: hubNode.subtitle, roadmaps: roadmapNodes.map((r) => ({ slug: r.slug!, title: r.title })) }],
    courses,
    sheets: [LAUNCH_SHEET],
    default: courses.find((c) => c.default)?.slug ?? null,
  };
}

/** The launch hub as the API serves it with no catalog rows, on `track`; its counts as given (null: below the floor). */
export function launchHub(track: TrackView | null = null, signedIn = true, counts: HubView["counts"] = { learners: null, problems: null, lessons: null }): HubView {
  const roadmap = roadmapNodes[0]!;
  const steps = published("step")
    .filter((s) => s.parentId === roadmap.id)
    .map((step) => ({
      id: step.id,
      title: step.title,
      subtitle: step.subtitle,
      optional: (step.meta as { readonly optional?: boolean }).optional === true,
      badge: null,
      cards: LAUNCH_CATALOG.cards
        .filter((c) => c.stepId === step.id)
        .sort((a, b) => a.position - b.position)
        .flatMap((c): StepCard[] => {
          const target = LAUNCH_CATALOG.nodes.find((n) => n.id === c.targetId);
          if (target === undefined) return [];
          return [target.kind === "sheet" ? LAUNCH_SHEET : courseCard(target.slug!, track, signedIn)];
        }),
    }));
  return {
    hub: { slug: hubNode.slug!, title: hubNode.title, subtitle: hubNode.subtitle, textLanguage: "en" },
    roadmaps: roadmapNodes.map((r) => ({ slug: r.slug!, title: r.title })),
    roadmap: { slug: roadmap.slug!, title: roadmap.title, subtitle: roadmap.subtitle, steps },
    counts,
  };
}

type Answer = (url: URL) => { status?: number; body: unknown };

/** The fake API's answer for each launch course's page (fake-api.tsx's default): no track's counts, the plan only. */
export const LAUNCH_COURSE_ROUTES: Readonly<Record<string, Answer>> = Object.fromEntries(
  COURSE_SLUGS.map((slug) => [`GET /practice/demo/catalog/courses/${slug}`, () => ({ body: courseDetail(slug) })] as const),
);

/** What the fake API (fake-api.tsx) holds: its routes, read here by name. */
interface Routes {
  readonly routes: Record<string, (url: URL) => { status?: number; body: unknown } | Promise<{ status?: number; body: unknown }>>;
}

/**
 * Serves the launch catalog from the fake API's own launch track, as the API does: the catalog's index and every
 * launch course's page are counted, at each request, on whatever `GET …/tracks/dsa-cp` answers then (no route: no
 * track yet; a never-ending answer keeps them waiting; an error is theirs too), signed in while `session()` says so.
 * A test that changes the track's route changes the catalog with it.
 */
export function serveLaunchCatalog(api: Routes, session: () => boolean): void {
  const derived =
    <T>(make: (track: TrackView | null, signedIn: boolean) => T) =>
    async (url: URL): Promise<{ status?: number; body: unknown }> => {
      if (api.routes["GET /practice/demo"] === undefined) return { status: 404, body: { error: "not_found" } };
      const route = api.routes["GET /practice/demo/tracks/dsa-cp"];
      if (route === undefined) return { body: make(null, session()) };
      const answer = await route(new URL(`/api/practice/demo/tracks/dsa-cp${url.search}`, url));
      if ((answer.status ?? 200) >= 400) return answer.status === 404 ? { body: make(null, session()) } : answer;
      return { body: make(answer.body as TrackView, session()) };
    };
  api.routes["GET /practice/demo/catalog"] = derived((track, signedIn) => launchCatalog(track, signedIn));
  api.routes["GET /practice/demo/catalog/hubs/learn"] = derived((track, signedIn) => launchHub(track, signedIn));
  for (const slug of COURSE_SLUGS) api.routes[`GET /practice/demo/catalog/courses/${slug}`] = derived((track, signedIn) => courseDetail(slug, track, signedIn));
}
