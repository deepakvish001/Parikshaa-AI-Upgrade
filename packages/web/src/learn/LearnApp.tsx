import { Suspense, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { optional } from "./optional.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CalendarCheck, Ellipsis, Focus, FolderTree, GraduationCap, House, LogOut, MailWarning, Menu as MenuIcon, Moon, PanelLeftClose, PanelLeftOpen, Sun, Trophy, X } from "lucide-react";
import { EDGE_FADE, moreEdges } from "@parikshaa/brand/edges";
import { Empty, PHONE_QUERY, useMedia } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { Broken } from "../Broken.tsx";
import { useLook } from "../look.ts";
import { followLink } from "../practice/client.ts";
import { roundProblemOf } from "../practice/contest-path.ts";
import { LearnProvider, ScreenLink, useLearn, type LearnState, type Notice, type SahayakAbout } from "./context.tsx";
import { DEFAULT_LEARN_CONFIG, FAMILY_SCREEN, familyOf, LEARN_FEATURE_IDS, type LearnConfig, type LearnFeatureId } from "@parikshaa/core/browser";
import { ForcedConfig, LearnDataProvider, learnKey, Loading, safeNext, SignedOut, SoonTag, useLearnConfig, useLearnData, useMe, useReadingGate, useSettings, useSignInOptions } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { CodeXml, Search, Sparkles } from "./icons.tsx";
import { Placeholder } from "./placeholder.tsx";
import { LegalLinks } from "./legal-links.tsx";
import { MarkP } from "@parikshaa/brand/react";
import { Name } from "./logo.tsx";
import { MOVED } from "./address.ts";
import { FoldersContext, FoldersPane, type FoldersHead } from "./side-folders.tsx";
import { FORGOT, isRecoverPath, RESET } from "./reset-link.ts";
import { screenOn } from "./screen-on.ts";
import { useSignOut } from "./sign-out.tsx";
import { BattleStage, lanePage, LabWork, ProjectWork, RoundWorkspace, TestWorkspace } from "./lane-pages.tsx";
import { ShellSlot } from "./lane-slots.tsx";
import { useCourseIdValid } from "./catalog-id.ts";
import { courseFromAddress, FULL_CONFIG, homeOf, LAUNCH_HOME, launchRoute, launchShows, learnFullOn, placeQuery, routeSetting } from "./launch.ts";
import { dropScreenEarly } from "./early.ts";
import { CHUNKS, fromChunk } from "./screen-chunks.tsx";
import { NewCount, useNews } from "./news.tsx";
import { BATTLE_ROUTE, EDITORIAL_ROUTE, LAB_ROUTE, LANE_ROUTE, LEARN_GROUPS, navScreens, opensAt, PROJECT_WORK_ROUTE, ROUND_WORK_ROUTE, screenById, screenOfRoute, SUB_ROUTE, tabOf, TEST_WORK_ROUTE, type LearnScreen, type Tri } from "./screens.ts";
import { A, AI, D, fill, T, useLearnLang } from "./text.ts";
import { TopStreak } from "./top-streak.tsx";
import "./learn.css";

// Screens with more to them than the day come in chunks of their own (K2-2), so Aaj stays light. screen-chunks.tsx
// fetches them: the address's with the shell, a link's when the pointer comes to it.
// Aaj, the learner's own day, is the full app's (launch mode's Aaj is the course's, LaunchToday): off the shell's chunk.
const AajBody = fromChunk(CHUNKS.aaj, (m) => m.AajBody);
const AccountPage = fromChunk(CHUNKS.account, (m) => m.AccountPage);
const ForgotPage = fromChunk(CHUNKS.reset, (m) => m.ForgotPage);
const ResetPage = fromChunk(CHUNKS.reset, (m) => m.ResetPage);
const Onboarding = fromChunk(CHUNKS.plan, (m) => m.Onboarding);
// Revision (K2-3), on its own; lists and notes are a lane's (lane-pages.tsx).
const Revision = fromChunk(CHUNKS.revise, (m) => m.Revision);
// The sheet, a lesson, the problems and the problem of the day (K2-4): a chunk each.
const Sheet = fromChunk(CHUNKS.sheet, (m) => m.Sheet);
const LessonReader = fromChunk(CHUNKS.lesson, (m) => m.LessonReader);
const Problems = fromChunk(CHUNKS.problems, (m) => m.Problems);
const Potd = fromChunk(CHUNKS.potd, (m) => m.Potd);
// A problem's workspace (K2-5): a focus screen of its own; the code editor is a further chunk it loads.
const Workspace = fromChunk(CHUNKS.workspace, (m) => m.Workspace);
// A problem's editorial on a page of its own (lane 2F), in the shell; the workspace's tab loads its short form from the same chunk.
const EditorialPage = fromChunk(CHUNKS.editorial, (m) => m.EditorialPage);
// The courses (courses.ts): the Courses page and a course's page, one chunk; Aaj in launch mode its own (TP1 S0c).
const Courses = fromChunk(CHUNKS.course, (m) => m.Courses);
// Learn's announcement (migration 0098): the quiet line above the page, with its CSS; nothing shows until it comes.
/** What friends in Battles want of the learner, over every page. */
const BattleBell = optional(() => import("./battles/Bell.tsx").then((m) => ({ default: m.Bell })));
const LearnBanner = optional(() => import("./LearnBanner.tsx").then((m) => ({ default: m.LearnBanner })));
const Course = fromChunk(CHUNKS.course, (m) => m.Course);
const LaunchToday = fromChunk(CHUNKS.today, (m) => m.LaunchToday);
// A screen marked "Soon" (rare, so off the shell's chunk): with the courses, where its way home usually leads.
const SoonPage = fromChunk(CHUNKS.course, (m) => m.SoonPage);
// Sahayak's panel (K2-6): its own chunk, loaded when the pane first opens.
const SahayakPanel = lazy(() => import("./LearnSahayak.tsx").then((m) => ({ default: m.SahayakPanel })));
// Roadmaps (TP1): the hub, the timeline of a roadmap's steps and their cards (LearnHub.tsx; lane L2a).
const Hub = fromChunk(CHUNKS.hub, (m) => m.Hub);
// Search (Ctrl+K; lane L5b): its own chunk, loaded when it first opens.
const MailOff = lazy(() => import("./LearnMailOff.tsx").then((m) => ({ default: m.MailOff })));
const SearchDialog = lazy(() => import("./search.tsx").then((m) => ({ default: m.SearchDialog })));
// ---- TP1 L2a ----
// ---- end L2a ----
// ---- TP1 L2b ----
// ---- end L2b ----
// ---- TP1 L3 ----
// ---- end L3 ----
// ---- TP1 L4b ----
// ---- end L4b ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
// Search's chunk (and its CSS) is fetched once the page is idle and online, so the browser holds it and the service
// worker keeps it: Ctrl+K opened first while offline then opens (pages only, with its offline line) instead of
// failing to load. Built app only.
if (import.meta.env.PROD && typeof window !== "undefined" && navigator.onLine) {
  const loadSearch = () => void import("./search.tsx").catch(() => undefined);
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(loadSearch, { timeout: 5_000 });
  else window.setTimeout(loadSearch, 2_000);
}
// ---- end L5b ----
const LAZY: Readonly<Record<string, () => ReactNode>> = {
  revision: () => <Revision />,
  sheet: () => <Sheet track={null} />,
  practice: () => <Problems />,
  ml: () => <Problems page="ml" />,
  web: () => <Problems page="web" />,
  fde: () => <Problems page="fde" />,
  lld: () => <Problems page="lld" />,
  hld: () => <Problems page="hld" />,
  sql: () => <Problems page="sql" />,
  potd: () => <Potd />,
  roadmap: () => <Hub hub={null} />,
};

/**
 * Learn v2's shell (tracker row 139, K1-3; DESIGN-SYSTEM §7 "Learner shell"),
 * shown on a practice site only where the flag `learn_v2` is on (flag.ts).
 * Ported from the mock's shell (docs/learn/mock-v3/app/src/ui/shell.tsx):
 *
 * - a side bar the height of the window: the main screens, "More" (folds away) and the three at the foot; small (each
 *   name under its icon) at 1180 px and below, or by the button at the top bar's start or Ctrl+\;
 * - a top bar with that button, search, the theme, the learner's menu and
 *   the Sahayak button; Sahayak opens as a pane that pushes the page (while AI
 *   comes with the paid plan, every way into it says "Soon" and the pane says
 *   so: LearnSahayak.tsx);
 * - on a phone (860 px and below) five tabs at the bottom instead of the side bar;
 * - Ctrl+K to search the screens and go to one.
 *
 * Every screen has its address (/practice/<site>/<id>). Aaj shows the mock's
 * Aaj A on the learner's own day (K2-1, through data.tsx: the practice site's
 * client and session); Mera plan the learner's plan (K2-2); Revision, Meri
 * lists and Notes the learner's own (K2-3); the DSA sheet (`sheet`,
 * `sheet/<track>`), a lesson (`lessons/<slug>`), Abhyas (the problems
 * bank) and the problem of the day with its calendar, on the site's content
 * with the learner's standing (K2-4); a problem (`problems/<slug>`) opens its
 * workspace, a focus screen without the side bar (K2-5), and its editorial
 * (`problems/<slug>/editorial`) is a page of its own in the shell
 * (LearnEditorial.tsx; lane 2F); aptitude (`aptitude`,
 * `aptitude/<topic>`, `aptitude/misses`) on the site's choice questions (K2-8); the others a
 * placeholder until their Kadam 2 slice. Signing in and up and onboarding
 * (K2-2) are pages of their own, without the side bar ("bare", as in the
 * mock). The side bar names the signed-in learner, or offers the way to sign in.
 *
 * Learn's words are English only (text.ts; owner, 3 Dec 2026): no language
 * in the menu, and the app's language (i18n.tsx) does not reach Learn: the
 * page keeps `lang="en"`.
 *
 * Courses (`courses`) is the Courses page and `course/<course>` a course's
 * page (courses.ts), under Courses in the side bar, the tabs and the crumbs.
 * The site's Learn settings (launch.ts, `GET …/learn-config`; `?learn_full=1`
 * shows everything on a device) decide which screens the side bar, the phone's
 * tabs, the "Aur" sheet and Ctrl+K offer, in what order, and which say "Soon".
 * Their default is launch mode: Aaj, Courses and Contests (the phone's tabs
 * Aaj, Courses and Sahayak, Contests in the menu's sheet); Aaj shows the
 * course this device follows, and a hidden screen's address opens the
 * Courses page in its place. An address Learn does not have says so in
 * either mode.
 */

const THEME_KEY = "parikshaa.learn.theme";
const NARROW_QUERY = "(max-width: 1180px)";
const FOCUS_KEY = "parikshaa.learn.focus";
const SIDE_KEY = "parikshaa.learn.side";

/**
 * Learn is dark unless the learner chose paper (DESIGN-SYSTEM §3); the brand's tokens follow `data-theme`, and Learn's
 * look is on the page while Learn is (look.ts, brand/src/look.css).
 */
function useLearnTheme(): ["dark" | "light", (theme: "dark" | "light") => void] {
  const [theme, setThemeState] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    return () => root.removeAttribute("data-theme");
  }, [theme]);
  useLook();
  const setTheme = useCallback((next: "dark" | "light") => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Kept for this page only.
    }
  }, []);
  return [theme, setTheme];
}

