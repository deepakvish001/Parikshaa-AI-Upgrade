import {
  AppWindow,
  BadgeCheck,
  Bot,
  Box,
  BrainCircuit,
  CalendarCheck,
  FlaskConical,
  Calendar1,
  Cpu,
  FolderCode,
  Gift,
  GraduationCap,
  Handshake,
  House,
  Layers,
  LifeBuoy,
  Map as MapIcon,
  Network,
  Newspaper,
  NotebookPen,
  RotateCcw,
  Settings2,
  Shapes,
  Sigma,
  SquareTerminal,
  Swords,
  Trophy,
  UserRound,
  Zap,
} from "lucide-react";
import { Award, Bookmark, BookOpen, BriefcaseBusiness, Building2, CodeXml, Database, FileText, Flag, ListChecks, Medal, MessagesSquare, Tag, Timer, Users, type LearnIcon } from "./icons.tsx";
import { FAMILY_SCREEN, familyOf, LEARN_SCREEN_IDS, type LearnConfig, type LearnScreenSetting } from "@parikshaa/core/browser";

/**
 * Learn v2's screens in the learner's side bar: the mock's registry
 * (docs/learn/mock-v3/app/src/screens/registry.ts, the screens with
 * `nav: true` in the learner groups), in its order and with its words.
 * Each has a route of its own, /practice/<site>/<id>.
 */

/**
 * A Learn chrome text: English only (owner, 16 Dec 2026). It stays a one-slot
 * tuple read through `t`, so every call site keeps its shape.
 */
export type Tri = readonly [en: string];

export type GroupId = "main" | "more" | "low";

export interface LearnGroup {
  readonly id: GroupId;
  readonly name: Tri;
  /** The side bar can fold it away (its heading is a button); the device remembers. */
  readonly folds?: boolean;
}

/** The colour of a screen's icon in the side bar and the "More" sheet, and of its page's head (learn-look.css, `.ln-tone`). */
export type Tone = "blue" | "violet" | "teal" | "green" | "orange" | "pink" | "red" | "gold" | "slate" | "navy" | "sky";

export interface LearnScreen {
  readonly id: string;
  readonly group: GroupId;
  readonly icon: LearnIcon;
  /** Its colour; blue unless it says. */
  readonly tone?: Tone;
  readonly title: Tri;
  readonly desc: Tri;
  /** The screen whose side-bar entry, tab and crumb a child screen marks (a course's page is under Courses). */
  readonly under?: string;
  /** Marked "Soon" in Learn's settings (navScreens): shown with the mark, and its page says it is coming. */
  readonly soon?: boolean;
}

/**
 * The side bar's groups, in the order of the approved mock (docs/learn/mock-v7, app.js `NAV`, `MORE`, `LOW`): what a
 * learner comes for, everything else behind "More", and the three at the foot. Only "More" shows its name.
 */
export const LEARN_GROUPS: readonly LearnGroup[] = [
  { id: "main", name: ["Your work"] },
  { id: "more", name: ["More"], folds: true },
  { id: "low", name: ["Tools and settings"] },
];

const s = (screen: LearnScreen) => screen;

