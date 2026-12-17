import {
  BadgeCheck,
  Bot,
  Brain,
  Bug,
  CalendarCheck,
  CalendarRange,
  Database,
  GraduationCap,
  Hammer,
  House,
  Library,
  Mic,
  NotebookPen,
  RotateCcw,
  Route,
  Trophy,
  UserRound,
  Zap,
} from "lucide-react";
import { Bookmark, BookOpen, BriefcaseBusiness, Building2, CodeXml, ListChecks, MessagesSquare, Target, Users, type LearnIcon } from "./icons.tsx";
import type { LearnConfig } from "@parikshaa/core/browser";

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

export type GroupId = "today" | "learn" | "practice" | "career" | "mine";

export interface LearnGroup {
  readonly id: GroupId;
  readonly name: Tri;
}

export interface LearnScreen {
  readonly id: string;
  readonly group: GroupId;
  readonly icon: LearnIcon;
  readonly title: Tri;
  readonly desc: Tri;
  /** The screen whose side-bar entry, tab and crumb a child screen marks (a course's page is under Courses). */
  readonly under?: string;
  /** Marked "Soon" in Learn's settings (navScreens): shown with the mark, and its page says it is coming. */
  readonly soon?: boolean;
}

/** The side bar's groups, in order. Aaj's group has no heading of its own. */
export const LEARN_GROUPS: readonly LearnGroup[] = [
  { id: "today", name: ["Today"] },
  { id: "learn", name: ["Learn"] },
  { id: "practice", name: ["Practice"] },
  { id: "career", name: ["Career"] },
  { id: "mine", name: ["Mine"] },
];

const s = (screen: LearnScreen) => screen;

export const LEARN_SCREENS: readonly LearnScreen[] = [
  // today
  s({ id: "aaj", group: "today", icon: House, title: ["Today"], desc: ["What to do now"] }),
  s({ id: "plan", group: "today", icon: CalendarRange, title: ["My plan"], desc: ["Sprints, days, missed days"] }),
  s({ id: "revision", group: "today", icon: RotateCcw, title: ["Revision"], desc: ["Cards due today and mistake notebook"] }),
  s({ id: "daily", group: "today", icon: Zap, title: ["Daily 10"], desc: ["Ten one-minute questions on the phone"] }),
  // learn
  s({ id: "courses", group: "learn", icon: Library, title: ["Courses"], desc: ["Every course by goal and subject"] }),
  s({ id: "roadmap", group: "learn", icon: Route, title: ["Roadmaps"], desc: ["Role roadmap you can follow"] }),
  s({ id: "ai-track", group: "learn", icon: Bot, title: ["Working with AI"], desc: ["Skill track: context, plan, diff, tests, when not to use AI"] }),
  // practice
  s({ id: "practice", group: "practice", icon: Target, title: ["Practice"], desc: ["Tracks, sheets, today's problem"] }),
  s({ id: "sheet", group: "practice", icon: ListChecks, title: ["DSA sheet"], desc: ["Step-by-step problem sheet"] }),
  s({ id: "sql", group: "practice", icon: Database, title: ["SQL"], desc: ["Same workspace as DSA: question, query, Sahayak"] }),
  s({ id: "aptitude", group: "practice", icon: Brain, title: ["Aptitude"], desc: ["Quant, logical, verbal, mocks"] }),
  s({ id: "potd", group: "practice", icon: CalendarCheck, title: ["Problem of the day"], desc: ["One problem a day, streak calendar"] }),
  s({ id: "ai-drill", group: "practice", icon: Bug, title: ["Catch the AI"], desc: ["Five-minute daily drill on AI code that is almost right"] }),
  s({ id: "contests", group: "practice", icon: Trophy, title: ["Contests"], desc: ["Proctored contests, rating"] }),
  // career
  s({ id: "companies", group: "career", icon: Building2, title: ["Companies"], desc: ["Prep by company, with sources"] }),
  s({ id: "experiences", group: "career", icon: MessagesSquare, title: ["Interview experiences"], desc: ["Round-by-round, checked"] }),
  s({ id: "build", group: "career", icon: Hammer, title: ["Build"], desc: ["Projects and labs you ship"] }),
  s({ id: "interview", group: "career", icon: Mic, title: ["Mock interview"], desc: ["Without AI or with AI; rubric with evidence"] }),
  s({ id: "pramaan", group: "career", icon: BadgeCheck, title: ["Pramaan"], desc: ["Proctored skill certificates"] }),
  s({ id: "profile", group: "career", icon: UserRound, title: ["Profile"], desc: ["Verified vs self-declared"] }),
  s({ id: "jobs", group: "career", icon: BriefcaseBusiness, title: ["Jobs & resume"], desc: ["Jobs, applications, resume check"] }),
  // mine
  s({ id: "lists", group: "mine", icon: Bookmark, title: ["My lists"], desc: ["Problem lists"] }),
  s({ id: "notes", group: "mine", icon: NotebookPen, title: ["Notes"], desc: ["Notes from your own mistakes"] }),
  s({ id: "community", group: "mine", icon: Users, title: ["Community"], desc: ["Discussions and study groups"] }),
];