/** The pages shown without the side bar: signing in and up, a forgotten password's two, and onboarding. */
export const BARE = ["signin", "signup", FORGOT, RESET, "onboarding"] as const;
const BARE_TITLES: ReadonlyMap<string, Tri> = new Map<string, Tri>([["signin", T.tabSignin], ["signup", T.tabSignup], [FORGOT, T.tabForgot], [RESET, T.tabReset], ["onboarding", T.tabOnboarding]]);
export type BareRoute = (typeof BARE)[number];
/** A stage test's problem is one too: null for its editorial, which the shell shows. */
const testWorkOf = (route: string | null): RegExpExecArray | null => {
  const work = route === null ? null : TEST_WORK_ROUTE.exec(route);
  return work === null || work[3] !== undefined ? null : work;
};
/** Where a mail's "stop these" link lands (LearnMailOff.tsx). */
const MAIL_OFF = "reminders";
const isBare = (route: string | null): route is BareRoute => BARE.some((id) => id === route);
/** A problem's workspace is a focus screen (DESIGN-SYSTEM §7): its own bar and panes, no side bar (K2-5). */
const FOCUS = /^problems\/([a-z0-9][a-z0-9-]{0,120})$/;

/** A page's box is new with its address, but not between Achievements' tabs: the arrow keys that move there keep their place. */
const pageOf = (route: string | null): string => (route === null ? "none" : /^achievements(\/|$)/.test(route) ? "achievements" : route);

/**
 * Addresses Learn had elsewhere before, and those of the site before it (gone 1 Jan 2027), so an old link or mail still
 * opens what it was for: what coins buy, the leaderboard, and the pages with another name then.
 */
const SPEND = "achievements/rewards/coins";
const NEW_PLACE: Readonly<Partial<Record<string, string>>> = { store: SPEND, coins: SPEND, "achievements/leaderboard": "leaderboard", home: "aaj", problems: "practice", tracks: "courses", revise: "revision", rating: "leaderboard", plus: "pricing" };
/** A profile's address then: `u/<username>`. */
const OLD_PROFILE = /^u\/([a-z0-9][a-z0-9-]{0,120})$/;
/** The screen an address shows: "aaj" for the site's root, null for one Learn does not have. */
export function routeOf(site: string, pathname: string): string | null {
  const base = `/practice/${site}`;
  if (pathname !== base && !pathname.startsWith(`${base}/`)) return null;
  const rest = pathname.slice(base.length).replace(/^\/+|\/+$/g, "");
  if (rest === "") return "aaj";
  const moved = NEW_PLACE[rest];
  if (moved !== undefined) return moved;
  const person = OLD_PROFILE.exec(rest);
  if (person !== null) return `profile/${person[1]}`;
  if (SUB_ROUTE.test(rest) || EDITORIAL_ROUTE.test(rest) || LANE_ROUTE.test(rest) || TEST_WORK_ROUTE.test(rest)) return rest;
  return screenById(rest) === undefined && !isBare(rest) && rest !== MAIL_OFF ? null : rest;
}

/**
 * `launch` decides for tests: true the default settings (launch mode), false the full app. Left out, this device's
 * `learn_full` choice and the site's Learn settings do (launch.ts, `GET …/learn-config`). `features`, when given, are the
 * only features on for a test, over `launch`'s settings. `older`: opened for a forgotten password alone, on a site that shows the older
 * pages (PracticeRoot.tsx): every other address is theirs, by a load.
 */
