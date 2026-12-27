import type { PlanCard, PlanHistoryEntry, PlannerDashboard, PlannerSetup, PlannerTask, ReviewSubject, SprintDetail, TaskBarView } from "@parikshaa/core/browser";
import type { Handler } from "./fake-api.tsx";

/** Lane C's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. No plan, unless a test says so. */

export const SETUP: PlannerSetup = {
  landing: {
    headline: "A study plan that fits your week",
    line: "Say what you want and when you are free.",
    cta: "Make my plan",
    demo: true,
    steps: ["Your answers", "The plan is made", "Week by week", "A day's work", "The clock", "Where you stand", "A day that slips"].map((title) => ({ title, line: `${title}, in a line.` })),
  },
  ask: {
    heading: "What are you preparing for?",
    placeholder: "Your goal, your date and how much time you have",
    examples: [
      { title: "Campus placement in 3 months", text: "Campus placement in 3 months, 2 hours a day." },
      { title: "Starting from zero", text: "Starting from zero, 45 minutes a day." },
    ],
  },
  questions: [
    { id: "aim", text: "What are you preparing for?", options: [{ id: "first-job", label: "My first job" }, { id: "switch", label: "A job change" }] },
    { id: "experience", text: "How much work experience do you have?", options: [{ id: "student", label: "Still studying" }, { id: "0-2", label: "0 to 2 years" }] },
  ],
  codeLangs: ["cpp", "java"],
  templates: [{ id: "campus", name: "Campus placement", blurb: "At a steady pace.", days: 90, dailyMinutes: 120, weekendMinutes: 180, offDays: [], subjects: [{ subject: "dsa", level: "basics" }] }],
  subjects: [
    {
      id: "dsa",
      name: "Data structures and algorithms",
      blurb: "Lessons and problems.",
      recommended: true,
      levels: [
        { id: "zero", label: "New to coding", hint: "With every lesson", minutes: 6000, tasks: 200 },
        { id: "basics", label: "I know a language", hint: "From arrays on", minutes: 3000, tasks: 100 },
      ],
    },
    { id: "sql", name: "SQL", blurb: "Queries and joins.", recommended: false, levels: [{ id: "full", label: "From the start", hint: "", minutes: 600, tasks: 20 }] },
  ],
  note: "System design is not covered yet.",
  breaks: { on: true, maxDays: 14, perPlan: 3 },
  companies: true,
};

export const REVIEW: readonly ReviewSubject[] = [
  {
    id: "dsa",
    name: "Data structures and algorithms",
    level: "I know a language",
    minutes: 135,
    done: 2,
    locked: 0,
    sections: [
      {
        title: "Array techniques",
        minutes: 135,
        modules: [
          {
            key: "module:dsa:s1-m1",
            title: "Prefix sums",
            minutes: 75,
            done: 2,
            items: [
              { key: "lesson:prefix-sums", title: "Prefix sums: the idea", kind: "lesson", minutes: 35, difficulty: null },
              { key: "problem:range-sum", title: "Range sum", kind: "problem", minutes: 40, difficulty: "medium" },
            ],
          },
          { key: "module:dsa:s1-m2", title: "Two pointers", minutes: 60, done: 0, items: [{ key: "problem:container", title: "Widest container", kind: "problem", minutes: 60, difficulty: "hard" }] },
        ],
      },
    ],
  },
];

export const plannerTask = (id: string, title: string, extra: Partial<PlannerTask> = {}): PlannerTask => ({
  id,
  day: "2026-10-27",
  sprint: 2,
  kind: "practice",
  quiz: false,
  title,
  topic: "Prefix sums",
  askedBy: [],
  estMinutes: 40,
  spentSeconds: 0,
  done: false,
  movedFrom: null,
  link: { kind: "problem", slug: id },
  difficulty: "medium",
  ...extra,
});

const TASKS = [
  plannerTask("prefix-sums", "Prefix sums: the idea", { kind: "learn", done: true, spentSeconds: 1620, estMinutes: 35, difficulty: null, link: { kind: "lesson", slug: "prefix-sums" } }),
  plannerTask("range-sum", "Range sum"),
  plannerTask("container", "Widest container", { topic: "Two pointers", estMinutes: 60, difficulty: "hard" }),
];