/**
 * A course's page, under Courses (courses.ts): the mock's `course` screen, a
 * child of Courses and not in the side bar. Its address is
 * /practice/<site>/course/<course>; /practice/<site>/course goes on to the
 * course this device last opened.
 */
export const COURSE_SCREEN: LearnScreen = {
  id: "course",
  group: "learn",
  icon: GraduationCap,
  title: ["Course"],
  desc: ["Stages, chapters, lessons and problems"],
  under: "courses",
};

export const screenById = (id: string): LearnScreen | undefined => (id === COURSE_SCREEN.id ? COURSE_SCREEN : LEARN_SCREENS.find((screen) => screen.id === id));

/**
 * The screens the side bar, the phone's "Aur" sheet and Ctrl+K offer: those Learn's settings have on or "Soon"
 * (launch.ts), in the settings' order (the side bar keeps its groups). Every screen, in LEARN_SCREENS' order, for
 * the full app's settings.
 */
export const navScreens = (config: LearnConfig): readonly LearnScreen[] =>
  config.screens.flatMap((setting) => {
    const screen = setting.state === "off" ? undefined : LEARN_SCREENS.find((s) => s.id === setting.id);
    return screen === undefined ? [] : [setting.state === "soon" ? { ...screen, soon: true } : screen];
  });

/** A lesson (K2-4): not in the side bar, it opens from the sheet, Aaj or a note; it belongs to Seekho. */
export const LESSON_SCREEN: LearnScreen = {
  id: "lessons",
  group: "learn",
  icon: BookOpen,
  title: ["Lesson"],
  desc: ["Read, check yourself, note"],
};

/** A problem's workspace (K2-5): it opens from Aaj, the sheet, Abhyas, the problem of the day or a list; it belongs to Abhyas. */
export const PROBLEM_SCREEN: LearnScreen = {
  id: "problems",
  group: "practice",
  icon: CodeXml,
  title: ["Problem workspace"],
  desc: ["Problem and code; Sahayak opens a third pane"],
};

/** A problem's editorial on a page of its own (lane 2F, decision 22): in the shell, with the side bar; it belongs to Abhyas. */
export const EDITORIAL_SCREEN: LearnScreen = {
  id: "editorial",
  group: "practice",
  icon: BookOpen,
  title: ["Editorial"],
  desc: ["The editorial, step by step"],
};

/** A problem's editorial: `problems/<problem>/editorial`. */
export const EDITORIAL_ROUTE = /^problems\/([a-z0-9][a-z0-9-]{0,120})\/editorial$/;

/** Where a problem's editorial opens, with the query a page is read in (`?course=`). */
export const editorialPath = (slug: string, query = ""): string => `problems/${slug}/editorial${query}`;

/** Addresses below a screen: `sheet/<track>` and `lessons/<lesson>` (K2-4), `problems/<problem>` (K2-5), `aptitude/<topic>` and `aptitude/misses` (K2-8), `course/<course>` (courses.ts), `roadmap/<hub>` (TP1). */
export const SUB_ROUTE = /^(sheet|lessons|problems|aptitude|course|roadmap)\/([a-z0-9][a-z0-9-]{0,120})$/;

/** The screen a route belongs to: its own, the sheet's for `sheet/<track>` (aptitude's for `aptitude/<topic>`, a course's page for `course/<course>`), a lesson's for `lessons/<slug>`, the workspace for `problems/<slug>`, the editorial's for `problems/<slug>/editorial`. */
export function screenOfRoute(route: string | null): LearnScreen | undefined {
  if (route === null) return undefined;
  if (EDITORIAL_ROUTE.test(route)) return EDITORIAL_SCREEN;
  const sub = SUB_ROUTE.exec(route);
  if (sub === null) return screenById(route);
  return sub[1] === "lessons" ? LESSON_SCREEN : sub[1] === "problems" ? PROBLEM_SCREEN : screenById(sub[1]!);
}

/** The screen a phone's bottom tab stands for: Aaj, Seekho (its group) and Abhyas (its group). */
export const tabOf = (id: string): "aaj" | "learn" | "practice" | null => {
  const group = screenById(id)?.group;
  return id === "aaj" ? "aaj" : group === "learn" ? "learn" : group === "practice" ? "practice" : null;
};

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
