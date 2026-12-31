import { useState, type ComponentType } from "react";
import { LOST_MS, renewed, tried } from "../lazy-chunk.ts";
import { FORGOT, RESET } from "./reset-link.ts";
import { keptFull, keptOn, screenPath, startEarly } from "./early.ts";

/**
 * Learn's screens, each a chunk of its own (K2-2), and when they are fetched (tracker row 144): the one an address
 * opens is fetched with the shell, not after it (`openLearn`, main.tsx), and the one behind a link when the pointer
 * comes to it (context.tsx `ScreenLink`). LearnApp draws them (`fromChunk`).
 *
 * In the site's first download, which is why it only names the chunks: nothing of Learn comes in it.
 */

/** A chunk fetched once: `now` is its module when it is here already. One that never came (lazy-chunk.ts tries it three times) fails at once for whoever asks right after, so that a page is not blank for as long again; then it may be asked for anew. */
export interface Chunk<M> {
  readonly load: () => Promise<M>;
  readonly now: () => M | undefined;
}

export function chunk<M>(get: () => Promise<M>): Chunk<M> {
  let here: M | undefined;
  let coming: Promise<M> | undefined;
  let lost: { readonly error: unknown; readonly at: number } | undefined;
  return {
    now: () => here,
    load: () => {
      if (lost !== undefined && Date.now() - lost.at < LOST_MS) return Promise.reject(lost.error);
      return (coming ??= tried(get).then(
        (m) => (here = m),
        (error: unknown) => {
          coming = undefined;
          lost = { error, at: Date.now() };
          throw error;
        },
      ));
    },
  };
}

/**
 * A chunk's component. With the chunk here it draws at once; else through `lazy`, and the nearest Suspense shows its
 * fallback. Not `lazy` alone: that shows the fallback for a chunk that is here too, and React then holds the page back
 * for 300 ms after a fallback, so a page that was ready waited behind an empty one.
 */
export function fromChunk<M, P extends object = object>(from: Chunk<M>, pick: (m: M) => ComponentType<P>): ComponentType<P> {
  const Later = renewed<ComponentType<P>>(() => from.load().then((m) => ({ default: pick(m) })));
  return function FromChunk(props: P) {
    // Settled for as long as it is drawn, so its state is never lost to a change of component.
    const [Here] = useState<ComponentType<P>>(() => {
      const m = from.now();
      return m === undefined ? (Later as ComponentType<P>) : pick(m);
    });
    return <Here {...props} />;
  };
}

export const CHUNKS = {
  app: chunk(() => import("./LearnApp.tsx")),
  aaj: chunk(() => import("./Aaj.tsx")),
  today: chunk(() => import("./LearnToday.tsx")),
  account: chunk(() => import("./LearnAccount.tsx")),
  reset: chunk(() => import("./LearnReset.tsx")),
  plan: chunk(() => import("./LearnPlan.tsx")),
  revise: chunk(() => import("./LearnRevise.tsx")),
  sheet: chunk(() => import("./LearnSheet.tsx")),
  lesson: chunk(() => import("./LearnLesson.tsx")),
  problems: chunk(() => import("./LearnProblems.tsx")),
  potd: chunk(() => import("./LearnPotd.tsx")),
  workspace: chunk(() => import("./LearnWorkspace.tsx")),
  editorial: chunk(() => import("./LearnEditorial.tsx")),
  course: chunk(() => import("./LearnCourse.tsx")),
  hub: chunk(() => import("./LearnHub.tsx")),
} as const;

const OF: Readonly<Record<string, keyof typeof CHUNKS>> = {
  signin: "account",
  signup: "account",
  [FORGOT]: "reset",
  [RESET]: "reset",
  onboarding: "plan",
  revision: "revise",
  sheet: "sheet",
  lessons: "lesson",
  practice: "problems",
  sql: "problems",
  potd: "potd",
  courses: "course",
  course: "course",
  roadmap: "hub",
};

/** The lanes' screens' chunks (lane-pages.tsx), known once the shell's code is here: named here they would be in the site's first download. */
let laneChunks: Readonly<Record<string, Chunk<unknown>>> = {};
export const knowChunks = (chunks: Readonly<Record<string, Chunk<unknown>>>): void => {
  laneChunks = chunks;
};

/** The chunk that draws an address (`lessons/<slug>?track=…`, `practice`); undefined for one that has none. `full`: Aaj out of the launch shell. */
export function chunkOf(to: string, full = false): Chunk<unknown> | undefined {
  const path = to.split(/[?#]/, 1)[0]!.replace(/\/+$/, "");
  const head = path.split("/", 1)[0]!;
  if (head === "aaj") return full ? CHUNKS.aaj : CHUNKS.today;
  if (head === "problems") return path.endsWith("/editorial") ? CHUNKS.editorial : CHUNKS.workspace;
  return Object.hasOwn(OF, head) ? CHUNKS[OF[head]!] : Object.hasOwn(laneChunks, head) ? laneChunks[head] : undefined;
}

/** Fetch the chunk behind a link, so that opening it waits only for its reads. Offline it is left: a failed fetch would help nobody. */
export function readyScreen(to: string, full = false): void {
  if (navigator.onLine) chunkOf(to, full)?.load().catch(() => undefined);
}

/** How long the first paint waits for the screen's chunk once the shell is here: what React would hold it back after a fallback. */
const WITH_SCREEN_MS = 300;

/**
 * Open Learn at an address: its first reads (early.ts), the shell and the screen's chunk, all asked for at once.
 * Settles when the shell can be drawn: with its screen, or without it if that is slow. Never fails: what did not come
 * is asked for again when it is drawn.
 */
export async function openLearn(site: string, at: Pick<Location, "pathname" | "search" | "hash"> = window.location): Promise<void> {
  startEarly(site, at);
  // The typeface, 29 KB: a browser asks for one when it first draws words in it, and then draws them again, wider or
  // narrower, once it is here. Asked for now it is here with the page.
  void document.fonts?.load('1em "Instrument Sans"').catch(() => undefined);
  const app = CHUNKS.app.load();
  // A lane's screen is off on most sites, so it is fetched only where it was on at the last visit.
  const fetchScreen = () => {
    const path = screenPath(site, at.pathname);
    const it = chunkOf(path, keptFull(site, at.search));
    return it === undefined || (Object.values(laneChunks).includes(it) && !keptOn(site, at.search, path.split("/", 1)[0]!)) ? undefined : it.load();
  };
  const settled = (p: Promise<unknown> | undefined): Promise<unknown> => (p ?? Promise.resolve()).catch(() => undefined);
  const screen = fetchScreen();
  const later = settled(screen);
  await settled(app);
  // A lane's screen is known only now (knowChunks).
  await Promise.race([screen === undefined ? settled(fetchScreen()) : later, new Promise((done) => setTimeout(done, WITH_SCREEN_MS))]);
}