export function LearnApp({ site, launch, features = [], older = false }: { readonly site: string; readonly launch?: boolean; readonly features?: readonly LearnFeatureId[]; readonly older?: boolean }) {
  const [forced] = useState<LearnConfig | null>(() => {
    if (launch === undefined) return learnFullOn(window.location.search, deviceStore()) ? FULL_CONFIG : null;
    const base = launch ? DEFAULT_LEARN_CONFIG : FULL_CONFIG;
    return features.length === 0 ? base : { ...base, features: Object.fromEntries(LEARN_FEATURE_IDS.map((id) => [id, features.includes(id)])) as LearnConfig["features"] };
  });
  return (
    <LearnDataProvider site={site}>
      <ForcedConfig value={forced}>
        <Shell site={site} forced={forced} older={older} />
      </ForcedConfig>
    </LearnDataProvider>
  );
}

/**
 * Where Learn opens: a failed Google sign-in goes back to signing in (with
 * why), and a Google sign-in that set out from another screen comes back to it. The old addresses of the coin pages and
 * of the leaderboard become the new pages'.
 */
function openingPath(site: string, arrived: ReturnType<typeof useLearnData>["arrived"], signedIn: boolean): string {
  const { pathname } = window.location;
  const here = routeOf(site, pathname);
  // A problem of a practice contest, at the address it had on the older site.
  const round = roundProblemOf(site, pathname, window.location.search);
  const moved = round ?? (here !== null && here !== "aaj" && pathname.replace(/\/+$/, "") !== `/practice/${site}/${here}` ? here : null);
  const to = arrived.signinError !== null && !signedIn ? "signin" : (arrived.next ?? moved);
  if (to !== null) window.history.replaceState(null, "", `/practice/${site}/${to}${window.location.search}`);
  return window.location.pathname;
}

/**
 * A problem's workspace, with the way back: where the learner came from; opened straight from a link in a course
 * (`?course=`), that course, checked against the site's catalog (`useCourseIdValid`, TP1 L2a: it reads Learn's data,
 * so it lives inside the provider), else the home screen.
 */
function FocusWorkspace({ slug, from, launch, ai, setAi }: { readonly slug: string; readonly from: string | null; readonly launch: boolean; readonly ai: boolean; readonly setAi: (open: boolean) => void }) {
  const [inCourse] = useState(courseFromAddress);
  const inCourseOk = useCourseIdValid(inCourse);
  const back = from ?? (inCourseOk && inCourse !== null ? `course/${inCourse}` : launch ? LAUNCH_HOME : FAMILY_SCREEN[familyOf(slug)]);
  return <Workspace slug={slug} more={<FocusMore />} back={back} ai={ai} setAi={setAi} />;
}

