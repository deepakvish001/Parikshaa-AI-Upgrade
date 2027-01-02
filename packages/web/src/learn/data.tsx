import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient, type QueryObserverPlaceholderResult, type UseMutationResult, type UseQueryResult, type QueryClient } from "@tanstack/react-query";
import { ErrorState, OfflineBanner, Skeleton, Empty, type SkeletonShape } from "@parikshaa/brand/kit";
import {
  DEFAULT_LEARN_CONFIG,
  familyOf,
  isPlanTrack,
  normalizeLearnConfig,
  type CatalogCodeLang,
  type CatalogIndex,
  type ChapterView,
  type CourseDetail,
  type HubView,
  type LearnConfig,
  type SearchResults,
  type SearchType,
  type SheetView,
  type ProblemFamily,
  type ProblemPart,
} from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import {
  loadToken,
  PracticeClient,
  saveRef,
  cameFromGoogle, keepLink, saveToken, watchSession,
  type CompanyCard,
  type CompanyTarget,
  type ContestSummary,
  type ProctoredContestCard,
  type Credits,
  type Home,
  type Learner,
  type LessonTutorHistory,
  type Note,
  type NoteBook,
  type Lesson,
  type PeerSolutionPage,
  type PopularTopic,
  type PredictResult,
  type Progress,
  type PublicCounts,
  type ReactionView,
  type Plan,
  type PlusOverview,
  type PotdView,
  type Problem,
  type ProblemList,
  type ProblemSet,
  type ProblemSummary,
  type ReadingOptions,
  type Revision,
  type SignInOptions,
  type Site,
  type Submission,
  type TrackSummary,
  type TrackView,
  type TutorHistory,
  type VisualDoc,
} from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { forgetFirst } from "./first-kept.ts";
import { leaveDevice } from "./ide-desk.ts";
import { LANE_ROUTE, screenById, TEST_WORK_ROUTE } from "./screens.ts";
import { useTestWork } from "./test-work.ts";
import { chooseTextLang, primeReadingOn, readingOn, setReadingOn, TEXT_MISSED, textChoice, useTextLang, type TextLang } from "./text-lang.ts";
import { AI, D } from "./text.ts";
import { endPush } from "../practice/push.ts";
import { takeResetToken } from "./reset-link.ts";

/**
 * Learn v2's data (tracker row 140, K2-0): the practice site's own API client
 * and session, shared by every Learn screen. Nothing here is a second client:
 *
 * - the session is the practice site's (`parikshaa.practice.<site>.session`,
 *   practice/client.ts), so a learner signed in there is signed in here, and
 *   the other way round; a session that comes back from Google sign-in in the
 *   address's fragment is kept the same way the practice site keeps it;
 * - requests go through `PracticeClient`, so the types are the ones the
 *   practice pages already hold against the API's schemas (docs/openapi.json);
 * - each endpoint has one react-query hook, keyed as the practice pages key
 *   theirs (`["practice", site, …]`) plus the session, so signing in or out
 *   never shows one learner's data to another;
 * - a request refused for its session (401) forgets the session, as the
 *   practice site does, and the screen shows the signed-out state;
 * - the five states of DESIGN-SYSTEM §9 come from the kit: a skeleton while
 *   loading, an error with "try again", a banner (or a wait) while offline.
 */

export interface LearnData {
  readonly site: string;
  readonly client: PracticeClient;
  /** The session's token, or null when signed out. */
  readonly token: string | null;
  readonly signedIn: boolean;
  /** What the address brought when Learn opened (taken out of the address already). */
  readonly arrived: Arrival;
  /** Keep a new session (from signing in or up), as the practice site keeps it. */
  readonly signIn: (token: string) => void;
  /** End the session on the server, then forget it here; this learner's data leaves the page. */
  readonly signOut: () => Promise<void>;
  /** Forget a session the server no longer knows. */
  readonly forget: () => void;
}

/** The id of the learner this session is, if this page has read who they are; asks nothing. By the session: an earlier learner's answer may still be kept. */
export const knownLearner = (queryClient: QueryClient, site: string, token: string | null): string | null =>
  token === null ? null : (queryClient.getQueryData<Learner | null>(["practice", site, "me", token])?.id ?? null);

const DataContext = createContext<LearnData | null>(null);

/** What the address brought, once: each is kept or acted on, and taken out of the address (K2-2). */
export interface Arrival {
  /** A session from signing in with Google, in the fragment (which no server logs). */
  readonly session: string | null;
  /** An email confirmation link's token (`?verify=`), to follow; kept on this tab until its account is signed in to (practice/client.ts). */
  readonly verify: string | null;
  /** A Google sign-in that failed (`?signin_error=`). */
  readonly signinError: string | null;
  /** Where to go after Google sign-in: kept on this tab before leaving for Google, and checked again here. */
  readonly next: string | null;
}

const nextKey = (site: string) => `parikshaa.learn.next.${site}`;

