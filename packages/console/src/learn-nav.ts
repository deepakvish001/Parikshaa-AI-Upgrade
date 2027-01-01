/**
 * The practice site's admin in the console's nav, grouped as
 * docs/learn/ADMIN-PANEL.md §2 has it (TUF-PARITY-PLAN §4, TP0 Lane C). Each
 * group is one sidebar item; its pages are the tabs inside it. Review queue,
 * Factory and Notifications have no page yet, so they are not in the nav: an
 * empty entry would only say "later". Dashboard is the console's Home; the
 * proctored contests keep their own page.
 *
 * Small on purpose: the shell loads it with the console's first download.
 */

export type PracticeTab =
  | "site"
  | "learn"
  | "announcements"
  | "analytics"
  | "problems"
  | "tracks"
  | "lessons"
  | "upload"
  | "potd"
  | "plus"
  | "evals"
  | "sales"
  | "campus"
  | "companies"
  | "experiences"
  | "stories"
  | "store"
  | "contests"
  | "learners"
  // TP1: the content manager (P17/P26/P29a), the catalog builder, the picture library (P28) and peer-solution moderation.
  | "items"
  | "catalog"
  | "pictures"
  | "solutions"
  | LaneTab;

/** What a lane's tab asks of whoever opens it: a site permission, or one of the service desk's (docs/learn/ADMIN-PANEL.md §1). */
type LaneNeed = "content" | "read" | "manage" | "moderate" | "fulfil" | "support";

/**
 * TP2 to TP8's pages (docs/learn/launch/tp-all/SEAM.md; drawn by components/lane-tabs.tsx). A tab is in the nav once its
 * lane sets `built`: an empty page would only say "later".
 */
export const LANE_TABS = {
  // ---- Lane A ----
  badges: { needs: "manage", built: true },
  rewards: { needs: "fulfil", built: true },
  "whats-new": { needs: "read", built: true },
  // ---- Lane B ----
  leaderboard: { needs: "moderate", built: true },
  moderation: { needs: "moderate", built: true },
  // ---- Lane C ----
  planner: { needs: "content", built: true },
  // ---- Lane D ----
  space: { needs: "manage", built: true },
  // ---- Lane E ----
  support: { needs: "support", built: true },
  "help-pages": { needs: "support", built: true },
  // ---- Lane F ----
  "contest-rating": { needs: "content", built: true },
  // ---- Lane G ----
  "aptitude-sets": { needs: "content", built: true },
  // ---- Lane H ----
  pages: { needs: "content", built: true },
  referral: { needs: "manage", built: true },
  "hall-of-fame": { needs: "read", built: true },
  // ---- Verified solves and the Pramaan Score ----
  "score-appeals": { needs: "moderate", built: true },
  // ---- Projects ----
  projects: { needs: "content", built: true },
  // ---- Labs ----
  labs: { needs: "content", built: true },
  // ---- Taking content down ----
  takedowns: { needs: "content", built: true },
  // ---- end lanes ----
} as const satisfies Readonly<Record<string, { readonly needs: LaneNeed; readonly built: boolean }>>;
export type LaneTab = keyof typeof LANE_TABS;
export const isLaneTab = (tab: PracticeTab): tab is LaneTab => Object.hasOwn(LANE_TABS, tab);

export type LearnGroup = "content" | "learners" | "commerce" | "community" | "contests" | "ai" | "analytics" | "system";