function Shell({ site, forced, older }: { readonly site: string; readonly forced: LearnConfig | null; readonly older: boolean }) {
  const { lang, t } = useLearnLang();
  const [theme, setTheme] = useLearnTheme();
  const { signedIn, arrived, client, forget } = useLearnData();
  const queryClient = useQueryClient();
  const read = useLearnConfig(forced === null);
  // The site's `reading.hinglish`, read once for the whole page: off, every content read asks for English and no switch shows (TP1 L3).
  useReadingGate();
  const config = forced ?? read.config;
  const settled = forced !== null || read.settled;
  const launch = config.launch;
  const nav = useMemo(() => navScreens(config), [config]);
  const [path, setPath] = useState(() => openingPath(site, arrived, signedIn));
  const asked = routeOf(site, path);
  // The settings show the home screen in place of a screen they hide, and the address says so (no step left behind);
  // until they are read, a screen the default hides waits (`waiting`) rather than being sent home.
  const waiting = !settled && asked !== null && !launchShows(asked, config);
  const route = settled ? launchRoute(asked, config) : asked;
  useEffect(() => {
    if (!settled || route === asked || route === null) return;
    // What the hidden screen would have read was asked for with the settings (early.ts): nobody will take it.
    dropScreenEarly();
    window.history.replaceState(null, "", `/practice/${site}/${route}${window.location.search}`);
    setPath(window.location.pathname);
  }, [route, asked, site, settled]);
  const [notice, setNotice] = useState<Notice | null>(() => (arrived.signinError !== null && !signedIn ? { tone: "error", text: t(D.googleFailed) } : null));
  // A confirmation link: followed as it is opened, and the outcome said. It confirms the account signed in to, so where
  // nobody is (the mail on a phone) it waits on this tab, and is followed again once somebody signs in.
  const linkOpened = useRef(arrived.verify !== null);
  useEffect(() => {
    if (!linkOpened.current && !signedIn) return;
    let here = true;
    const toSignIn = () => {
      go("signin", true);
      setNotice({ tone: "info", text: t(D.confirmSignIn) });
    };
    void followLink(site, client).then((said) => {
      if (!here || said === null) return;
      linkOpened.current = false;
      if (said === "sign_in") {
        // A session kept here that the server does not know is none.
        if (signedIn) forget();
        return toSignIn();
      }
      if (said === "other") return setNotice({ tone: "info", text: t(D.confirmOther), signOut: toSignIn });
      setNotice(said === "confirmed" ? { tone: "ok", text: t(D.verified) } : { tone: "error", text: t(said === "bad" ? D.verifyFailed : D.confirmLater) });
      // The learner's address is confirmed now: what this page read of them before is not true any more.
      if (said === "confirmed") void queryClient.invalidateQueries({ queryKey: learnKey(site, "me") });
    });
    return () => {
      here = false;
    };
    // By the session alone: another learner is another client.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client]);
  const phone = useMedia(PHONE_QUERY);
  const narrow = useMedia(NARROW_QUERY);
  // The side bar small (icons over their names) or whole. A wide screen's choice is kept on this device; a narrow one starts small.
  const [small, setSmall] = useState(() => {
    try {
      return { wide: deviceStore()?.getItem(SIDE_KEY) === "small", narrow: true };
    } catch {
      return { wide: false, narrow: true };
    }
  });
  const [quiet, setQuiet] = useState(() => {
    try {
      return deviceStore()?.getItem(FOCUS_KEY) === "1";
    } catch {
      return false;
    }
  });
  const mini = !phone && (narrow ? small.narrow : small.wide);
  const flipSide = useCallback(() => {
    if (!narrow) deviceStore()?.setItem(SIDE_KEY, small.wide ? "whole" : "small");
    setSmall((was) => (narrow ? { ...was, narrow: !was.narrow } : { ...was, wide: !was.wide }));
  }, [narrow, small.wide]);
  // A page's folders in place of the menu (side-folders.tsx), until the learner asks for the menu back; another page starts with its folders.
  const [folders, setFolders] = useState<FoldersHead | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [menuOver, setMenuOver] = useState(false);
  const has = folders !== null;
  useEffect(() => setMenuOver(false), [has]);
  const drilled = has && folders?.shut !== true && !phone && !quiet && !mini && !menuOver;
  const slot = useMemo(() => ({ host: drilled ? host : null, setHead: setFolders, phone: phone || quiet || mini }), [drilled, host, phone, quiet, mini]);
  const [aiAsked, setAi] = useState(false);
  // While a set's paper is open there is no Sahayak anywhere in the shell: it is closed, and its ways in go.
  const [held, setHeld] = useState(false);
  const holding = useRef(0);
  const holdSahayak = useCallback((hold: boolean) => {
    // Counted: a lesson may have two quizzes open under it.
    holding.current += hold ? 1 : -1;
    setHeld(holding.current > 0);
    if (hold) setAi(false);
  }, []);
  const ai = aiAsked && !held;
  // What Sahayak is about: what opened it ("Fail kyun?" on Aaj), else the screen's own subject (a lesson).
  const [about, setAbout] = useState<SahayakAbout | null>(null);
  const [here, setHere] = useState<SahayakAbout | null>(null);
  const [search, setSearch] = useState(false);
  const [more, setMore] = useState(false);
  const main = useRef<HTMLElement>(null);
  const moved = useRef(false);
  // The screen the learner came from, for a focus screen's "back" (K2-5).
  const [from, setFrom] = useState<string | null>(null);

  const go = useCallback(
    (id: string, replace = false) => {
      const url = `/practice/${site}/${id}`;
      if (older && !isRecoverPath(site, url)) return window.location.assign(id === "aaj" ? `/practice/${site}/home` : url);
      const was = routeOf(site, window.location.pathname);
      // With its sheet and course: a lesson read in a course (`?course=`) is gone back to in that course; the staff flags stay behind.
      // Not from a problem nor its editorial: the workspace's "back" skips the editorial a learner went to and came back from.
      if (was !== null && !was.startsWith("problems/") && !isBare(was)) setFrom(was + placeQuery(window.location.search));
      if (`${window.location.pathname}${window.location.search}` !== url) window.history[replace ? "replaceState" : "pushState"](null, "", url);
      moved.current = true;
      setAbout(null);
      setMore(false);
      // A redirect says nothing of its own: what was just said (an email was sent) stays for the page it leads to.
      if (!replace) setNotice(null);
      setPath(window.location.pathname);
      window.dispatchEvent(new Event(MOVED));
      window.scrollTo(0, 0);
    },
    [site, older],
  );
  useEffect(() => {
    const back = () => {
      setAbout(null);
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  // After a move within the shell, the new page's content has the focus, as a page load would give it.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    // Unless the new page gave it to a part of its own already (its box is new with the address): that is the better place.
    if (main.current?.querySelector(".ln-page")?.contains(document.activeElement) !== true) main.current?.focus({ preventScroll: true });
  }, [path]);

  // A page's own name (`setTitle`: a course's page names its course), for this address only; and the screen it is under, where it says one.
  const [named, setNamed] = useState<{ readonly path: string; readonly title: string; readonly under?: string } | null>(null);
  const setTitle = useCallback((title: string | null, under?: string) => setNamed(title === null ? null : { path: window.location.pathname, title, ...(under === undefined ? {} : { under }) }), []);
  const own = screenOfRoute(route);
  const over = named?.path === path && named.under !== undefined ? screenById(named.under) : undefined;
  const screen = own === undefined || over === undefined ? own : { ...own, group: over.group, under: over.id };
  // The side bar and the tabs mark the screen a sub-page belongs to (`sheet/<track>` is the sheet's; a course's page is under Courses).
  const place = screen?.under ?? screen?.id ?? route;
  const title = named !== null && named.path === path ? named.title : t(screen?.title ?? BARE_TITLES.get(route ?? "") ?? T.notHereTitle);
  useEffect(() => {
    document.title = `${title} · Parikshaa Learn`;
  }, [title]);

  // Ctrl+K search, Ctrl+J Sahayak, Ctrl+\ the narrow side bar (DESIGN-SYSTEM §9); Cmd on a Mac.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "k") {
        event.preventDefault();
        setSearch((open) => !open);
      } else if (key === "j") {
        event.preventDefault();
        if (holding.current === 0) setAi((open) => !open);
      } else if (key === "\\") {
        event.preventDefault();
        flipSide();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipSide]);

  const state = useMemo<LearnState>(
    () => ({ site, lang, t, theme, setTheme, launch, href: (id) => `/practice/${site}/${id}`, go,
      openSahayak: (next?: SahayakAbout) => {
        if (holding.current > 0) return setNotice({ tone: "info", text: t(T.aiHeld) });
        setAbout(next ?? null);
        setAi(true);
      },
      holdSahayak,
      setHere,
      notify: setNotice,
      setTitle,
    }),
    [site, lang, t, theme, setTheme, launch, go, setTitle, holdSahayak],
  );
  // A page under another (a course, a lesson, an address below a screen) says where it is.
  // Settings' and Achievements' parts are side by side under one heading: their own list leads between them.
  // Every prep, and a new one, are pages the side bar's My Prep opens as they are; a page of folders (folder-page.tsx) has
  // its own line of where it is.
  const below =
    screen !== undefined && !TABBED.has(screen.id) && route !== "plan/all" && route !== "plan/ask" && !FOLDERS.has(own?.id ?? "") && (screen.under !== undefined || (route !== null && route !== screen.id));
  // Focus: the menus go, and the learner's plan (else their day) is what is left; the device remembers.
  const focusOn = (on: boolean) => {
    setQuiet(on);
    deviceStore()?.setItem(FOCUS_KEY, on ? "1" : "0");
    if (on && place !== "plan" && place !== "aaj") go(launchShows("plan", config) ? "plan" : homeOf(config));
  };
  const toggle = held ? {} : { toggleAi: () => setAi((open) => !open) };
  const noticeLine = <NoticeLine notice={notice} onDismiss={() => setNotice(null)} />;

  // Ctrl+K opens the same search on a problem's focus screen as in the shell.
  const searchDialog = search ? (
    <Broken
      quiet
      onLost={() => {
        setSearch(false);
        setNotice({ tone: "error", text: t(D.lostPart) });
      }}
    >
      <Suspense fallback={null}>
        <SearchDialog nav={nav} onClose={() => setSearch(false)} />
      </Suspense>
    </Broken>
  ) : null;

  const focus = route === null ? null : FOCUS.exec(route);
  const work = testWorkOf(route);
  const project = route === null || !config.features.projects ? null : PROJECT_WORK_ROUTE.exec(route);
  const lab = route === null ? null : LAB_ROUTE.exec(route);
  const round = route === null ? null : ROUND_WORK_ROUTE.exec(route);
  const battle = route !== null && screenOn(config, "battles") && BATTLE_ROUTE.test(route);
  // A friend's challenge comes over any page but a battle, a timed test and a project's run.
  const bell =
    signedIn && screenOn(config, "battles") ? (
      <Suspense fallback={null}>
        <BattleBell quiet={work !== null || project !== null || round !== null || battle} />
      </Suspense>
    ) : null;
  if (focus !== null || work !== null || project !== null || lab !== null || round !== null || battle) {
    return (
      <LearnProvider value={state}>
        <div className="ln-app ln-focus" lang="en">
          <a
            className="ln-skip"
            href="#ln-main"
            onClick={(event) => {
              event.preventDefault();
              main.current?.focus();
            }}
          >
            {t(T.skip)}
          </a>
          <main id="ln-main" ref={main} tabIndex={-1} className="ln-focus-main">
            {noticeLine}
            <Broken at={path}>
              <Suspense fallback={<Loading shape="workspace" />}>
                {battle ? (
                  <BattleStage key={route} at={route.slice("battles/".length)} more={<FocusMore />} />
                ) : project !== null ? (
                  <ProjectWork key={project[1]} id={project[1]!} more={<FocusMore />} />
                ) : round !== null ? (
                  <RoundWorkspace key={`${round[1]} ${round[2]}`} contest={round[1]!} problem={round[2]!} more={<FocusMore />} />
                ) : lab !== null ? (
                  <LabWork key={lab[1]} slug={lab[1]!} more={<FocusMore />} />
                ) : work !== null ? (
                  <TestWorkspace key={`${work[1]} ${work[2]}`} attempt={work[1]!} slug={work[2]!} more={<FocusMore />} />
                ) : (
                  <FocusWorkspace key={focus![1]} slug={focus![1]!} from={from} launch={launch} ai={ai} setAi={setAi} />
                )}
              </Suspense>
            </Broken>
          </main>
          {searchDialog}
          {bell}
        </div>
      </LearnProvider>
    );
  }

  if (isBare(route)) {
    return (
      <LearnProvider value={state}>
        <div className="ln-app ln-bare" lang="en">
          <a
            className="ln-skip"
            href="#ln-main"
            onClick={(event) => {
              event.preventDefault();
              main.current?.focus();
            }}
          >
            {t(T.skip)}
          </a>
          <header className="ln-bare-top">
            <ScreenLink to="aaj" className="ln-top-logo" label={t(T.home)}>
              <Name />
            </ScreenLink>
            <span className="ln-grow" />
            {route === "signin" || route === "signup" ? <OtherWay to={route === "signin" ? "signup" : "signin"} /> : null}
            <ThemeButton />
          </header>
          <main id="ln-main" ref={main} tabIndex={-1} className="ln-bare-main">
            {noticeLine}
            <Broken at={path}>
              <Suspense fallback={<Loading />}>{route === "onboarding" ? <Onboarding /> : route === FORGOT ? <ForgotPage /> : route === RESET ? <ResetPage /> : <AccountPage mode={route} />}</Suspense>
            </Broken>
          </main>
        </div>
      </LearnProvider>
    );
  }

  return (
    <LearnProvider value={state}>
      <div className={`ln-app${quiet ? " ln-is-quiet" : ""}${mini ? " ln-is-mini" : ""}${phone ? " ln-is-phone" : ""}${ai ? " ln-ai-open" : ""}${drilled ? " ln-has-folders" : ""}`} lang="en">
        <a
          className="ln-skip"
          href="#ln-main"
          onClick={(event) => {
            event.preventDefault();
            main.current?.focus();
          }}
        >
          {t(T.skip)}
        </a>
        {phone || quiet ? null : <SideNav route={place} nav={nav} mini={mini} folders={folders} drilled={drilled} setDrilled={(on) => setMenuOver(!on)} setHost={setHost} />}
        <TopBar phone={phone} quiet={quiet} setQuiet={focusOn} mini={mini} flipSide={flipSide} ai={ai} {...toggle} openMore={() => setMore(true)} openSearch={() => setSearch(true)} />
        <div className="ln-col">
          <FoldersContext value={slot}>
          <main id="ln-main" ref={main} tabIndex={-1} className="ln-main">
            <div className="ln-page" key={pageOf(route)}>
              {noticeLine}
              {below ? <Crumbs screen={screen} title={title} /> : null}
              <AdultBanner />
              <VerifyBanner />
              <ShellSlot />
              <Suspense fallback={null}>
                <LearnBanner />
              </Suspense>
              <Broken at={path}>{waiting ? <Loading /> : <Page route={route} path={path} config={config} />}</Broken>
            </div>
          </main>
          </FoldersContext>
          {route === "ide" ? null : <PageFoot />}
        </div>
        {ai ? <SahayakPane phone={phone} about={about ?? here} onClose={() => setAi(false)} /> : null}
        {phone && !quiet ? <BottomTabs route={place} launch={launch} nav={nav} ai={ai} {...toggle} /> : null}
        {more ? <MoreSheet route={place} nav={nav} {...toggle} onClose={() => setMore(false)} /> : null}
        {searchDialog}
        {bell}
      </div>
    </LearnProvider>
  );
}

/* ---------------- side bar ---------------- */

/** The classes that give a screen its colour (learn-look.css). */
const toneOf = (screen: LearnScreen) => `ln-tone ln-t-${screen.tone ?? "blue"}`;

const TABBED: ReadonlySet<string> = new Set(["account", "achievements"]);
const FOLDERS: ReadonlySet<string> = new Set(["course", "lessons", "sheet", "aptitude", "core-cs"]);

const FOLD_KEY = "parikshaa.learn.folded";

/** The side bar's groups this device keeps folded away (`folds`, screens.ts), and the switch of one. */
function useFolded(): readonly [readonly string[], (id: string) => void] {
  const [folded, setFolded] = useState<readonly string[]>(() => {
    try {
      // "More" is shut until the learner opens it, as in the mock.
      return (localStorage.getItem(FOLD_KEY) ?? "more").split(",").filter((id) => id !== "");
    } catch {
      return [];
    }
  });
  const fold = (id: string) => {
    const next = folded.includes(id) ? folded.filter((x) => x !== id) : [...folded, id];
    setFolded(next);
    try {
      localStorage.setItem(FOLD_KEY, next.join(","));
    } catch {
      // Kept for this page only.
    }
  };
  return [folded, fold];
}

/** The whole height of the window, as in the mock: the name, the screens in their colours, and the three at the foot. Small, each name stands under its icon. */
function SideNav({
  route,
  nav,
  mini,
  folders,
  drilled,
  setDrilled,
  setHost,
}: {
  readonly route: string | null;
  /** The screens to offer (navScreens). */
  readonly nav: readonly LearnScreen[];
  readonly mini: boolean;
  /** The page's folders (side-folders.tsx), and whether they stand here in place of the menu. */
  readonly folders: FoldersHead | null;
  readonly drilled: boolean;
  readonly setDrilled: (on: boolean) => void;
  readonly setHost: (host: HTMLElement | null) => void;
}) {
  const { t } = useLearn();
  const config = useSettings();
  const id = useId();
  const [folded, fold] = useFolded();
  const news = useNews();
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => moreEdges(list.current), [drilled]);
  // The item on show is brought in from past the list's edge, clear of the fade: the list alone moves, at once, and the
  // focus stays. Names take other lines once their typeface is here, so it is worked out again as the list changes size,
  // from where it stood before; a list the learner has moved since is left where they put it.
  const brought = useRef<{ readonly route: string | null; readonly from: number; readonly to: number }>({ route, from: 0, to: 0 });
  useEffect(() => {
    const box = list.current;
    if (box === null) return;
    const bring = () => {
      const item = box.querySelector('[aria-current="page"]');
      if (item === null) return;
      const last = brought.current;
      const from = last.route === route && box.scrollTop === last.to ? last.from : box.scrollTop;
      box.scrollTop = from;
      const [all, one] = [box.getBoundingClientRect(), item.getBoundingClientRect()];
      if (one.top < all.top + EDGE_FADE) box.scrollTop -= all.top + EDGE_FADE - one.top;
      else if (one.bottom > all.bottom - EDGE_FADE) box.scrollTop += one.bottom - all.bottom + EDGE_FADE;
      brought.current = { route, from, to: box.scrollTop };
    };
    bring();
    if (typeof ResizeObserver === "undefined") return;
    const sizes = new ResizeObserver(() => {
      if (box.scrollTop === brought.current.to) bring();
    });
    for (const el of [box, ...box.children]) sizes.observe(el);
    return () => sizes.disconnect();
  }, [route, nav, mini]);
  const part = (group: (typeof LEARN_GROUPS)[number]) => {
    const labelId = `${id}-${group.id}`;
    const screens = nav.filter((screen) => screen.group === group.id);
    if (screens.length === 0) return null;
    // Folded away by the learner; the screen on show is never hidden by it.
    const shut = group.folds === true && folded.includes(group.id) && !screens.some((screen) => screen.id === route);
    return (
      <div className={`ln-side-group ln-side-${group.id}`} key={group.id}>
        {group.folds !== true ? null : (
          <button type="button" className="ln-side-fold" id={labelId} aria-expanded={!shut} onClick={() => fold(group.id)}>
            {t(group.name)}
            {shut ? <NewCount n={screens.reduce((n, screen) => n + news(screen.id), 0)} corner={mini} /> : null}
          </button>
        )}
        <ul hidden={shut} {...(group.folds === true ? { "aria-labelledby": labelId } : { "aria-label": t(group.name) })}>
          {screens.map((screen) => (
            <li key={screen.id}>
              <ScreenLink to={opensAt(screen.id, config)} className={`ln-side-item ${toneOf(screen)}`} current={route === screen.id}>
                <screen.icon aria-hidden="true" />
                <span className="ln-side-name">{t(screen.title)}</span>
                {screen.soon === true ? (
                  <>
                    {" "}
                    <span className="ln-soon">{t(AI.soon)}</span>
                  </>
                ) : null}
                <NewCount n={news(screen.id)} corner={mini} />
              </ScreenLink>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  return (
    <div className={`ln-side${mini ? " ln-mini" : ""}`}>
      <div className="ln-side-h">
        <ScreenLink to="aaj" className="ln-top-logo" label={t(T.home)}>
          {mini ? <MarkP size={30} /> : <Name />}
        </ScreenLink>
      </div>
      {drilled && folders !== null ? <FoldersPane head={folders} toMenu={() => setDrilled(false)} setHost={setHost} /> : null}
      {folders !== null && !drilled && !mini ? (
        <button type="button" className="ln-btn sf-to" onClick={() => (folders.shut === true ? folders.back?.go() : setDrilled(true))}>
          <FolderTree aria-hidden="true" />
          <span className="ln-grow">{folders.shut === true ? (folders.back?.label ?? folders.title) : folders.title}</span>
        </button>
      ) : null}
      <nav className="ln-side-in" aria-label={t(T.nav)} hidden={drilled}>
        <div className="ln-side-nav" ref={list}>
          {LEARN_GROUPS.filter((group) => group.id !== "low").map(part)}
        </div>
        {LEARN_GROUPS.filter((group) => group.id === "low").map(part)}
      </nav>
    </div>
  );
}

/* ---------------- top bar ---------------- */

/** The way back up, above a page that is under another; a screen of the side bar has its own heading and needs none. */
function Crumbs({ screen, title }: { readonly screen: LearnScreen; readonly title: string }) {
  const { t } = useLearn();
  // An address below a screen (`build/hash`) is under that screen.
  const parent = screen.under === undefined ? screen : screenById(screen.under);
  return (
    <nav className="ln-crumbs" aria-label={t(T.breadcrumb)}>
      <ol>
        {parent === undefined ? null : (
          <li>
            <ScreenLink to={parent.id}>
              <ArrowLeft aria-hidden="true" />
              {t(parent.title)}
            </ScreenLink>
          </li>
        )}
        <li aria-current="page" className="ln-sr">
          {title}
        </li>
      </ol>
    </nav>
  );
}

/** Beside signing in, the way to make an account, and the other way round; where the learner set out for goes with them. */
function OtherWay({ to }: { readonly to: "signin" | "signup" }) {
  const { t } = useLearn();
  const next = safeNext(new URLSearchParams(window.location.search).get("next"));
  return (
    <p className="ln-bare-other">
      <span>{t(to === "signup" ? T.newHere : T.haveOne)}</span>
      <ScreenLink to={next === null ? to : `${to}?next=${encodeURIComponent(next)}`} className="ln-btn">
        {t(to === "signup" ? T.makeOne : D.signIn)}
      </ScreenLink>
    </p>
  );
}

function ThemeButton() {
  const { t, theme, setTheme } = useLearn();
  const other = t(theme === "dark" ? T.toLight : T.toDark);
  return (
    <button type="button" className="ln-icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={other} title={other}>
      {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  );
}

/** At the end of a problem's own bar: the theme, and the menu. */
function FocusMore() {
  const phone = useMedia(PHONE_QUERY);
  return (
    <>
      {phone ? null : <ThemeButton />}
      <MoreMenu />
    </>
  );
}

/** Over the page, as in the mock: the side bar's switch (always first), search, Focus, the theme, Sahayak, the streak and the learner's own menu. */
function TopBar({
  phone,
  quiet,
  setQuiet,
  mini,
  flipSide,
  ai,
  toggleAi,
  openMore,
  openSearch,
}: {
  readonly phone: boolean;
  /** Focus is on: the menus are away. */
  readonly quiet: boolean;
  readonly setQuiet: (quiet: boolean) => void;
  /** The side bar is small. */
  readonly mini: boolean;
  readonly flipSide: () => void;
  readonly ai: boolean;
  readonly toggleAi?: () => void;
  readonly openMore: () => void;
  readonly openSearch: () => void;
}) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const news = useNews();
  return (
    <header className="ln-top">
      {phone && !quiet ? (
        <button type="button" className="ln-icon-btn" onClick={openMore} title={t(T.menu)} aria-haspopup="dialog">
          <MenuIcon aria-hidden="true" />
          <span className="ln-sr">{t(T.menu)}</span>
          <NewCount n={news("reports") + news("posts")} corner />
        </button>
      ) : null}
      {phone || quiet ? (
        <ScreenLink to="aaj" className="ln-top-logo" label={t(T.home)}>
          <Name />
        </ScreenLink>
      ) : (
        <button type="button" className="ln-icon-btn" onClick={flipSide} aria-label={t(mini ? T.expand : T.collapse)} title={t(mini ? T.expand : T.collapse)} aria-keyshortcuts="Control+\">
          {mini ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}
        </button>
      )}
      {phone || quiet ? null : (
        <button type="button" className="ln-top-search" onClick={openSearch} aria-haspopup="dialog" aria-keyshortcuts="Control+K">
          <Search aria-hidden="true" />
          <span className="ln-grow">{t(T.searchFor)}</span>
          <kbd className="ln-kbd" aria-hidden="true">
            Ctrl K
          </kbd>
        </button>
      )}
      <span className="ln-grow" />
      {/* A visitor on a phone needs the room for signing in. */}
      {phone && !quiet && !signedIn ? null : (
        <button type="button" role="switch" aria-checked={quiet} className="ln-icon-btn ln-top-focus" onClick={() => setQuiet(!quiet)} aria-label={t(T.focus)} title={t(T.focusWhy)}>
          <Focus aria-hidden="true" />
        </button>
      )}
      {phone && !quiet ? (
        <button type="button" className="ln-icon-btn" onClick={openSearch} aria-label={t(T.search)} title={t(T.search)} aria-haspopup="dialog">
          <Search aria-hidden="true" />
        </button>
      ) : null}
      {phone ? null : <ThemeButton />}
      {phone || toggleAi === undefined ? null : (
        <button type="button" className={`ln-btn ln-btn-ai${ai ? " ln-on" : ""}`} onClick={toggleAi} aria-pressed={ai} aria-keyshortcuts="Control+J">
          <Sparkles aria-hidden="true" />
          {t(T.sahayak)}
          <SoonTag />
        </button>
      )}
      <TopStreak />
      {signedIn ? null : (
        <>
          <ScreenLink to="signin" className="ln-btn ln-top-in">
            {t(D.signIn)}
          </ScreenLink>
          {phone ? null : (
            <ScreenLink to="signup" className="ln-btn ln-btn-pri">
              {t(A.join)}
            </ScreenLink>
          )}
        </>
      )}
      <MoreMenu me />
    </header>
  );
}

/** Under every page, at the window's foot when the page is short: the year and the name, the site's legal pages (once published) and help. */
function PageFoot() {
  const { t } = useLearn();
  return (
    <footer className="ln-foot">
      <span>{`© ${new Date().getFullYear()} Parikshaa`}</span>
      <LegalLinks className="ln-foot-links" />
      {screenOn(useSettings(), "help") ? <ScreenLink to="help">{t(screenById("help")!.title)}</ScreenLink> : null}
    </footer>
  );
}

/** The learner's initials, for the menu's button. */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? (words.at(-1)![0] ?? "") : (words[0]?.[1] ?? ""))).toUpperCase();
};

/**
 * One menu for what is not needed every minute: the profile, settings and help, the theme, and signing out. The older
 * practice site opens by `?learn_v2=0` alone: a learner has no use for it (owner, 1 Jan 2027). In the top bar (`me`) its button is the learner's initials; anywhere else, and signed out, ⋯.
 */
function MoreMenu({ me: own = false }: { readonly me?: boolean }) {
  const { t, theme, setTheme, go } = useLearn();
  const { signedIn } = useLearnData();
  const me = useMe();
  const face = own && signedIn && me.data ? initials(me.data.name) : null;
  const { leave, dialog } = useSignOut(() => go("signin"));
  const config = useSettings();
  // The account area (a learner's) and help, while they are on in Learn's settings.
  const links = (["profile", "account", "help"] as const).filter((to) => screenOn(config, to) && (to === "help" || signedIn)).map((to) => screenById(to)!);
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const start = useRef<"first" | "last">("first");
  const entries = () => [...(list.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  }, []);
  useEffect(() => {
    if (!open) return;
    const all = entries();
    (start.current === "last" ? all.at(-1) : all[0])?.focus();
    const away = (event: Event) => {
      if (!(event.target instanceof Node) || !wrap.current?.contains(event.target)) close(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, close]);

  const onListKey = (event: ReactKeyboardEvent) => {
    const all = entries();
    const at = all.indexOf(document.activeElement as HTMLElement);
    const to =
      event.key === "ArrowDown" ? (at + 1) % all.length
      : event.key === "ArrowUp" ? (at - 1 + all.length) % all.length
      : event.key === "Home" ? 0
      : event.key === "End" ? all.length - 1
      : null;
    if (to !== null) {
      event.preventDefault();
      all[to]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    }
  };

  return (
    <div className="ln-menu" ref={wrap}>
      <button
        ref={button}
        type="button"
        className={face === null ? "ln-icon-btn" : "ln-face"}
        aria-label={t(T.options)}
        title={face === null ? t(T.options) : me.data!.name}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => {
          start.current = "first";
          setOpen((was) => !was);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            start.current = event.key === "ArrowUp" ? "last" : "first";
            setOpen(true);
          }
        }}
      >
        {/* The initials are drawn by the style, so the button's words are its name alone. */}
        {face === null ? <Ellipsis aria-hidden="true" /> : <span aria-hidden="true" data-face={face} />}
      </button>
      {open ? (
        <div ref={list} id={id} role="menu" aria-label={t(T.options)} className="ln-menu-list" onKeyDown={onListKey}>
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            className="ln-menu-item"
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              close(true);
            }}
          >
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            <span className="ln-grow">{theme === "dark" ? t(T.toLight) : t(T.toDark)}</span>
          </button>
          {links.map((screen) => (
            <button
              key={screen.id}
              type="button"
              role="menuitem"
              tabIndex={-1}
              className="ln-menu-item"
              onClick={() => {
                close(false);
                go(screen.id);
              }}
            >
              <screen.icon aria-hidden="true" />
              <span className="ln-grow">{t(screen.title)}</span>
            </button>
          ))}
          {signedIn ? (
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              className="ln-menu-item"
              onClick={() => {
                close(false);
                leave();
              }}
            >
              <LogOut aria-hidden="true" />
              <span className="ln-grow">{t(D.signOut)}</span>
            </button>
          ) : null}
        </div>
      ) : null}
      {dialog}
    </div>
  );
}