export const LEARN_SCREENS: readonly LearnScreen[] = [
  // main
  s({ id: "aaj", group: "main", icon: House, tone: "red", title: ["Today"], desc: ["What to do now"] }),
  s({ id: "plan", group: "main", icon: CalendarCheck, title: ["My Prep"], desc: ["Your preps, day by day"] }),
  s({ id: "practice", group: "main", icon: CodeXml, tone: "sky", title: ["DSA Problems"], desc: ["Data structures and algorithms: tracks, sheets, today's problem"] }),
  s({ id: "ml", group: "main", icon: BrainCircuit, tone: "violet", title: ["ML Problems"], desc: ["Machine learning and AI, from arrays to research"] }),
  s({ id: "web", group: "main", icon: AppWindow, tone: "teal", title: ["Web Problems"], desc: ["Pages, servers and whole sites to build: HTML to Next.js"] }),
  s({ id: "fde", group: "main", icon: Handshake, tone: "orange", title: ["FDE Problems"], desc: ["Forward deployed engineering: customer data, APIs, AI apps, cases"] }),
  s({ id: "lld", group: "main", icon: Shapes, tone: "navy", title: ["LLD Problems"], desc: ["Low-level design: classes, SOLID, patterns, machine coding"] }),
  s({ id: "hld", group: "main", icon: Network, tone: "gold", title: ["HLD Problems"], desc: ["System design: scope, numbers, data, failure, case studies"] }),
  s({ id: "courses", group: "main", icon: GraduationCap, tone: "green", title: ["Courses"], desc: ["Every course by goal and subject"] }),
  s({ id: "labs", group: "main", icon: FlaskConical, tone: "pink", title: ["Labs"], desc: ["Real tables in a Python notebook, in your browser"] }),
  s({ id: "study-plans", group: "main", icon: Layers, tone: "violet", title: ["Study Plans"], desc: ["Short lists to follow, and company-style mocks"] }),
  s({ id: "aptitude", group: "main", icon: Sigma, tone: "pink", title: ["Aptitude"], desc: ["Quant, logical, verbal, mocks"] }),
  s({ id: "core-cs", group: "main", icon: Cpu, tone: "teal", title: ["Core CS"], desc: ["Operating systems, databases, networks, OOP"] }),
  s({ id: "ai-track", group: "main", icon: Bot, tone: "violet", title: ["Work with AI"], desc: ["Find an AI's mistakes, fix tickets with one, read and explain its code"] }),
  s({ id: "interview", group: "main", icon: Timer, tone: "orange", title: ["Mock Interview"], desc: ["Without AI or with AI; rubric with evidence"] }),
  s({ id: "contests", group: "main", icon: Trophy, tone: "pink", title: ["Contests"], desc: ["Proctored contests, rating"] }),
  s({ id: "battles", group: "main", icon: Swords, tone: "red", title: ["Battles"], desc: ["One problem, two people, one clock"] }),
  s({ id: "leaderboard", group: "main", icon: Medal, tone: "gold", title: ["Leaderboard"], desc: ["Everyone who joined, by contest rating and by points"] }),
  // more
  s({ id: "roadmap", group: "more", icon: MapIcon, tone: "green", title: ["Roadmap"], desc: ["Role roadmap you can follow"] }),
  s({ id: "blog", group: "more", icon: Newspaper, tone: "violet", title: ["Articles"], desc: ["Articles on interviews, topics and how to prepare"] }),
  s({ id: "build", group: "more", icon: Box, tone: "sky", title: ["Projects"], desc: ["Projects and labs you ship"] }),
  s({ id: "revision", group: "more", icon: RotateCcw, tone: "gold", title: ["Revision"], desc: ["Cards due today and mistake notebook"] }),
  s({ id: "achievements", group: "more", icon: Award, tone: "pink", title: ["Achievements"], desc: ["Badges and rewards"] }),
  s({ id: "profile", group: "more", icon: UserRound, title: ["Profile"], desc: ["Verified vs self-declared"] }),
  s({ id: "potd", group: "more", icon: Calendar1, tone: "red", title: ["Problem of the day"], desc: ["One problem a day, streak calendar"] }),
  s({ id: "daily", group: "more", icon: Zap, tone: "red", title: ["Daily 10"], desc: ["Ten one-minute questions on the phone"] }),
  s({ id: "sheet", group: "more", icon: ListChecks, tone: "green", title: ["DSA sheet"], desc: ["Step-by-step problem sheet"] }),
  s({ id: "sql", group: "more", icon: Database, tone: "orange", title: ["SQL"], desc: ["Same workspace as DSA: question, query, Sahayak"] }),
  s({ id: "companies", group: "more", icon: Building2, title: ["Companies"], desc: ["Prep by company, with sources"] }),
  s({ id: "experiences", group: "more", icon: MessagesSquare, tone: "teal", title: ["Interview experiences"], desc: ["Round-by-round, checked"] }),
  s({ id: "pramaan", group: "more", icon: BadgeCheck, tone: "green", title: ["Pramaan"], desc: ["Your checked solves, your score and proctored skill certificates"] }),
  s({ id: "jobs", group: "more", icon: BriefcaseBusiness, title: ["Jobs & resume"], desc: ["Jobs, applications, resume check"] }),
  s({ id: "lists", group: "more", icon: Bookmark, title: ["My lists"], desc: ["Problem lists"] }),
  s({ id: "notes", group: "more", icon: NotebookPen, tone: "orange", title: ["Notes"], desc: ["Notes from your own mistakes"] }),
  s({ id: "saved-code", group: "more", icon: FolderCode, tone: "violet", title: ["Saved code"], desc: ["Programs you kept, in folders"] }),
  s({ id: "reports", group: "more", icon: Flag, tone: "red", title: ["My reports"], desc: ["Problems you reported, and our replies"] }),
  s({ id: "posts", group: "more", icon: FileText, tone: "teal", title: ["My posts"], desc: ["Interview experiences and discussion you wrote"] }),
  s({ id: "community", group: "more", icon: Users, tone: "green", title: ["Community"], desc: ["Discussions and study groups"] }),
  s({ id: "hall-of-fame", group: "more", icon: Medal, tone: "orange", title: ["Hall of fame"], desc: ["Learners who told us where they got to"] }),
  s({ id: "pricing", group: "more", icon: Tag, tone: "green", title: ["Plans"], desc: ["What each plan has"] }),
  s({ id: "referral", group: "more", icon: Gift, tone: "pink", title: ["Refer a friend"], desc: ["Your link, and what it earned"] }),
  // low
  s({ id: "ide", group: "low", icon: SquareTerminal, tone: "navy", title: ["Code editor"], desc: ["Write and run code in any language, without a problem"] }),
  s({ id: "account", group: "low", icon: Settings2, tone: "navy", title: ["Settings"], desc: ["Preferences, sign-in and your data"] }),
  s({ id: "help", group: "low", icon: LifeBuoy, tone: "navy", title: ["Help"], desc: ["Answers, troubleshooting and how to reach us"] }),
];