export const DASHBOARD: PlannerDashboard = {
  id: "campus",
  name: "Campus placement",
  startedOn: "2026-10-20",
  deadline: "2027-01-18",
  finishOn: "2027-01-10",
  onTrack: true,
  dailyMinutes: 120,
  weekendMinutes: 180,
  offDays: [],
  dayMinutes: [180, 120, 120, 120, 120, 120, 180],
  spans: [],
  finished: false,
  overall: { percent: 31, sprintsDone: 1, sprints: 3, done: 21, total: 66, spentMinutes: 830, plannedMinutes: 2280 },
  sprint: 2,
  sprints: [
    { n: 1, from: "2026-10-20", to: "2026-10-26", topics: ["Arrays", "Hashing"], minutes: 780, done: 20, total: 20, state: "done", wrapped: true },
    { n: 2, from: "2026-10-27", to: "2026-11-02", topics: ["Prefix sums", "Two pointers"], minutes: 800, done: 1, total: 24, state: "now", wrapped: false },
    { n: 3, from: "2026-11-03", to: "2026-11-09", topics: ["Trees"], minutes: 700, done: 0, total: 22, state: "next", wrapped: false },
  ],
  days: [
    { day: "2026-10-27", no: 1, state: "today", minutes: 135, done: 1, total: 3 },
    { day: "2026-10-28", no: 2, state: "next", minutes: 120, done: 0, total: 3 },
    { day: "2026-10-29", no: 3, state: "off", minutes: 0, done: 0, total: 0 },
  ],
  today: { day: "2026-10-27", tasks: TASKS, spentMinutes: 27, scheduledMinutes: 135 },
  missed: [],
  missedTotal: 0,
  onBreak: null,
  breaks: { on: true, left: 3, maxDays: 14 },
  next: TASKS[1]!,
};

export const SPRINT: SprintDetail = {
  sprint: DASHBOARD.sprints[1]!,
  days: [
    { ...DASHBOARD.days[0]!, tasks: TASKS },
    { ...DASHBOARD.days[1]!, tasks: [plannerTask("window", "Longest window", { day: "2026-10-28" })] },
    { ...DASHBOARD.days[2]!, tasks: [] },
  ],
  wrap: null,
  quiz: null,
};

const LATER = plannerTask("window", "Longest window", { day: "2026-10-28", topic: "Two pointers" });
/** The open prep's tasks: a week gone by, today's three, and one tomorrow. */
export const PLAN_TASKS: readonly PlannerTask[] = [plannerTask("first", "The first one", { day: "2026-10-20", sprint: 1, topic: "Arrays", done: true, difficulty: "easy" }), ...TASKS, LATER];

export const PLANS: readonly PlanCard[] = [
  { id: "campus", name: "Campus placement", open: true, mode: "sprints", startedOn: "2026-10-20", deadline: "2027-01-18", finishOn: "2027-01-10", done: 21, total: 66, missed: 0, weeks: [{ from: "2026-10-19", done: 20, total: 20 }, { from: "2026-11-02", done: 1, total: 46 }], next: "Range sum" },
  { id: "gate", name: "GATE CS", open: false, mode: "sprints", startedOn: "2026-10-01", deadline: "2027-02-06", finishOn: "2027-02-01", done: 4, total: 40, missed: 2, weeks: [{ from: "2026-10-05", done: 4, total: 40 }], next: "Paging" },
];

export const HISTORY: readonly PlanHistoryEntry[] = [
  { id: "h2", on: "2026-10-26", kind: "off", span: { from: "2026-10-29", to: "2026-10-29", minutes: 0, reason: "Going home" }, dayMinutes: null, task: null, moved: 12, lastDayWas: "2027-01-09", lastDay: "2027-01-10", undo: true },
  { id: "h1", on: "2026-10-22", kind: "move", span: null, dayMinutes: null, task: { title: "Range sum", day: "2026-10-27" }, moved: 1, lastDayWas: "2027-01-09", lastDay: "2027-01-09", undo: false },
];

export const BAR: TaskBarView = { current: TASKS[1]!, tasks: TASKS, running: null, dayMinutes: 135 };

export const ESTIMATE = { tasks: 3, minutes: 135, startOn: "2026-10-27", finishOn: "2026-11-08", deadline: "2027-01-25", fits: true, sprints: 2, minutesToFit: null, tasksThatFit: null, companies: [] as readonly string[] } as const;

export const PLANNER_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/planner/setup": () => ({ body: SETUP }),
  "GET /practice/demo/planner/draft": () => ({ body: { draft: null, best: null, allowed: true } }),
  "PUT /practice/demo/planner/draft": () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: "campus" } }),
  "DELETE /practice/demo/planner/draft": () => ({ body: { ok: true } }),
  "GET /practice/demo/planner": () => ({ body: { mode: null, plan: null } }),
  "GET /practice/demo/planner/plans": () => ({ body: { plans: [] } }),
  "GET /practice/demo/planner/tasks": () => ({ body: { plan: DASHBOARD.id, today: DASHBOARD.today.day, tasks: PLAN_TASKS } }),
  "GET /practice/demo/planner/history": () => ({ body: { changes: HISTORY } }),
  "POST /practice/demo/planner/adjust": () => ({ body: { was: "2027-01-10", finishOn: "2027-01-12", moved: 0, added: 0, shifted: 27, moreMinutes: 0 } }),
  "GET /practice/demo/planner/sprints/2": () => ({ body: SPRINT }),
  "GET /practice/demo/planner/task": () => ({ body: { bar: null } }),
  "POST /practice/demo/planner/timer": () => ({ body: { ok: true } }),
};
