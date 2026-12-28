import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ContestKind, RunCell } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { LearnMedia, PracticeClient, TextLanguage, VisualDoc, VisualSummary } from "../practice/client.ts";
import { contestKey, useContest } from "./context.tsx";

/**
 * A past contest's page (TP6; api learn-contests-routes.ts): its problems and editorials once released, and the
 * learner's own runs of it against its clock. Through the practice site's client, as the learner.
 */
export interface AfterProblem {
  readonly letter: string;
  readonly points: number;
  readonly title: string | null;
  /** Its practice page; null while it is not open. */
  readonly slug: string | null;
  readonly difficulty: "easy" | "medium" | "hard" | null;
  readonly editorial: boolean;
  readonly status: "solved" | "attempted" | null;
  readonly inContest: boolean;
}
export interface Run {
  readonly id: string;
  readonly startedAt: string;
  readonly endsAt: string;
  readonly finishedAt: string | null;
  readonly scoring: "icpc" | "ioi";
  readonly solved: number;
  readonly of: number;
  readonly penalty: number;
  readonly points: number;
  readonly place: { readonly rank: number; readonly of: number } | null;
  readonly problems: readonly (RunCell & { readonly letter: string })[];
}
export interface ContestAfterView {
  readonly kind: ContestKind;
  readonly slug: string;
  readonly title: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
  readonly released: boolean;
  readonly people: number | null;
  readonly took: boolean;
  readonly problems: readonly AfterProblem[];
  readonly runs: { readonly closed: "results" | "staff" | "problems" | null; readonly mine: readonly Run[] };
}
export interface AfterEditorial {
  readonly letter: string;
  readonly slug: string;
  readonly title: string;
  /** With its markers kept (`embeds=1`), as Learn's reader draws them (ContestEditorial.tsx). */
  readonly editorial: string;
  /** Left out by a server from before them, whose text has no marker either. */
  readonly visuals?: readonly VisualSummary[];
  readonly media?: readonly LearnMedia[];
  readonly textLanguage: TextLanguage;
  readonly textLanguages: readonly TextLanguage[];
}

const at = (kind: ContestKind, slug: string) => `/contest-after/${kind}/${encodeURIComponent(slug)}`;
export const readAfter = (client: PracticeClient, kind: ContestKind, slug: string): Promise<ContestAfterView> => client.request(at(kind, slug));
export const readEditorial = (client: PracticeClient, kind: ContestKind, slug: string, letter: string, textLang: string | null): Promise<AfterEditorial> =>
  client.request(`${at(kind, slug)}/editorials/${letter}?embeds=1${textLang === null ? "" : `&textLang=${encodeURIComponent(textLang)}`}`);
export const readEditorialVisual = (client: PracticeClient, kind: ContestKind, slug: string, letter: string, key: string): Promise<VisualDoc> => client.request(`${at(kind, slug)}/editorials/${letter}/visuals/${encodeURIComponent(key)}`);
export const startRun = (client: PracticeClient, kind: ContestKind, slug: string): Promise<ContestAfterView> => client.request(`${at(kind, slug)}/runs`, { method: "POST" });
/** The run under way that a 409 `run_open` names; null for any other failure. */
export function openRunOf(error: unknown): { readonly kind: ContestKind; readonly slug: string; readonly title: string; readonly endsAt: string } | null {
  const run = error instanceof ApiError && error.code === "run_open" ? error.detail["run"] : undefined;
  return typeof run === "object" && run !== null && "slug" in run ? (run as { kind: ContestKind; slug: string; title: string; endsAt: string }) : null;
}
export const finishRun = (client: PracticeClient, id: string): Promise<void> => client.request(`/contest-runs/${encodeURIComponent(id)}/finish`, { method: "POST" });

/** Learn's switches the contest pages go by, as Learn itself reads them: its settings, the last ones this device kept until they come. */
export interface Switches {
  readonly contestRating: boolean;
  readonly contestVirtual: boolean;
  /** Learn's own Leaderboard page, everyone's. */
  readonly leaderboard: boolean;
  /** Learn's shell round a contest's page: `contestShell`, while the contests screen itself is on. */
  readonly shell: boolean;
}
const OFF: Switches = { contestRating: false, contestVirtual: false, leaderboard: false, shell: false };
function switchesOf(raw: unknown): Switches {
  const { features, screens } = (raw ?? {}) as { readonly features?: Readonly<Record<string, unknown>>; readonly screens?: readonly { readonly id?: unknown; readonly state?: unknown }[] };
  const on = (id: string) => features?.[id] === true;
  const screen = (id: string) => Array.isArray(screens) && screens.some((s) => s.id === id && s.state === "on");
  return { contestRating: on("contestRating"), contestVirtual: on("contestVirtual"), leaderboard: on("leaderboard") && screen("leaderboard"), shell: on("contestShell") && screen("contests") };
}
function kept(site: string): Switches | undefined {
  try {
    const text = localStorage.getItem(`parikshaa.learn.config.${site}`);
    return text === null ? undefined : switchesOf(JSON.parse(text));
  } catch {
    return undefined;
  }
}
/** `settled`: known, from the site or from what this device kept. */
export function useSwitches(enabled = true): Switches & { readonly settled: boolean } {
  const { site, practice } = useContest();
  const last = kept(site);
  const query = useQuery({ queryKey: contestKey(site, "switches"), queryFn: async () => switchesOf(await practice.learnConfig()), staleTime: 60_000, enabled, ...(last === undefined ? {} : { placeholderData: last }) });
  return { ...(query.data ?? OFF), settled: query.data !== undefined || query.isError || query.fetchStatus === "paused" };
}

export const useAfter = (kind: ContestKind, slug: string): UseQueryResult<ContestAfterView> => {
  const { site, practice, token } = useContest();
  return useQuery({
    queryKey: contestKey(site, "after", kind, slug, token),
    queryFn: () => readAfter(practice, kind, slug),
    // While a run is under way its problems are solved in other tabs: the page keeps up with them.
    refetchInterval: (query) => (query.state.data?.runs.mine.some((r) => r.finishedAt === null) === true ? 20_000 : false),
    refetchOnWindowFocus: "always",
  });
};