/* ---------------- pages ---------------- */

/** A line above the page: what a link or a step just did. */
function NoticeLine({ notice, onDismiss }: { readonly notice: Notice | null; readonly onDismiss: () => void }) {
  const { t } = useLearn();
  const { leave, dialog } = useSignOut(notice?.signOut);
  if (notice === null) return null;
  return (
    <div className={`ln-notice ln-notice-${notice.tone}`} role={notice.tone === "error" ? "alert" : "status"}>
      <span className="ln-grow">{notice.text}</span>
      {notice.signOut === undefined ? null : (
        <button type="button" className="ln-btn ln-btn-sm" onClick={leave}>
          {t(D.signOut)}
        </button>
      )}
      {dialog}
      <button type="button" className="ln-icon-btn ln-sm" onClick={onDismiss} aria-label={t(D.dismiss)} title={t(D.dismiss)}>
        <X aria-hidden="true" />
      </button>
    </div>
  );
}

/** Where the site asks for a confirmed address before submitting, a learner without one is told how, and may ask for the link again. */
function VerifyBanner() {
  const { t } = useLearn();
  const { client } = useLearnData();
  const me = useMe();
  const unconfirmed = me.data !== undefined && me.data !== null && !me.data.emailVerified;
  const options = useSignInOptions(unconfirmed);
  const resend = useMutation({ mutationFn: () => client.resendVerification() });
  if (!unconfirmed || options.data?.requireVerified !== true) return null;
  return (
    <div className="ln-notice ln-notice-info" role="status">
      <MailWarning aria-hidden="true" />
      <span className="ln-grow">{fill(t(D.verifyNeeded), { email: me.data!.email })}</span>
      {resend.isSuccess ? (
        <span>{t(D.resent)}</span>
      ) : (
        <button type="button" className="ln-btn ln-btn-sm" disabled={resend.isPending} onClick={() => resend.mutate()}>
          {t(D.resend)}
        </button>
      )}
    </div>
  );
}

