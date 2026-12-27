import { useCallback, useMemo } from "react";
import type { Tri } from "./screens.ts";

/**
 * Learn v2's words. Learn's chrome (menus, buttons, labels, messages, errors,
 * empty states) is English only (owner, 16 Dec 2026; earlier 3 Dec, decision
 * 5; tracker row 142u). Each text is a one-slot `Tri` read through `t`, so a
 * call site does not change shape; there is no language choice in Learn's
 * menu or its onboarding, and the app's language (i18n.tsx) never reaches it.
 *
 * What a learner reads (a lesson, a problem, an editorial, a quiz) is content,
 * in English or Hinglish (`hi-Latn`, tracker row 142q), with a reading
 * language of its own (text-lang.ts); it is marked `data-content`, so a check
 * of the chrome can leave it out. Nothing in Learn is in Devanagari.
 *
 * They come with Learn's own chunk, as the prep pages' words do
 * (practice/prep-text.ts), so the exam pages never carry them.
 */

/** Learn's chrome language: English, always. */
export type LearnLang = "en";

export const pick = (tri: Tri): string => tri[0];

/** Learn's chrome language (English, always) and `t` for a Tri. */
export function useLearnLang() {
  const lang: LearnLang = "en";
  const t = useCallback((tri: Tri) => pick(tri), []);
  return useMemo(() => ({ lang, t }), [lang, t]);
}

/** The shell's own words. A screen's title and description are in screens.ts. */
export const T = {
  skip: ["Skip to content"],
  nav: ["Learn menu"],
  // The logo shows "Parikshaa" in every language, so its name starts with that word (WCAG 2.5.3, label in name).
  home: ["Parikshaa Learn, today"],
  search: ["Search"],
  searchFor: ["Search problems, plans and pages"],
  focus: ["Focus"],
  focusWhy: ["Show only my prep"],
  searchDialog: ["Search and go"],
  searchField: ["Search pages"],
  searchHint: ["Type a page's name…"],
  goTo: ["Go to"],
  found: ["{n} pages"],
  nothing: ["Nothing found"],
  newHere: ["New here?"],
  makeOne: ["Make an account"],
  haveOne: ["Have an account?"],
  collapse: ["Narrow side bar"],
  expand: ["Wide side bar"],
  askSahayak: ["Ask Sahayak"],
  aiHeld: ["Sahayak is closed while a set is open. It is back once you hand the set in."],
  sahayak: ["Sahayak"],
  close: ["Close"],
  announcement: ["Announcement"],
  closeAnnouncement: ["Close this announcement"],
  more: ["More"],
  options: ["More options"],
  menu: ["Menu"],
  toLight: ["Paper (light)"],
  toDark: ["Black (dark)"],
  oldSite: ["Current practice site"],
  account: ["Your account"],
  breadcrumb: ["You are here"],
  opensSoon: ["This part opens soon. Until then, Today has your next step."],
  toToday: ["Go to Today"],
  notHereTitle: ["This page is not in Learn v2 yet"],
  notHereBody: ["Open it on the current practice site."],
  openOld: ["Open on the current site"],
  tabToday: ["Today"],
  tabPlan: ["My Prep"],
  tabPractice: ["Problems"],
  tabPlans: ["Plans"],
  tabContests: ["Contests"],
  tabCourses: ["Courses"],
  signedIn: ["Signed in"],
  phoneNav: ["Main tabs"],
  rail: ["Beside the page"],
  // A screen Learn's settings mark "Soon" (launch.ts): its page (its mark is AI.soon's word).
  soonTitle: ["Coming soon"],
  soonBody: ["This part of Learn opens soon. Until then, carry on from here."],
} as const satisfies Record<string, Tri>;

/**
 * The AI parts while they come with the paid plan (owner, 3 Dec 2026; tracker
 * row 142t): Sahayak's buttons carry "Soon", and its pane says what is free.
 */
export const AI = {
  soon: ["Soon"],
  title: ["Coming soon in paid plan"],
  what: ["Sahayak, the AI tutor, comes with the paid plan: hints that read your code, a review of your submission, and answers to your doubts."],
  free: ["Every course, lesson, problem and editorial is free now."],
} as const satisfies Record<string, Tri>;

/** Put values into a text's `{name}` places. */
export const fill = (text: string, values: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));

/** The words every screen's data shares: loading, failing, offline, signed out (DESIGN-SYSTEM §9, five states). */
export const D = {
  loading: ["Loading… a slow connection takes a few seconds."],
  failedTitle: ["This did not load"],
  failedBody: ["Nothing of yours is lost. Try again in a moment."],
  retry: ["Try again"],
  // The host checks the browser before it lets calls through: only loading the page passes that, never asking again.
  checkTitle: ["A quick security check is needed"],
  checkBody: ["Reload the page to go on. What you saved is safe."],
  reload: ["Reload"],
  // A dialog or a panel whose own file did not come.
  lostPart: ["That did not open. Check your connection and try again."],
  // A site that is closed or was never there: the API answers `not_found` for the site itself (owner, staging, 10 Nov 2026).
  siteMissingTitle: ["This practice site is closed or does not exist"],
  siteMissingBody: ["Check the address with your college or company. Trying again will not help until they open the site."],
  reference: ["Reference"],
  offlineTitle: ["You are offline."],
  offlineBody: ["What is on the page stays; it updates when the network is back."],
  offlineWait: ["This shows once the network is back."],
  signedOutTitle: ["Sign in to see your day"],
  signedOutBody: ["One account for Learn and the current practice site: the same plan and progress in both."],
  signIn: ["Sign in"],
  signOut: ["Sign out"],
  verified: ["Your email address is confirmed."],
  verifyFailed: ["This confirmation link is not valid. Ask for a new one below."],
  googleFailed: ["Signing in with Google did not work. Try again, or use your email."],
  verifyNeeded: ["Confirm your email to submit and comment: open the link we sent to {email}."],
  resend: ["Send the link again"],
  resent: ["Sent. Check your inbox and spam."],
  dismiss: ["Dismiss"],
} as const satisfies Record<string, Tri>;