/**
 * A course's page, under Courses (courses.ts): the mock's `course` screen, a
 * child of Courses and not in the side bar. Its address is
 * /practice/<site>/course/<course>; /practice/<site>/course goes on to the
 * course this device last opened.
 */
export const COURSE_SCREEN: LearnScreen = {
  id: "course",
  group: "main",
  icon: GraduationCap,
  title: ["Course"],
  desc: ["Stages, chapters, lessons and problems"],
  under: "courses",
};

/**
 * The stage tests (P44, P45): the timed tests at the end of the main course's stages, so under Courses; not in the side
 * bar. `stage-tests` lists them, `stage-tests/<test>` is where one is started, `stage-tests/attempts/<attempt>` the
 * attempt and its result. The site's switch `stageTests` turns them off, and the pages then say so.
 */
export const STAGE_TESTS_SCREEN: LearnScreen = {
  id: "stage-tests",
  group: "main",
  icon: ListChecks,
  title: ["Stage tests"],
  desc: ["A timed test at the end of each stage"],
  under: "courses",
};

/** Screens with a page of their own that are not in the side bar, by their addresses. */
const OFF_THE_BAR: readonly LearnScreen[] = [COURSE_SCREEN, STAGE_TESTS_SCREEN];

/** Where a screen's entry in the side bar and the phone's bar leads: My Prep to every prep the learner keeps, where the site has the planner. */
export const opensAt = (id: string, config: { readonly features: { readonly planWizard: boolean } }): string => (id === "plan" && config.features.planWizard ? "plan/all" : id);

export const screenById = (id: string): LearnScreen | undefined => [...OFF_THE_BAR, ...LEARN_SCREENS].find((screen) => screen.id === id);

/**
 * A problem of a stage test's attempt, `stage-tests/attempts/<attempt>/<problem>` (a focus screen: the workspace), and,
 * once the attempt is over, its editorial, `…/<problem>/editorial` (in the shell). Groups: the attempt, the problem.
 */
export const TEST_WORK_ROUTE = /^stage-tests\/attempts\/([a-z0-9][a-z0-9-]{0,63})\/([a-z0-9][a-z0-9-]{0,120})(\/editorial)?$/;

/** A project run's workspace, `build/work/<run>`: a focus screen. Group: the run. */
export const PROJECT_WORK_ROUTE = /^build\/work\/([a-z0-9][a-z0-9-]{0,63})$/;

/** A lab, `labs/<lab>`: a focus screen. The free notebooks, `labs/notebook/<id>`, and `labs/tables` are in the shell. Group: the lab. */
export const LAB_ROUTE = /^labs\/(?!tables$)([a-z0-9][a-z0-9-]{0,79})$/;

/**
 * A battle's stage, over the whole window: choosing one (`battles/new`, `battles/with/<friend>`), a friend's link (`battles/join/<code>`), 
 * the battle from finding an opponent to its end (`battles/play/<battle>`), and my code in it after (`battles/code/<battle>`).
 */