/** A site for adults asks those who were not asked as their account was made: before it asked, or with Google. Once. */
function AdultBanner() {
  const { site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const me = useMe();
  const unsaid = me.data?.adult === false;
  const options = useSignInOptions(unsaid);
  const say = useMutation({ mutationFn: () => client.sayAdult(), onSuccess: () => queryClient.invalidateQueries({ queryKey: learnKey(site, "me") }) });
  if (!unsaid || options.data?.adultsOnly !== true) return null;
  return (
    <div className="ln-notice ln-notice-info" role="status">
      <span className="ln-grow">
        {say.isError ? "That did not go through. Try again." : "This site is for people who are 18 or older. Say that you are, to submit code, play battles and comment."} If you are younger,{" "}
        <ScreenLink to="account">delete your account</ScreenLink>.
      </span>
      <button type="button" className="ln-btn ln-btn-sm" disabled={say.isPending} onClick={() => say.mutate()}>
        I am 18 or older
      </button>
    </div>
  );
}

function Page({ route, path, config }: { readonly route: string | null; readonly path: string; readonly config: LearnConfig }) {
  const { t, site } = useLearn();
  const { signedIn } = useLearnData();
  const launch = config.launch;
  // Learn's settings: a screen marked "Soon" says it is coming; one that needs a learner asks a visitor to sign in.
  const setting = route === null ? undefined : routeSetting(config, route);
  if (setting?.state === "soon") {
    return (
      <Suspense fallback={<Loading />}>
        <SoonPage id={setting.id} home={homeOf(config)} />
      </Suspense>
    );
  }
  if (setting?.signIn === true && !signedIn) return <SignedOut title={t(screenById(setting.id)!.title)} />;
  if (route === "aaj" && !launch) {
    return (
      <Suspense fallback={<Loading />}>
        <AajBody />
      </Suspense>
    );
  }
  if (route === "aaj" || route === "course" || route === "courses") {
    return <Suspense fallback={<Loading />}>{route === "aaj" ? <LaunchToday /> : route === "course" ? <Course id={null} /> : <Courses />}</Suspense>;
  }
  // A sub-address, or a problem's editorial (`problems/<problem>/editorial`: one group, the problem).
  const sub = route === null ? null : SUB_ROUTE.exec(route) ?? EDITORIAL_ROUTE.exec(route);
  if (sub !== null && sub[1] !== "aptitude") {
    return (
      <Suspense fallback={<Loading />}>
        {sub.length === 2 ? (
          <EditorialPage key={sub[1]} slug={sub[1]!} />
        ) : sub[1] === "lessons" ? (
          <LessonReader key={sub[2]} slug={sub[2]!} />
        ) : sub[1] === "course" ? (
          <Course key={sub[2]} id={sub[2]!} />
        ) : sub[1] === "roadmap" ? (
          <Hub key={sub[2]} hub={sub[2]!} />
        ) : (
          <Sheet key={sub[2]} track={sub[2]!} />
        )}
      </Suspense>
    );
  }
  if (route === MAIL_OFF) return <Suspense fallback={<Loading />}><MailOff /></Suspense>;
  const lane = route === null ? null : lanePage(route);
  if (lane !== null) return <Suspense fallback={<Loading />}>{lane}</Suspense>;
  const page = route !== null && Object.hasOwn(LAZY, route) ? LAZY[route] : undefined;
  if (page !== undefined) return <Suspense fallback={<Loading />}>{page()}</Suspense>;
  const screen = route === null ? undefined : screenById(route);
  if (screen === undefined) {
    return (
      <div className="ln-placeholder">
        <h1 className="ln-page-h1">{t(T.notHereTitle)}</h1>
        <Empty
          title={t(T.notHereBody)}
          action={
            <ScreenLink to="aaj" className="ln-btn ln-btn-pri">
              {t(T.toToday)}
            </ScreenLink>
          }
        />
      </div>
    );
  }
  return <Placeholder id={screen.id} />;
}

/* ---------------- Sahayak ---------------- */

function SahayakPane({ phone, about, onClose }: { readonly phone: boolean; readonly about: SahayakAbout | null; readonly onClose: () => void }) {
  const { t } = useLearn();
  const closer = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!phone) closer.current?.focus();
  }, [phone]);
  const body = (
    <div className="ln-ai-in">
      <div className="ln-ai-head">
        <img src="/art/sahayak.webp" alt="" width="34" height="34" />
        <h2 className="ln-h3 ln-grow">{t(T.sahayak)}</h2>
        <button ref={closer} type="button" className="ln-icon-btn" onClick={onClose} aria-label={t(T.close)} title={t(T.close)}>
          <X aria-hidden="true" />
        </button>
      </div>
      <Broken>
        <Suspense fallback={<Loading />}>
          <SahayakPanel about={about} />
        </Suspense>
      </Broken>
    </div>
  );
  if (phone) {
    return (
      <Dialog label={t(T.sahayak)} onClose={onClose} variant="full" className="ln-ai-sheet" initialFocus={closer}>
        {body}
      </Dialog>
    );
  }
  return (
    <aside className="ln-ai" aria-label={t(T.sahayak)}>
      {body}
    </aside>
  );
}