/** Aaj's words (K2-1). `{name}` places are filled with `fill`. */
export const A = {
  dayOf: ["day {n} of {of}"],
  morning: ["Good morning, {name}."],
  afternoon: ["Good afternoon, {name}."],
  evening: ["Good evening, {name}."],
  left: ["{n} things left, about {m} min."],
  leftOne: ["1 thing left, about {m} min."],
  allDone: ["All of today's work is done."],
  nothingToday: ["Nothing is planned for today."],
  ahead: ["{n} days ahead"],
  aheadOne: ["1 day ahead"],
  onTrack: ["On track"],
  behind: ["{n} days behind"],
  behindOne: ["1 day behind"],
  dayOff: ["Day off today"],
  now: ["Now · task {i} of {n}"],
  min: ["{m} min"],
  resume: ["Resume"],
  start: ["Start"],
  askWhy: ["Ask why it fails"],
  tests: ["{passed} of {total} tests"],
  stWrong: ["Wrong answer"],
  stTime: ["Time limit"],
  stMemory: ["Memory limit"],
  stRuntime: ["Runtime error"],
  stCompile: ["Compile error"],
  stOther: ["Not accepted"],
  kLearn: ["Lesson"],
  kPractice: ["Problem"],
  kQuiz: ["Quiz"],
  kRevise: ["Revision"],
  kCustom: ["Your own task"],
  easy: ["Easy"],
  medium: ["Medium"],
  hard: ["Hard"],
  moved: ["moved from {date}"],
  todays: ["Today's tasks"],
  doneOf: ["{done} of {n} done"],
  then: ["Then"],
  done: ["Done"],
  open: ["Open"],
  heavy: ["Heavy day? Make today lighter."],
  lighter: ["Make lighter"],
  doneTitle: ["Today's work is done"],
  doneBody: ["Revision or the problem of the day, if you want more."],
  noPlanTitle: ["No plan yet"],
  noPlanBody: ["Pick a track, a deadline and your minutes a day; Today then shows each day's work."],
  makePlan: ["Make your plan"],
  week: ["This week"],
  readyFor: ["Ready for {company}"],
  readyBody: ["{solved} of the {of} problems {company} asked lately are solved."],
  streak: ["day streak"],
  freezes: ["{n} days off left"],
  comingUp: ["Coming up"],
  potd: ["Problem of the day"],
  solve: ["Solve"],
  solvedToday: ["solved today"],
  cards: ["{n} revision cards due"],
  cardsBody: ["Due today, a few minutes"],
  revise: ["Revise"],
  sprintTest: ["Sprint {n} test"],
  sprintBody: ["{done} of {tasks} tasks done"],
  live: ["Live now"],
  openContest: ["Open"],
  nothingAhead: ["Nothing coming up yet."],
  profile: ["Your profile"],
  join: ["Join free"],
} as const satisfies Record<string, Tri>;

// TP1 lanes: their pages' words, each lane in its own block (TP1-PLAN §0.8).
// ---- TP1 L2a ----
// ---- end L2a ----
// ---- TP1 L2b ----
// ---- end L2b ----
// ---- TP1 L3 ----
// ---- end L3 ----
// ---- TP1 L4b ----
// ---- end L4b ----
// ---- TP1 L5a ----
/** The dashboard's words (TP1 L5a; English only, plain strings: TP1-PLAN §0.2): the problem of the day card, the late-night greeting, pins, promos, topics, levels. */
export const DB = {
  lateNight: "Up late, {name}?",
  lateNightSub: "Keep it short tonight: what you learn settles while you sleep.",
  potd: "Problem of the day",
  left: "{h} h {m} m left",
  leftMin: "{m} m left",
  leftLabel: "Time left today, India time",
  solveNow: "Solve now",
  openAgain: "Open it again",
  solvedToday: "Solved today",
  pinned: "Pinned",
  pinAdd: "Pin a course",
  pinTitle: "Pin courses and sheets",
  pinHint: "Pin up to {n}. They stay on this device.",
  pinEdit: "Change pins",
  pinDone: "Done",
  pinFull: "{n} pinned: that is the most.",
  pinCourse: "Course",
  pinSheet: "Sheet",
  pinPlan: "Study plan",
  pinPlans: "Study plans ({n})",
  pinProgress: "{done} of {total} done",
  pinFirst: "Pin the courses you are on, to open them from here.",
  promoOpen: "Open",
  countPlans: "{n} plans made",
  countLearners: "{n} learners",
  countSolved: "{n} problems solved",
  topics: "Popular topics",
  topicProblems: "{n} problems",
  topicProblem: "1 problem",
  topicSolved: "{n} solved in 30 days",
  topicsAll: "All problems",
  sectionFailed: "This part did not load. Nothing of yours is lost.",
  retry: "Try again",
  levels: "Problems solved by level",
  levelsShort: "Your levels",
  subject: "Subject",
  sDsa: "DSA",
  sSql: "SQL",
  sMcq: "Quizzes",
  levelsFirst: "Solve your first problem and it shows here, by level.",
} as const;
// ---- end L5a ----
// ---- TP1 L5b ----
// ---- end L5b ----
