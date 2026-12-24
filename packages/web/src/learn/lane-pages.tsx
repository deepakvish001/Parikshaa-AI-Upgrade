import { lazy, type ReactNode } from "react";
import { LANE_ROUTE } from "./screens.ts";

/**
 * The pages TP2 to TP8's lanes own (docs/learn/launch/tp-all/SEAM.md): each a chunk of its own, given what follows its screen in the address
 * (`achievements/rewards` gives `rewards`, `help/a/b` gives `a/b`; null for the screen itself). The shell (LearnApp.tsx)
 * asks `lanePage` first, so a lane adds a page or a sub-address without touching it.
 */
export interface LanePageProps {
  readonly sub: string | null;
}

// ---- Lane A ----
const Achievements = lazy(() => import("./LearnAchievements.tsx").then((m) => ({ default: m.Achievements })));
// ---- Lane C ----
const Planner = lazy(() => import("./LearnPlanner.tsx").then((m) => ({ default: m.Planner })));
// ---- Lane D ----
const Lists = lazy(() => import("./LearnMine.tsx").then((m) => ({ default: m.Lists })));
const Notes = lazy(() => import("./LearnMine.tsx").then((m) => ({ default: m.Notes })));
const Profile = lazy(() => import("./LearnProfile.tsx").then((m) => ({ default: m.Profile })));
const Companies = lazy(() => import("./LearnCompanies.tsx").then((m) => ({ default: m.Companies })));
const Experiences = lazy(() => import("./LearnExperiences.tsx").then((m) => ({ default: m.Experiences })));
const Posts = lazy(() => import("./LearnPosts.tsx").then((m) => ({ default: m.Posts })));
// ---- Lane E ----
const MyAccount = lazy(() => import("./LearnMyAccount.tsx").then((m) => ({ default: m.MyAccount })));
const Help = lazy(() => import("./LearnHelp.tsx").then((m) => ({ default: m.Help })));
const Reports = lazy(() => import("./LearnReports.tsx").then((m) => ({ default: m.Reports })));
// ---- Lane F ----
const Contests = lazy(() => import("./LearnContests.tsx").then((m) => ({ default: m.Contests })));
const ContestPage = lazy(() => import("./LearnContests.tsx").then((m) => ({ default: m.ContestPage })));
// ---- Lane G ----
const Aptitude = lazy(() => import("./LearnAptitude.tsx").then((m) => ({ default: m.Aptitude })));
const CoreCs = lazy(() => import("./LearnCoreCs.tsx").then((m) => ({ default: m.CoreCs })));
const Ide = lazy(() => import("./LearnIde.tsx").then((m) => ({ default: m.Ide })));
const SavedCode = lazy(() => import("./LearnSavedCode.tsx").then((m) => ({ default: m.SavedCode })));
// ---- Lane H ----
const Blog = lazy(() => import("./LearnBlog.tsx").then((m) => ({ default: m.Blog })));
const Pricing = lazy(() => import("./LearnPricing.tsx").then((m) => ({ default: m.Pricing })));
const Referral = lazy(() => import("./LearnReferral.tsx").then((m) => ({ default: m.Referral })));
const HallOfFame = lazy(() => import("./LearnHallOfFame.tsx").then((m) => ({ default: m.HallOfFame })));
// ---- end lanes ----

const PAGES: Readonly<Record<string, (sub: string | null) => ReactNode>> = {
  // ---- Lane A ----
  achievements: (sub) => <Achievements sub={sub} />,
  // ---- Lane C ----
  plan: (sub) => <Planner sub={sub} />,
  // ---- Lane D ----
  lists: () => <Lists />,
  notes: () => <Notes />,
  profile: (sub) => <Profile sub={sub} />,
  companies: (sub) => <Companies sub={sub} />,
  experiences: (sub) => <Experiences sub={sub} />,
  posts: (sub) => <Posts sub={sub} />,
  // ---- Lane E ----
  account: (sub) => <MyAccount sub={sub} />,
  help: (sub) => <Help sub={sub} />,
  reports: (sub) => <Reports sub={sub} />,
  // ---- Lane F ----
  contests: () => <Contests />,
  contest: (sub) => <ContestPage sub={sub} />,
  // ---- Lane G ----
  aptitude: (sub) => <Aptitude key={sub ?? ""} topic={sub} />,
  "core-cs": (sub) => <CoreCs sub={sub} />,
  ide: (sub) => <Ide sub={sub} />,
  "saved-code": (sub) => <SavedCode sub={sub} />,
  // ---- Lane H ----
  blog: (sub) => <Blog sub={sub} />,
  pricing: (sub) => <Pricing sub={sub} />,
  referral: (sub) => <Referral sub={sub} />,
  "hall-of-fame": (sub) => <HallOfFame sub={sub} />,
  // ---- end lanes ----
};

/** The lane's page for an address, or null when the address is not a lane's. */
export function lanePage(route: string): ReactNode {
  const below = LANE_ROUTE.exec(route);
  const id = below?.[1] ?? route;
  return Object.hasOwn(PAGES, id) ? PAGES[id]!(below?.[2] ?? null) : null;
}
