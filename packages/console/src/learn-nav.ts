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
  | "discussion"
  // TP1: the content manager (P17/P26/P29a), the catalog builder, the picture library (P28) and peer-solution moderation.
  | "items"
  | "catalog"
  | "pictures"
  | "solutions";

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
    ],
  },
  { id: "learners", label: "Learners", tabs: [["learners", "Learners"]] },
  {
    id: "commerce",
    label: "Commerce",
    tabs: [
      ["plus", "Plus"],
      ["sales", "Coupons and sales"],
      ["campus", "Campus"],
      ["store", "Coin store"],
    ],
  },
  {
    id: "community",
    label: "Community",
    tabs: [
      ["discussion", "Discussion"],
      ["experiences", "Experiences"],
      ["companies", "Companies"],
      ["stories", "Success stories"],
    ],
  },
  { id: "contests", label: "Practice contests", tabs: [["contests", "Contests"]] },
  { id: "ai", label: "AI", tabs: [["evals", "Sahayak evals"]] },
  { id: "analytics", label: "Analytics", tabs: [["analytics", "Analytics"]] },
  {
    id: "system",
    label: "Site settings",
    tabs: [
      ["site", "Site"],
      ["learn", "Learn settings"],
      ["announcements", "Announcements"],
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
export const tabShown = (tab: PracticeTab, shown: PracticeTabShown): boolean => (tab === "pictures" ? shown.pictures : tab === "solutions" ? shown.solutions : true);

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
}

/** Whether a tab is anyone's to see: Learn content's for its readers, the site's others for whoever reads the exams' side. */
export function tabAllowed(tab: PracticeTab, can: PracticeTabCan): boolean {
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