/**
 * Where a "go back to" may send the learner: only a screen of this site, as
 * `<screen>`, `sheet/<track>`, `aptitude/<topic>`, `course/<course>`, or `problems/<slug>` / `lessons/<slug>` (the
 * old site's addresses, which Learn opens too). A lesson may keep the sheet and the course
 * it is read in (`?track=<track>&course=<course>`), a problem its course (`?course=<course>`).
 * A stage test's start keeps its course too; a problem of an attempt has no query.
 * Anything else (another site, a scheme, `//`, `..`, any other query) is dropped, so no link
 * can send a learner off the site.
 */
export function safeNext(raw: string | null | undefined): string | null {
  if (raw === null || raw === undefined) return null;
  // Below a lane's screen (`achievements/rewards`, `help/<article>`; screens.ts), without a query.
  if (LANE_ROUTE.test(raw) || TEST_WORK_ROUTE.test(raw)) return raw;
  if (/^stage-tests\/[a-z0-9][a-z0-9-]{0,120}\?course=[a-z0-9][a-z0-9-]{0,40}$/.test(raw)) return raw;
  const match = /^([a-z][a-z0-9-]{0,30})(?:\/([a-z0-9][a-z0-9-]{0,120}))?(?:\?((?:track|course)=[a-z0-9][a-z0-9-]{0,120}(?:&(?:track|course)=[a-z0-9][a-z0-9-]{0,120})?))?$/.exec(raw);
  if (match === null) return null;
  const [, screen, slug, query] = match;
  if (query !== undefined) {
    const keys = query.split("&").map((part) => part.split("=")[0]!);
    const allowed = screen === "lessons" ? ["track", "course"] : screen === "problems" ? ["course"] : [];
    if (slug === undefined || new Set(keys).size !== keys.length || !keys.every((k) => allowed.includes(k))) return null;
  }
  if (slug !== undefined) return screen === "problems" || screen === "lessons" || screen === "sheet" || screen === "aptitude" || screen === "course" ? raw : null;
  return screen === "onboarding" || screenById(screen!) !== undefined ? raw : null;
}

/** Before leaving for Google: where to come back to, on this tab only. */
export function keepNext(site: string, next: string | null): void {
  try {
    const safe = safeNext(next);
    if (safe === null) sessionStorage.removeItem(nextKey(site));
    else sessionStorage.setItem(nextKey(site), safe);
  } catch {
    // Without storage the learner lands on Aaj.
  }
}

function takeNext(site: string): string | null {
  try {
    const kept = sessionStorage.getItem(nextKey(site));
    sessionStorage.removeItem(nextKey(site));
    return safeNext(kept);
  } catch {
    return null;
  }
}

/**
 * Read the address once, as the practice site does: a session from Google
 * sign-in (kept as the practice site keeps it), a confirmation link, a failed
 * Google sign-in and an affiliate's coupon (`?ref=`, kept for checkout), all
 * taken out of the address so a reload or a shared link carries none of them.
 */