/* ---------------- phone ---------------- */

function BottomTabs({
  route,
  launch,
  nav,
  ai,
  toggleAi,
}: {
  readonly route: string | null;
  readonly launch: boolean;
  /** The screens Learn's settings offer (navScreens): a tab whose screen they turn off is left out, and one marked Soon says so. */
  readonly nav: readonly LearnScreen[];
  readonly ai: boolean;
  readonly toggleAi?: () => void;
}) {
  const { t } = useLearn();
  const config = useSettings();
  const tab = route === null ? null : tabOf(route);
  // The mock's five (docs/learn/mock-v7, app.js): each while its screen is on; the top bar's menu has every other. A launch
  // site that shows neither the plan nor the problems yet has Aaj, Courses and Sahayak.
  const few = launch && !nav.some((s) => s.id === "plan" || s.id === "practice");
  const tabs: readonly (readonly [string, ReactNode, Tri])[] = few
    ? [
        ["aaj", <House aria-hidden="true" />, T.tabToday],
        ["courses", <GraduationCap aria-hidden="true" />, T.tabCourses],
      ]
    : [
        ["aaj", <House aria-hidden="true" />, T.tabToday],
        ["plan", <CalendarCheck aria-hidden="true" />, T.tabPlan],
        ["practice", <CodeXml aria-hidden="true" />, T.tabPractice],
        ["courses", <GraduationCap aria-hidden="true" />, T.tabCourses],
        ["contests", <Trophy aria-hidden="true" />, T.tabContests],
      ];
  const items = tabs
    .flatMap(([id, icon, label]) => {
      const screen = nav.find((s) => s.id === id);
      return screen === undefined ? [] : [{ id, icon, label, soon: screen.soon === true }];
    })
    .map(({ id, icon, label, soon }) => (
      <ScreenLink key={id} to={opensAt(id, config)} className={`ln-tab${tab === id ? " ln-on" : ""}`} current={route === id}>
        {icon}
        <span className={soon ? "ln-soon-pair" : undefined}>
          {t(label)}
          {soon ? (
            <>
              {" "}
              <span className="ln-soon">{t(AI.soon)}</span>
            </>
          ) : null}
        </span>
      </ScreenLink>
    ));
  const sahayak = few && toggleAi !== undefined;
  return (
    <nav className={`ln-tabs${few ? " ln-tabs-3" : ""}`} aria-label={t(T.phoneNav)} style={{ gridTemplateColumns: `repeat(${items.length + (sahayak ? 1 : 0)}, minmax(min-content, 1fr))` }}>
      {items}
      {sahayak ? (
        <button type="button" className={`ln-tab${ai ? " ln-on" : ""}`} onClick={toggleAi} aria-pressed={ai}>
          <Sparkles aria-hidden="true" />
          <span className="ln-soon-pair">
            {t(T.sahayak)}
            <SoonTag />
          </span>
        </button>
      ) : null}
    </nav>
  );
}