/** The sidebar's Learn items, in ADMIN-PANEL §2's order: each with its tabs, labelled as the tab strip shows them. */
export const LEARN_GROUPS: readonly { readonly id: LearnGroup; readonly label: string; readonly tabs: readonly (readonly [PracticeTab, string])[] }[] = [
  {
    id: "content",
    label: "Content",
    tabs: [
      ["problems", "Problems"],
      ["tracks", "Tracks"],
      ["lessons", "Lessons"],
      ["upload", "Bulk upload"],
      ["potd", "Problem of the day"],
      ["items", "Content"],
      ["catalog", "Catalog"],
      ["pictures", "Pictures"],
      ["solutions", "Peer solutions"],
      ["projects", "Projects"],
      ["labs", "Labs"],
      ["takedowns", "Takedowns"],
      ["planner", "Plan templates"], // Lane C
      ["aptitude-sets", "Aptitude and quizzes"], // Lane G
      ["pages", "Landing and blog"], // Lane H
    ],
  },
  { id: "learners", label: "Learners", tabs: [
      ["learners", "Learners"],
      ["support", "Reports"], // Lane E
      ["help-pages", "Help pages"], // Lane E
    ] },
  {
    id: "commerce",
    label: "Commerce",
    tabs: [
      ["plus", "Plus"],
      ["sales", "Coupons and sales"],
      ["campus", "Campus"],
      ["store", "Coin store"],
      ["rewards", "Rewards"], // Lane A
      ["referral", "Referral"], // Lane H
    ],
  },
  {
    id: "community",
    label: "Community",
    tabs: [
      ["experiences", "Experiences"],
      ["companies", "Companies"],
      ["stories", "Success stories"],
      ["badges", "Badges and streaks"], // Lane A
      ["leaderboard", "Leaderboard"], // Lane B
      ["moderation", "Moderation"], // Lane B
      ["score-appeals", "Score appeals"],
      ["space", "Lists and profiles"], // Lane D
      ["hall-of-fame", "Hall of fame"], // Lane H
    ],
  },
  { id: "contests", label: "Practice contests", tabs: [
      ["contests", "Contests"],
      ["contest-rating", "Rating and practice"], // Lane F
    ] },
  { id: "ai", label: "AI", tabs: [["evals", "Sahayak evals"]] },
  { id: "analytics", label: "Analytics", tabs: [["analytics", "Analytics"]] },
  {
    id: "system",
    label: "Site settings",
    tabs: [
      ["site", "Site"],
      ["learn", "Learn settings"],
      ["announcements", "Announcements"],
      ["whats-new", "What's new"], // Lane A
    ],
  },
];

// Contests too: scheduling one puts its problems in front of learners (P06).
export const CONTENT_TABS: ReadonlySet<PracticeTab> = new Set(["problems", "tracks", "lessons", "upload", "potd", "contests", "items", "catalog", "pictures", "solutions"]);

/**
 * Tabs shown only while what they manage is on (TP1): the picture library once pictures are set up on the server
 * (P28), peer solutions while Learn's settings let learners list them. Each false until known.
 */
export interface PracticeTabShown {
  readonly pictures: boolean;
  readonly solutions: boolean;
}

/** Whether a tab that depends on the site's set-up is shown now. */
export const tabShown = (tab: PracticeTab, shown: PracticeTabShown): boolean => (isLaneTab(tab) ? LANE_TABS[tab].built : tab === "pictures" ? shown.pictures : tab === "solutions" ? shown.solutions : true);

export interface PracticeTabCan {
  /** Learn content (`content:read`). */
  readonly content: boolean;
  /** The site's other pages (`exam:read`). */
  readonly read: boolean;
  /** Coupons and sales (`org:manage`). */
  readonly manage: boolean;
  /** Learners' progress (`attempt:read`). */
  readonly learners: boolean;
  /** Moderate what learners share, peer solutions among it (`content:review`). Absent: as `content`. */
  readonly review?: boolean;
  /** The service desk's: moderate (`community:moderate`), send rewards (`rewards:fulfil`), answer reports (`support:manage`), two-step sign-in still to come included. Absent: not given. */
  readonly moderate?: boolean;
  readonly fulfil?: boolean;
  readonly support?: boolean;
}

/** Whether a tab is anyone's to see: Learn content's for its readers, the site's others for whoever reads the exams' side. */
export function tabAllowed(tab: PracticeTab, can: PracticeTabCan): boolean {
  if (isLaneTab(tab)) return can[LANE_TABS[tab].needs] ?? false;
  if (tab === "solutions") return can.content && (can.review ?? true);
  if (CONTENT_TABS.has(tab)) return can.content;
  if (tab === "learners") return can.learners;
  return can.read && (tab !== "sales" || can.manage);
}

/** A group's tabs this person may see (and, given `shown`, the ones the site's set-up shows now). */
export const groupTabs = (group: LearnGroup, can: PracticeTabCan, shown: PracticeTabShown = { pictures: false, solutions: false }) =>
  (LEARN_GROUPS.find((g) => g.id === group)?.tabs ?? []).filter(([tab]) => tabAllowed(tab, can) && tabShown(tab, shown));

// ---- TP1 L1 ----
// ---- end L1 ----
// ---- TP1 L6 ----
// ---- end L6 ----
// ---- TP1 L7 ----
// ---- end L7 ----