export function arrival(site: string): Arrival {
  takeResetToken(site);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const query = new URLSearchParams(window.location.search);
  const given = hash.get("session") || null;
  const session = given !== null && cameFromGoogle(site) ? given : null;
  const verify = query.get("verify") || null;
  const signinError = query.get("signin_error") || (given !== null && session === null ? "not_started" : null);
  const ref = query.get("ref");
  if (ref !== null && /^[A-Za-z0-9][A-Za-z0-9-]{2,29}$/.test(ref)) saveRef(site, ref.toUpperCase());
  if (session !== null || hash.has("session") || verify !== null || signinError !== null || ref !== null) {
    for (const name of ["verify", "signin_error", "ref"]) query.delete(name);
    const rest = query.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${rest === "" ? "" : `?${rest}`}`);
  }
  if (session !== null) saveToken(site, session);
  if (verify !== null) keepLink(site, verify);
  return { session, verify, signinError, next: session === null ? null : takeNext(site) };
}

export function LearnDataProvider({ site, baseUrl = "/api", children }: { readonly site: string; readonly baseUrl?: string; readonly children: ReactNode }) {
  const queryClient = useQueryClient();
  const [arrived] = useState(() => arrival(site));
  const [token, setToken] = useState<string | null>(() => arrived.session ?? loadToken(site));
  const client = useMemo(() => new PracticeClient(site, token, baseUrl), [site, token, baseUrl]);
  const forget = useCallback(() => {
    void endPush();
    saveToken(site, null);
    setToken(null);
  }, [site]);
  const signIn = useCallback(
    (next: string) => {
      saveToken(site, next);
      setToken(next);
    },
    [site],
  );
  const signOut = useCallback(async () => {
    const learner = knownLearner(queryClient, site, token);
    await client.signOut().catch(() => undefined);
    forget();
    forgetFirst(site);
    leaveDevice(site, learner);
    // Everything the learner read goes, but not the site's Learn settings, which are the same for everyone.
    queryClient.removeQueries({ queryKey: ["practice", site], predicate: (query) => query.queryKey[2] !== "learn-config" });
  }, [client, forget, queryClient, site, token]);
  useEffect(() => watchSession(site, token), [site, token]);
  const value = useMemo<LearnData>(() => ({ site, client, token, signedIn: token !== null, arrived, signIn, signOut, forget }), [site, client, token, arrived, signIn, signOut, forget]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

/** Learn's data for one of its parts drawn on another app's page (contest/ContestEditorial.tsx), which has the session itself. */
export const LearnDataScope = DataContext.Provider;

export function useLearnData(): LearnData {
  const data = useContext(DataContext);
  if (data === null) throw new Error("useLearnData outside LearnDataProvider");
  return data;
}

/** A query's key: the practice pages' own shape, so both apps name the same data the same way. */
export const learnKey = (site: string, ...parts: readonly unknown[]) => ["practice", site, ...parts] as const;

/** Two keys alike but at one position (-1: alike at every one). */
const sameBut = (a: readonly unknown[], b: readonly unknown[], at: number): boolean => a.length === b.length && a.every((part, i) => i === at || Object.is(part, b[i]));

/**
 * One endpoint, read through the practice site's client. `session` (the
 * default) waits for a signed-in learner; an open endpoint reads either way.
 * `keepAt`, a position in `parts`: when only that part of the key changes
 * (the reading language), the page keeps what it shows until the new answer
 * comes, instead of a skeleton; any other change (another problem, another
 * session) shows nothing of the old.
 */
export function useLearnQuery<T>(
  parts: readonly unknown[],
  read: (client: PracticeClient) => Promise<T>,
  { session = true, enabled = true, keepAt, staleTime = 0 }: { readonly session?: boolean; readonly enabled?: boolean; readonly keepAt?: number; readonly staleTime?: number } = {},
): UseQueryResult<T> {
  const { site, client, token, forget } = useLearnData();
  const queryKey = learnKey(site, ...parts, token);
  const query = useQuery({
    queryKey,
    queryFn: () => read(client),
    enabled: enabled && (!session || token !== null),
    staleTime,
    // learnKey puts "practice" and the site before the parts.
    placeholderData: (previous, previousQuery) => (keepAt !== undefined && previousQuery !== undefined && sameBut(previousQuery.queryKey, queryKey, keepAt + 2) ? previous : undefined),
  });
  const ended = token !== null && query.error instanceof ApiError && query.error.status === 401;
  useEffect(() => {
    if (ended) forget();
  }, [ended, forget]);
  return query;
}

/**
 * How long an answer read by several parts of one page serves the parts drawn after it (the side bar reads the learner
 * and Plus first, the page's own parts once its content is in): without it each asked again. A write still asks again
 * at once (it invalidates the site's queries).
 */
const PAGE_FRESH = 10_000;

/** The signed-in learner; null data when the session has ended (and then it is forgotten). */
export function useMe(): UseQueryResult<Learner | null> {
  const { token, forget } = useLearnData();
  const me = useLearnQuery(["me"], (client) => client.me(), { staleTime: PAGE_FRESH });
  const gone = token !== null && me.isSuccess && me.data === null;
  useEffect(() => {
    if (gone) forget();
  }, [gone, forget]);
  return me;
}

/** A learner's own page that names content, its titles in the reading language: part of the key, and a switch of it keeps the page until the other comes. */
function useOwnReading<T>(part: string, read: (client: PracticeClient, reading: ReadingOptions) => Promise<T>, enabled = true): UseQueryResult<T> {
  const { textLang } = useTextLang();
  return useLearnQuery([part, textLang], (client) => read(client, { textLang }), { enabled, keepAt: 1 });
}

/** Aaj's day: the plan's tasks for today, streak, coins, revision due, the problem of the day. Opening it pays the day's check-in coin. The top bar's streak is read from it too. */
export const useHome = (enabled = true): UseQueryResult<Home> => useOwnReading("home", (client, reading) => client.home(reading), enabled);

/** The companies the learner aims for, with how ready they are for each. */
export const useTargets = (): UseQueryResult<readonly CompanyTarget[]> => useLearnQuery(["targets"], (client) => client.targets());

/** The site's contests: upcoming, running and past. Open to anyone. */
export const useContests = (): UseQueryResult<readonly ContestSummary[]> => useLearnQuery(["contests"], (client) => client.contests(), { session: false });

/** The site's proctored contests, with the learner's registration in each (Aaj's next contest, CONTEST.md §8.4 #4). */
export const useProctoredContests = (): UseQueryResult<readonly ProctoredContestCard[]> =>
  useLearnQuery(["proctored-contests"], (client) => client.proctoredContests(), { staleTime: 60_000 });

/** A problem's submissions by this learner, newest first (in a stage test, that attempt's); nothing is read without a problem. */
export function useSubmissions(slug: string | null): UseQueryResult<readonly Submission[]> {
  const test = useTestWork();
  return useLearnQuery(test === null ? ["submissions", slug] : ["stage-tests", "attempt", test.id, "submissions", slug], (client) => (test?.calls(client) ?? client).submissions(slug ?? ""), { enabled: slug !== null });
}

/** The practice site itself; read only to tell a closed or missing site from one thing missing on it. Open to anyone. */
export const useSite = (enabled = true): UseQueryResult<Site> => useLearnQuery(["site"], (client) => client.site(), { session: false, enabled });

/** The API's answer for an address it does not have: a closed or missing site, or a missing thing on one. */
export const isNotFound = (error: unknown): boolean => error instanceof ApiError && error.status === 404 && error.code === "not_found";

/** The host wants to check the browser first (`practice/client.ts`): a reload passes it, "Try again" never does. */
export const isSecurityCheck = (error: unknown): boolean => error instanceof ApiError && error.code === "security_check";
export const reloadPage = () => window.location.reload();

/** Where this device keeps the last settings it read for a site, to offer the same screens at once on the next visit. */
const configKey = (site: string) => `parikshaa.learn.config.${site}`;

function keptConfig(site: string): LearnConfig | undefined {
  try {
    const kept = localStorage.getItem(configKey(site));
    return kept === null ? undefined : normalizeLearnConfig(JSON.parse(kept) as unknown);
  } catch {
    return undefined;
  }
}

/**
 * Learn's settings (launch.ts; migration 0097), read once a while (the API lets them be kept 30 s). They are the
 * same for every learner, so their key has no session: signing in or out keeps them. Until they come, the last ones
 * this device read for the site (so the side bar does not jump; offline they stay), else the default: exactly launch
 * mode as it was before the setting; and the default when the API answers with an error (down, or from before them).
 * `settled`: the site's answer is in, or will not come now (the kept copy does not count); until then a page the
 * shown settings hide waits rather than being sent home.
 */
export function useLearnConfig(enabled = true): { readonly config: LearnConfig; readonly settled: boolean } {
  const { site, client } = useLearnData();
  const [kept] = useState(() => keptConfig(site));
  const query = useQuery({ queryKey: learnKey(site, "learn-config"), queryFn: () => client.learnConfig(), enabled, staleTime: 30_000, placeholderData: kept });
  const real = query.isPlaceholderData ? undefined : query.data;
  const shown = real ?? (query.isError ? undefined : query.data);
  const config = useMemo(() => (shown === undefined ? DEFAULT_LEARN_CONFIG : normalizeLearnConfig(shown)), [shown]);
  useEffect(() => {
    if (real === undefined) return;
    try {
      localStorage.setItem(configKey(site), JSON.stringify(normalizeLearnConfig(real)));
    } catch {
      // Not kept: the next visit starts from the default.
    }
  }, [real, site]);
  return { config, settled: real !== undefined || query.isError || query.fetchStatus === "paused" };
}

/** The settings this page goes by: the shell's forced ones (`?learn_full=1`, a test's `launch`; ForcedConfig), else the site's. What a lane's switch is read from. */
export function useSettings(): LearnConfig {
  const forced = useContext(ForcedConfigContext);
  const { config } = useLearnConfig(forced === null);
  return forced ?? config;
}

/** How learners may sign in here (Google or not), and whether an address must be confirmed first. Open to anyone. */
export const useSignInOptions = (enabled = true): UseQueryResult<SignInOptions> => useLearnQuery(["sign-in-options"], (client) => client.signInOptions(), { session: false, enabled });

/** The learner's running plan; null when there is none. */
export const usePlan = (): UseQueryResult<Plan | null> => useOwnReading("plan", (client, reading) => client.plan(reading));

/**
 * How long a copy read in one language stays fresh: a switch back to a language read a moment ago shows its copy
 * without reading it again (a list of every problem is over a megabyte). The learner's own changes still show at once:
 * each of Learn's writes invalidates the site's queries, and an invalidated query reads again whatever its age.
 */
const READING_FRESH = 5 * 60_000;

/** The last copy of an item on show (not a placeholder): its key without the language, the language, the data. */
interface Shown<T> {
  readonly at: readonly unknown[];
  readonly lang: TextLang;
  readonly data: T;
}

/**
 * Content, in the learner's reading language (text-lang.ts; tracker row 142q, H5): the language is asked for
 * (`?textLang=`) and is part of the key, so each language is its own copy, and a switch keeps the page on show until
 * the other language comes. Always asked, English too: the answer then says which languages the item has
 * (`textLanguages`), which the switch needs.
 *
 * A switch whose read fails (a timeout, a 5xx, a network that says it is up) does not fail the page: the copy on
 * show stays (marked a placeholder, so `shownIn` names its language), the choice goes back to that language, whose
 * copy is still kept, and a line above the page says so. Without it the page would lose what it showed, and what
 * the learner had picked on it, to a Failed screen with no switch on it. A first read that fails fails as before.
 */
export function useReading<T>(parts: readonly unknown[], read: (client: PracticeClient, reading: ReadingOptions) => Promise<T>, options: { readonly session?: boolean; readonly enabled?: boolean }): UseQueryResult<T> {
  const { t, notify } = useLearn();
  const { token } = useLearnData();
  const { textLang } = useTextLang();
  const query = useLearnQuery([...parts, textLang], (client) => read(client, { textLang }), { ...options, keepAt: parts.length, staleTime: READING_FRESH });
  const at = [...parts, token];
  const shown = useRef<Shown<T> | null>(null);
  useEffect(() => {
    if (query.isSuccess && !query.isPlaceholderData) shown.current = { at, lang: textLang, data: query.data };
  });
  const last = shown.current;
  // A 401 is the session's end, which useLearnQuery handles; the read then goes again signed out.
  const ended = token !== null && query.error instanceof ApiError && query.error.status === 401;
  const kept = query.isError && !ended && last !== null && last.lang !== textLang && sameBut(last.at, at, -1) ? last : null;
  const back = kept?.lang ?? null;
  useEffect(() => {
    // Only while the learner's choice is still the language that failed (not a pick made since).
    if (back === null || (textChoice() ?? "en") !== textLang) return;
    chooseTextLang(back);
    notify({ tone: "error", text: t(TEXT_MISSED[textLang]) });
  }, [back, textLang, notify, t]);
  if (kept === null) return query;
  const keeping: QueryObserverPlaceholderResult<T, Error> = {
    ...query,
    data: kept.data,
    error: null,
    isError: false,
    isLoadingError: false,
    isRefetchError: false,
    isPending: false,
    isLoading: false,
    isSuccess: true,
    isPlaceholderData: true,
    status: "success",
  };
  return keeping;
}

/** The site's tracks, with the learner's progress in each, in the reading language; never a study plan's or the company mocks' (Study plans has those). Open to anyone (no progress signed out). */
export const useTracks = (enabled = true): UseQueryResult<readonly TrackSummary[]> =>
  useReading(["tracks"], async (client, reading) => (await client.tracks(reading)).filter((x) => !isPlanTrack(x.slug)), { session: false, enabled });

/** The tracks a plan starts from: DSA's and the languages', never a stage of ML or Web Problems (core problem-families.ts). */
export const useDsaTracks = (enabled = true): UseQueryResult<readonly TrackSummary[]> =>
  useReading(["tracks", "dsa"], async (client, reading) => (await client.tracks(reading)).filter((x) => !isPlanTrack(x.slug) && familyOf(x.slug) === "dsa"), { session: false, enabled });

/** One track, module by module, with the learner's standing on each item (K2-4), in the reading language; nothing is read without a track. Open to anyone. */
export const useTrack = (slug: string | null): UseQueryResult<TrackView> =>
  useReading(["track", slug], (client, reading) => client.track(slug ?? "", reading), { session: false, enabled: slug !== null });

/**
 * A lesson in the reading language: its Markdown, video link, quiz (without answers) and whether the learner has done it
 * (K2-4). Read with its `[[visual:]]` and `[[img:]]` markers kept (`embeds=1`, P25a): Learn draws them (visuals.tsx).
 * Open to anyone.
 */
export const useLesson = (slug: string): UseQueryResult<Lesson | null> =>
  useReading<Lesson | null>(
    ["lesson", slug],
    (client, reading) =>
      client.lesson(slug, { ...reading, embeds: true }).catch((error: unknown) => {
        // "None here" is an answer, not a failure: the page it gives (a chapter still to come) stays through a later check.
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
      }),
    { session: false },
  );

/**
 * One page's problems with the headings of their order: DSA, ML or Web Problems (core problem-families.ts), each read
 * alone. DSA's are many: `part` reads only the piece a page needs. Open to anyone.
 */
export const useProblemSet = (family: ProblemFamily, enabled = true, part?: ProblemPart): UseQueryResult<ProblemSet> =>
  useReading(part === undefined ? ["problems", family] : ["problems", family, part], (client, reading) => client.problemSet({ ...reading, family, part }), { session: false, enabled });

/** Every problem of the site, whichever page it is on, each with the learner's standing (K2-4), titled in the reading language: for what holds or names any of them (a list, an experience). Open to anyone. */
export const useProblems = (enabled = true): UseQueryResult<readonly ProblemSummary[]> => useReading(["problems"], (client, reading) => client.problems(reading), { session: false, enabled });

/**
 * One problem (K2-5) in the reading language: its statement, samples and starters, the editorial once it opens, and the
 * learner's standing. With its markers kept (`embeds=1`), as a lesson. Open to anyone. In a stage test (test-work.ts) it
 * is read through the attempt, and again once that is over: its editorial opens then.
 */
export function useProblem(slug: string): UseQueryResult<Problem> {
  const test = useTestWork();
  return useReading(
    test === null ? ["problem", slug] : ["stage-tests", "attempt", test.id, "problem", slug, test.over],
    (client, reading) => (test === null ? client.problem(slug, undefined, { ...reading, embeds: true }) : test.calls(client).problem(slug, { ...reading, embeds: true })),
    { session: false },
  );
}

/** Whose dry run: a problem's (its editorial's) or a lesson's. */
export interface VisualOwner {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
  /** How its docs are read, on a page that opens the text by a rule of its own (a past contest's editorials). Left out: its own address. */
  readonly read?: (client: PracticeClient, key: string) => Promise<VisualDoc>;
}

/**
 * One dry run's doc (P25a), read only when `enabled` (the player is near the screen). Keyed by its hash: a new hash is
 * a new doc, and a doc never changes under its hash, so it is read once and kept for the page's life. The API opens it
 * by the same lock as the text that names it (the editorial's, or the lesson's).
 */
export const useVisual = (owner: VisualOwner, key: string, hash: string, enabled: boolean): UseQueryResult<VisualDoc> =>
  useLearnQuery(["visual", owner.kind, owner.slug, key, hash], (client) => (owner.read !== undefined ? owner.read(client, key) : owner.kind === "problem" ? client.problemVisual(owner.slug, key) : client.lessonVisual(owner.slug, key)), { session: false, enabled, staleTime: Infinity });

/** What Sahayak has said to the learner about a problem, and the next hint with its cost (K2-5's hints); signed in only. */
export const useTutor = (slug: string, enabled = true): UseQueryResult<TutorHistory> => useLearnQuery(["prep", "tutor", slug], (client) => client.tutor(slug), { enabled });

/** The problem of the day and a month's calendar (`YYYY-MM`) up to today, with the learner's days off (K2-4). Open to anyone. */
/** Sahayak (K2-6): the learner's credits, what the site has on (the tutor, Plus), and what Sahayak said about a lesson. */
export const useCredits = (enabled = true): UseQueryResult<Credits> => useLearnQuery(["prep", "credits"], (client) => client.credits(), { enabled });
export const usePlus = (): UseQueryResult<PlusOverview> => useLearnQuery(["plus"], (client) => client.plus(), { session: false, staleTime: PAGE_FRESH });

/**
 * Whether Sahayak and the other AI parts are "Coming soon in paid plan"
 * (owner, 3 Dec 2026: the launch is free; tracker row 142t), as the API says
 * in `GET /plus` (`ai`). Only "on" opens them, and "off" is a site that turned
 * the tutor off; "soon", an API from before the field, a failed read and no
 * network all say soon, so nothing sells or spends credits by mistake. null
 * while it is read.
 */
export function useAiSoon(): boolean | null {
  const plus = usePlus();
  if (plus.data !== undefined) return plus.data.ai !== "on" && plus.data.ai !== "off";
  return plus.isPending && plus.fetchStatus !== "paused" ? null : true;
}

/** "Soon" on a way into Sahayak while AI is coming in the paid plan; `quiet` keeps it for a screen reader only (a narrow side bar). */
export function SoonTag({ quiet = false }: { readonly quiet?: boolean }) {
  const { t } = useLearn();
  // The space keeps it a word of its own in the control's name ("Ask Sahayak Soon"); a flex box draws none.
  return useAiSoon() === true ? (
    <>
      {" "}
      <span className={quiet ? "ln-sr" : "ln-soon"}>{t(AI.soon)}</span>
    </>
  ) : null;
}
export const useLessonTutor = (slug: string, enabled = true): UseQueryResult<LessonTutorHistory> => useLearnQuery(["prep", "lesson-tutor", slug], (client) => client.lessonTutor(slug), { enabled });

export const usePotd = (month: string | null): UseQueryResult<PotdView> => useLearnQuery(["potd", month], (client) => client.potd(month ?? undefined), { session: false });

/** The site's companies, to aim for. */
export const useCompanies = (enabled = true): UseQueryResult<readonly CompanyCard[]> => useLearnQuery(["companies"], (client) => client.companies(), { enabled });

/** Problems due for revision today, 15 at most, with what each grade would set (K2-3). */
export const useRevision = (enabled = true): UseQueryResult<Revision> => useLearnQuery(["revise"], (client) => client.revision(), { enabled });

/** The learner's lists of problems, bookmarks first. */
export const useLists = (): UseQueryResult<readonly ProblemList[]> => useLearnQuery(["lists"], (client) => client.lists());

/** The learner's notes on problems, lessons and topics, newest first. */
export const useNotes = (): UseQueryResult<readonly Note[]> => useLearnQuery(["notes"], (client) => client.notes());

/** A track's notes, module by module, to print; nothing is read without a track. */
export const useNoteBook = (track: string | null): UseQueryResult<NoteBook> => useLearnQuery(["note-book", track], (client) => client.noteBook(track ?? ""), { enabled: track !== null });

// --- TP1 (migrations 0099, 0100; docs/learn/launch/tp1/TP1-PLAN.md §3 S0b) ------------------------------------------

/** Learn's catalog: hubs, every course and sheet (list the `live` ones), the default course; in the reading language. Open. */
export const useCatalog = (lang?: CatalogCodeLang): UseQueryResult<CatalogIndex> =>
  useReading(["catalog", lang ?? null], (client, reading) => client.catalog({ ...reading, lang }), { session: false });

/** A hub's tabs and one roadmap's timeline (`roadmap`: a tab, else the first); nothing is read without a hub. Open. */
export const useHub = (slug: string | null, roadmap?: string, lang?: CatalogCodeLang): UseQueryResult<HubView> =>
  useReading(["catalog-hub", slug, roadmap ?? null, lang ?? null], (client, reading) => client.hub(slug ?? "", roadmap, { ...reading, lang }), { session: false, enabled: slug !== null });

/** A course's card, About, FAQ and sections (its items: `useTrack`); nothing is read without a course. Open. */
export const useCourseDetail = (slug: string | null): UseQueryResult<CourseDetail> =>
  useReading(["catalog-course", slug], (client, reading) => client.courseDetail(slug ?? "", reading), { session: false, enabled: slug !== null });

/** A chapter whose lesson is not published yet (LearnChapter.tsx), in a course or in none; signed in, with the learner's standing on its problems. Open. */
export const useChapter = (slug: string, course: string | null): UseQueryResult<ChapterView> =>
  useReading(["catalog-chapter", slug, course], (client, reading) => client.chapter(slug, { ...reading, ...(course === null ? {} : { course }) }), { session: false });

/**
 * A sheet's sections, sub-sections and items by level, with the learner's next; nothing is read without a sheet. Open.
 * `lang`: the learner's code language (their course's); else the sheet's own, else the default course's.
 */
export const useSheet = (slug: string | null, lang?: CatalogCodeLang): UseQueryResult<SheetView> =>
  useReading(["catalog-sheet", slug, lang ?? null], (client, reading) => client.sheet(slug ?? "", { ...reading, lang }), { session: false, enabled: slug !== null });

/** How long a search waits after the last key before it asks. */
export const SEARCH_DEBOUNCE_MS = 200;
/** How long an answer serves the same words again without asking: this visit's searches (a solve, or signing in or out, asks again). */
const SEARCH_FRESH = 5 * 60_000;
const SEARCH_KEPT = 30 * 60_000;

/** A value that follows `value` once it has not changed for `ms`. */
export function useDebounced<T>(value: T, ms: number): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);
  return settled;
}

/**
 * Learn's search (Ctrl/⌘+K): asked SEARCH_DEBOUNCE_MS after the last key, the last answer kept on show while the next
 * comes; nothing is asked for an empty query (the dialog then lists screens). A request for words no longer in the box
 * is given up (`signal`), so its answer never comes; an answer had is kept for the visit. Open.
 */
export function useSearch(q: string, types: readonly SearchType[] = []): UseQueryResult<SearchResults> {
  const { site, client, token } = useLearnData();
  const settled = useDebounced(q.trim(), SEARCH_DEBOUNCE_MS);
  return useQuery({
    queryKey: learnKey(site, "search", settled, types.join(","), token),
    queryFn: ({ signal }) => client.search(settled, types, undefined, { signal }),
    enabled: settled.length > 0,
    staleTime: SEARCH_FRESH,
    gcTime: SEARCH_KEPT,
    placeholderData: keepPreviousData,
  });
}

/** Learn's public counts, each null below the site's floor (never made up); kept 5 minutes. Open. */
export const useCounts = (): UseQueryResult<PublicCounts> => useLearnQuery(["counts"], (client) => client.counts(), { session: false, staleTime: 5 * 60_000 });

/** The dashboard's popular topics; kept 5 minutes. Open. */
export const useTopics = (): UseQueryResult<readonly PopularTopic[]> => useLearnQuery(["topics"], (client) => client.topics(), { session: false, staleTime: 5 * 60_000 });

/** The learner's progress: solved and available by level, and by subject (the donut); signed in only. */
export const useProgress = (): UseQueryResult<Progress> => useLearnQuery(["progress"], (client) => client.progress());

/** Other learners' accepted solutions of a problem (a page; `before` for the next); only once `enabled` (the tab is open). */
export const useSolutions = (slug: string, before?: string, enabled = true): UseQueryResult<PeerSolutionPage> =>
  useLearnQuery(["solutions", slug, before ?? null], (client) => client.solutions(slug, before === undefined ? {} : { before }), { session: false, enabled });

/** Like, dislike or take it back; the page's counts are read again after. */
export function useReaction(kind: "problem" | "lesson", slug: string): UseMutationResult<ReactionView, Error, -1 | 0 | 1> {
  const { site, client } = useLearnData();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (value: -1 | 0 | 1) => client.react(kind, slug, value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: learnKey(site, kind, slug) });
    },
  });
}

/** Check a predict-the-output answer; records nothing. */
export function usePredict(slug: string): UseMutationResult<PredictResult, Error, number> {
  const { client } = useLearnData();
  return useMutation({ mutationFn: (choice: number) => client.predict(slug, choice) });
}

// ---- TP1 L2a ----
/** The catalog as `useCatalog()` reads it (the same answer), only when `enabled`: the shell's check of a `?course=` (catalog-id.ts). */
export const useCatalogWhen = (enabled: boolean): UseQueryResult<CatalogIndex> =>
  useReading(["catalog", null], (client, reading) => client.catalog({ ...reading, lang: undefined }), { session: false, enabled });
// ---- end L2a ----
// ---- TP1 L2b ----
// ---- end L2b ----
// ---- TP1 L3 ----
/** The settings the shell forces (`?learn_full=1`, or a test's `launch`), null when the site's own apply. */
const ForcedConfigContext = createContext<LearnConfig | null>(null);
export const ForcedConfig = ForcedConfigContext.Provider;

/**
 * Read the site's `reading.hinglish` (learn-config, admin) into the reading-language store (text-lang.ts), and follow
 * it: off, every content read on the page asks for English and no switch shows. Returns whether Hinglish is on.
 * Taken in during the render (`primeReadingOn`), so a content read drawn after it asks in English the first time;
 * told to the rest of the page in an effect. Here, not in TextLang.tsx, so the shell can call it once without that chunk.
 */
export function useReadingGate(): boolean {
  // The shell's forced settings (`?learn_full=1`, launch mode; ForcedConfig) stand in for the site's for every
  // caller, so the shell, the lesson and the switch agree on one value, and nothing is read then.
  const forced = useContext(ForcedConfigContext);
  const read = useLearnConfig(forced === null);
  const on = readingOn(forced ?? read.config);
  primeReadingOn(on);
  useEffect(() => setReadingOn(on), [on]);
  return on;
}
// ---- end L3 ----
// ---- TP1 L4b ----
// ---- end L4b ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
/**
 * Learn's search as useSearch, with the titles asked in the reading language (`?textLang=`, part of the key): a
 * course, lesson or problem with a title in it comes in it, each such hit saying which language it came in.
 */
export function useSearchIn(q: string, types: readonly SearchType[] = []): UseQueryResult<SearchResults> {
  const { site, client, token } = useLearnData();
  const { textLang } = useTextLang();
  const settled = useDebounced(q.trim(), SEARCH_DEBOUNCE_MS);
  return useQuery({
    queryKey: learnKey(site, "search", settled, types.join(","), textLang, token),
    queryFn: ({ signal }) => client.search(settled, types, undefined, { textLang, signal }),
    enabled: settled.length > 0,
    staleTime: SEARCH_FRESH,
    gcTime: SEARCH_KEPT,
    placeholderData: keepPreviousData,
  });
}
// ---- end L5b ----

/** Whether the browser says it is online, kept up to date. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

/** A query that waits for the network: react-query pauses it while offline instead of failing. */
export const waitingForNetwork = (query: Pick<UseQueryResult, "isPending" | "fetchStatus">): boolean => query.isPending && query.fetchStatus === "paused";

/* ---------------- the states, from the kit ---------------- */

/** Loading: the page's shape and, in words, that it is on its way. */
export function Loading({ shape = "list", children }: { readonly shape?: SkeletonShape; readonly children?: ReactNode }) {
  const { t } = useLearn();
  return (
    <Skeleton label={t(D.loading)} shape={shape}>
      {children}
    </Skeleton>
  );
}

/** A failed read: what happened, that nothing is lost, try again, and a reference to quote. */
export function Failed({ error, onRetry, retrying = false, headingLevel = 2 }: { readonly error: unknown; readonly onRetry: () => void; readonly retrying?: boolean; readonly headingLevel?: 2 | 3 }) {
  const { t } = useLearn();
  // A 404 may be one thing missing (a problem) or the whole site: the site's own address says which.
  const site = useSite(error instanceof ApiError && error.status === 404);
  if (isNotFound(site.error)) return <Empty title={t(D.siteMissingTitle)} body={t(D.siteMissingBody)} headingLevel={headingLevel} />;
  const check = isSecurityCheck(error);
  const reference = error instanceof ApiError ? `${error.code} · ${error.status}` : "network";
  return (
    <ErrorState
      title={t(check ? D.checkTitle : D.failedTitle)}
      body={t(check ? D.checkBody : D.failedBody)}
      retryLabel={t(check ? D.reload : D.retry)}
      onRetry={check ? reloadPage : onRetry}
      retrying={retrying}
      reference={`${t(D.reference)}: ${reference}`}
      headingLevel={headingLevel}
    />
  );
}

/** Offline: a banner over what is already on the page, or a wait where nothing has loaded yet. */
export function Offline({ waiting = false }: { readonly waiting?: boolean }) {
  const { t } = useLearn();
  return <OfflineBanner title={t(D.offlineTitle)}>{waiting ? t(D.offlineWait) : t(D.offlineBody)}</OfflineBanner>;
}

/** The screen this page is, as a "go back to" for signing in: from the address, checked by `safeNext`. */
export function hereAsNext(site: string): string | null {
  const base = `/practice/${site}/`;
  const path = window.location.pathname;
  return path.startsWith(base) ? safeNext(path.slice(base.length).replace(/\/+$/, "")) : null;
}

/** Signed out: Learn's own sign-in (K2-2), which comes back to this screen; the session is the practice site's. */
export function SignedOut({ title, headingLevel = 2 }: { readonly title?: string; readonly headingLevel?: 2 | 3 }) {
  const { t, site } = useLearn();
  const next = hereAsNext(site);
  return (
    <Empty
      title={title ?? t(D.signedOutTitle)}
      body={t(D.signedOutBody)}
      headingLevel={headingLevel}
      action={
        <ScreenLink to={next === null || next === "aaj" ? "signin" : `signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-pri">
          {t(D.signIn)}
        </ScreenLink>
      }
    />
  );
}