/** "Aur" on a phone: every screen Learn's settings offer (navScreens), by group. */
function MoreSheet({ route, nav, toggleAi, onClose }: { readonly route: string | null; readonly nav: readonly LearnScreen[]; readonly toggleAi?: () => void; readonly onClose: () => void }) {
  const { t } = useLearn();
  const id = useId();
  const news = useNews();
  return (
    <Dialog label={t(T.more)} onClose={onClose} variant="side" className="ln-sheet">
      <div className="ln-sheet-head">
        <span className="ln-grow">
          <Name />
        </span>
        <button type="button" className="ln-icon-btn" onClick={onClose} aria-label={t(T.close)} title={t(T.close)}>
          <X aria-hidden="true" />
        </button>
      </div>
      {toggleAi === undefined ? null : (
        <button
          type="button"
          className="ln-side-ai"
          onClick={() => {
            onClose();
            toggleAi();
          }}
        >
          <Sparkles aria-hidden="true" />
          <span>{t(T.askSahayak)}</span>
          <SoonTag />
        </button>
      )}
      {LEARN_GROUPS.map((group) => {
        const screens = nav.filter((screen) => screen.group === group.id);
        if (screens.length === 0) return null;
        return (
          <section key={group.id} className="ln-sheet-group" aria-labelledby={`${id}-${group.id}`}>
            <h2 className="ln-side-label" id={`${id}-${group.id}`}>
              {t(group.name)}
            </h2>
            <ul className="ln-sheet-grid">
              {screens.map((screen) => (
                <li key={screen.id}>
                  <ScreenLink to={screen.id} className={`ln-sheet-item ${toneOf(screen)}`} current={route === screen.id} onFollow={onClose}>
                    <screen.icon aria-hidden="true" />
                    <span>{t(screen.title)}</span>
                    {screen.soon === true ? <span className="ln-soon">{t(AI.soon)}</span> : null}
                    <NewCount n={news(screen.id)} />
                  </ScreenLink>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Dialog>
  );
}