export const BATTLE_ROUTE = /^battles\/(new(?:\/computer)?|with\/[a-z0-9]{10}|join\/[a-z0-9]{10}|(?:play|code)\/[a-z0-9][a-z0-9-]{0,63})$/;

/** Screens that came after the first sites had saved their settings: core put these at the end of what a site had. */
const CAME_LATER: ReadonlySet<string> = new Set(["core-cs", "blog", "achievements", "ide", "hall-of-fame", "pricing", "referral", "help", "saved-code", "reports", "posts", "account"]);

/** Whether nobody has moved a screen in the settings: they are as core lists them, or so with the later ones at the end. */
function inOwnOrder(ids: readonly string[]): boolean {
  const rising = (list: readonly string[]) => {
    const at = list.map((id) => (LEARN_SCREEN_IDS as readonly string[]).indexOf(id));
    return at.every((n, i) => i === 0 || at[i - 1]! < n);
  };
  const end = ids.findIndex((id) => CAME_LATER.has(id));
  return rising(ids) || (end !== -1 && ids.slice(end).every((id) => CAME_LATER.has(id)) && rising(ids.slice(0, end)) && rising(ids.slice(end)));
}

/** What a screen's setting comes to: the leaderboard's page is nothing while the site has not opened the board (`features.leaderboard`). */
export const shownState = (config: LearnConfig, setting: LearnScreenSetting): LearnScreenSetting["state"] => (setting.id === "leaderboard" && !config.features.leaderboard ? "off" : setting.state);

/**
 * The screens the side bar, the phone's "More" sheet and Ctrl+K offer: those Learn's settings have on or "Soon"
 * (launch.ts). In this file's order, the mock's, until staff move a screen in the settings: then in theirs (the side bar
 * keeps its groups).
 */
export const navScreens = (config: LearnConfig): readonly LearnScreen[] => {
  const listed = config.screens.flatMap((setting) => {
    const state = shownState(config, setting);
    const screen = state === "off" ? undefined : LEARN_SCREENS.find((s) => s.id === setting.id);
    return screen === undefined ? [] : [state === "soon" ? { ...screen, soon: true } : screen];
  });
  const untouched = inOwnOrder(config.screens.map((setting) => setting.id));
  const place = (screen: LearnScreen) => LEARN_SCREENS.findIndex((s) => s.id === screen.id);
  return withProjects(config, untouched ? listed.sort((a, b) => place(a) - place(b)) : listed);
};

const PROBLEM_PAGES: ReadonlySet<string> = new Set(["practice", "ml", "web", "fde", "lld", "hld"]);
/** With the switch `projects` on, Projects is among what a learner comes for, after the pages of problems (PROJECTS-PLAN.md §12, 1); off, it is under More. */
function withProjects(config: LearnConfig, screens: readonly LearnScreen[]): readonly LearnScreen[] {
  const build = config.features.projects ? screens.find((s) => s.id === "build") : undefined;
  if (build === undefined) return screens;
  const rest = screens.filter((s) => s !== build);
  const at = rest.reduce((last, s, i) => (PROBLEM_PAGES.has(s.id) ? i + 1 : last), 0);
  return [...rest.slice(0, at), { ...build, group: "main" }, ...rest.slice(at)];
}

/** A lesson (K2-4): not in the side bar, it opens from the sheet, Aaj or a note; it belongs to Seekho. */
export const LESSON_SCREEN: LearnScreen = {
  id: "lessons",
  group: "main",
  under: "courses",
  icon: BookOpen,
  title: ["Lesson"],
  desc: ["Read, check yourself, note"],
};

/** A problem's workspace (K2-5): it opens from Aaj, the sheet, Abhyas, the problem of the day or a list; it belongs to its page of problems. */
export const PROBLEM_SCREEN: LearnScreen = {
  id: "problems",
  group: "main",
  under: "practice",
  icon: CodeXml,
  title: ["Problem workspace"],
  desc: ["Problem and code; Sahayak opens a third pane"],
};

/** A problem's editorial on a page of its own (lane 2F, decision 22): in the shell, with the side bar; it belongs to Abhyas. */
export const EDITORIAL_SCREEN: LearnScreen = {
  id: "editorial",
  group: "main",
  under: "practice",
  icon: BookOpen,
  title: ["Editorial"],
  desc: ["The editorial, step by step"],
};

/** A problem's screens belong to the page its problem is on: DSA, ML, Web, FDE, LLD or HLD Problems. */
const ON_PAGE = new Map(
  [PROBLEM_SCREEN, EDITORIAL_SCREEN].map((screen) => [screen, { dsa: screen, ml: { ...screen, under: FAMILY_SCREEN.ml }, web: { ...screen, under: FAMILY_SCREEN.web }, fde: { ...screen, under: FAMILY_SCREEN.fde }, lld: { ...screen, under: FAMILY_SCREEN.lld }, hld: { ...screen, under: FAMILY_SCREEN.hld } }] as const),
);
const onPageOf = (screen: LearnScreen, slug: string): LearnScreen => ON_PAGE.get(screen)![familyOf(slug)];

/** A problem's editorial: `problems/<problem>/editorial`. */
export const EDITORIAL_ROUTE = /^problems\/([a-z0-9][a-z0-9-]{0,120})\/editorial$/;

/** Where a problem's editorial opens, with the query a page is read in (`?course=`). */
export const editorialPath = (slug: string, query = ""): string => `problems/${slug}/editorial${query}`;

/** Addresses below a screen: `sheet/<track>` and `lessons/<lesson>` (K2-4), `problems/<problem>` (K2-5), `aptitude/<topic>` and `aptitude/misses` (K2-8), `course/<course>` (courses.ts), `roadmap/<hub>` (TP1). */
export const SUB_ROUTE = /^(sheet|lessons|problems|aptitude|course|roadmap)\/([a-z0-9][a-z0-9-]{0,120})$/;

/**
 * Addresses below a lane's screen (docs/learn/launch/tp-all/SEAM.md), one or two parts: `achievements/rewards`,
 * `aptitude/<topic>/<set>`. The page gets what follows the screen (lane-pages.tsx). While the screen is off such an
 * address is not Learn's, as before the lanes: the current site may have it (`companies/<company>`; launch.ts).
 * `contest/<contest>` and its pages are the contests screen's (lane F): the contest app opens Learn for them while
 * `contestShell` is on (contest/ContestApp.tsx). A finding's page has three parts: `contest/<contest>/integrity/<case>`.
 */
export const LANE_ROUTE = /^(achievements|plan|lists|notes|profile|companies|experiences|posts|account|help|reports|aptitude|core-cs|ide|saved-code|blog|pricing|referral|hall-of-fame|contest|contests|stage-tests|build|interview|ai-track|labs|pramaan|battles)\/([a-z0-9][a-z0-9-]{0,120}(?:\/[a-z0-9][a-z0-9-]{0,120})?|(?<=^contest\/)[a-z0-9][a-z0-9-]{0,120}\/integrity\/[A-Za-z0-9_-]{1,64})$/;

/** A problem of a practice contest that runs (LearnRound.tsx): a focus screen. */
export const ROUND_WORK_ROUTE = /^contests\/([a-z0-9][a-z0-9-]{0,120})\/([a-z0-9][a-z0-9-]{0,120})$/;

/** The screen a route belongs to: its own, the sheet's for `sheet/<track>` (aptitude's for `aptitude/<topic>`, a course's page for `course/<course>`), a lesson's for `lessons/<slug>`, the workspace for `problems/<slug>`, the editorial's for `problems/<slug>/editorial`. */
export function screenOfRoute(route: string | null): LearnScreen | undefined {
  if (route === null) return undefined;
  const editorial = EDITORIAL_ROUTE.exec(route);
  if (editorial !== null) return onPageOf(EDITORIAL_SCREEN, editorial[1]!);
  if (TEST_WORK_ROUTE.test(route)) return STAGE_TESTS_SCREEN;
  const sub = SUB_ROUTE.exec(route);
  if (sub === null) {
    const lane = LANE_ROUTE.exec(route)?.[1];
    return screenById(lane === "contest" ? "contests" : (lane ?? route));
  }
  return sub[1] === "lessons" ? LESSON_SCREEN : sub[1] === "problems" ? onPageOf(PROBLEM_SCREEN, sub[2]!) : screenById(sub[1]!);
}

/** The phone's bottom tab a screen belongs to (LearnApp BottomTabs): its own, else that of the screen it is under. */
export const tabOf = (id: string): string => screenById(id)?.under ?? id;

// TP1 lanes: each lane's screen helpers in its own block (TP1-PLAN §0.8).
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
// ---- end L5b ----
