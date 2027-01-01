import type { ComponentType, ReactNode } from "react";
import { chunk, fromChunk, knowChunks, type Chunk } from "./screen-chunks.tsx";
import { LANE_ROUTE, TEST_WORK_ROUTE } from "./screens.ts";

/**
 * The pages TP2 to TP8's lanes own (docs/learn/launch/tp-all/SEAM.md): each a chunk of its own, given what follows its screen in the address
 * (`achievements/rewards` gives `rewards`, `help/a/b` gives `a/b`; null for the screen itself). The shell (LearnApp.tsx)
 * asks `lanePage` first, so a lane adds a page or a sub-address without touching it.
 */
export interface LanePageProps {
  readonly sub: string | null;
}

const chunks: Record<string, Chunk<unknown>> = {};
/** A screen's page from its chunk, which is also fetched early: with the shell for its own address, and when the pointer comes to a link to it. */
function page<M, P extends object>(id: string, get: () => Promise<M>, pick: (m: M) => ComponentType<P>): ComponentType<P> {
  const from = chunk(get);
  chunks[id] = from;
  return fromChunk(from, pick);
}

// ---- Lane A ----
const Achievements = page("achievements", () => import("./LearnAchievements.tsx"), (m) => m.Achievements);
// ---- Lane B ----
const Leaderboard = page("leaderboard", () => import("./LearnLeaderboard.tsx"), (m) => m.Leaderboard);
// ---- Lane C ----
const Planner = page("plan", () => import("./LearnPlanner.tsx"), (m) => m.Planner);
// ---- Lane D ----
const Lists = page("lists", () => import("./LearnLists.tsx"), (m) => m.MyLists);
const Notes = page("notes", () => import("./LearnMine.tsx"), (m) => m.Notes);
const Profile = page("profile", () => import("./LearnProfile.tsx"), (m) => m.Profile);
const Companies = page("companies", () => import("./LearnCompanies.tsx"), (m) => m.Companies);
const Experiences = page("experiences", () => import("./LearnExperiences.tsx"), (m) => m.Experiences);
const Posts = page("posts", () => import("./LearnPosts.tsx"), (m) => m.Posts);
// ---- Lane E ----
const MyAccount = page("account", () => import("./LearnMyAccount.tsx"), (m) => m.MyAccount);
const Help = page("help", () => import("./LearnHelp.tsx"), (m) => m.Help);
const Reports = page("reports", () => import("./LearnReports.tsx"), (m) => m.Reports);
// ---- Lane F ----
const Contests = page("contests", () => import("./LearnContests.tsx"), (m) => m.Contests);
const ContestPage = page("contest", () => import("./LearnContests.tsx"), (m) => m.ContestPage);
const Round = page("round", () => import("./LearnRound.tsx"), (m) => m.Round);
/** A problem of a practice contest that runs: a focus screen. */
export const RoundWorkspace = page("round", () => import("./LearnRound.tsx"), (m) => m.RoundWorkspace);
// ---- Lane G ----
const Aptitude = page("aptitude", () => import("./LearnAptitudeTopics.tsx"), (m) => m.AptitudeHome);
const CoreCs = page("core-cs", () => import("./LearnCoreCs.tsx"), (m) => m.CoreCs);
const Ide = page("ide", () => import("./LearnIde.tsx"), (m) => m.Ide);
const SavedCode = page("saved-code", () => import("./LearnSavedCode.tsx"), (m) => m.SavedCode);
// ---- Lane H ----
const Blog = page("blog", () => import("./LearnBlog.tsx"), (m) => m.Blog);
const Pricing = page("pricing", () => import("./LearnPricing.tsx"), (m) => m.Pricing);
const Referral = page("referral", () => import("./LearnReferral.tsx"), (m) => m.Referral);
const HallOfFame = page("hall-of-fame", () => import("./LearnHallOfFame.tsx"), (m) => m.HallOfFame);
// ---- Stage tests ----
const stageTests = () => import("./LearnStageTests.tsx");
const StageTests = page("stage-tests", stageTests, (m) => m.StageTests);
/** A problem of a test's attempt: the shell draws it as a focus screen, as it does any problem's workspace. */
export const TestWorkspace = page("stage-tests", stageTests, (m) => m.TestWorkspace);
// ---- Study plans ----
const StudyPlans = page("study-plans", () => import("./LearnStudyPlans.tsx"), (m) => m.StudyPlans);
// ---- The mock's own pages ----
const Projects = page("build", () => import("./LearnProjects.tsx"), (m) => m.Projects);
/** A project run's workspace: a focus screen, as a problem's. The editor comes with it, not with the list. */
export const ProjectWork = page("project-work", () => import("./projects/ProjectWork.tsx"), (m) => m.ProjectWork);
// ---- Battles ----
const Battles = page("battles", () => import("./battles/BattlePages.tsx"), (m) => m.Battles);
const BattleBoard = page("battle-friends", () => import("./battles/BattleFriends.tsx"), (m) => m.Board);
const BattleFriends = page("battle-friends", () => import("./battles/BattleFriends.tsx"), (m) => m.Friends);
/** The stage of one: a focus screen. The workspace comes with the problem, not before. */
export const BattleStage = page("battle-stage", () => import("./battles/BattleStage.tsx"), (m) => m.BattleStage);
const Interview = page("interview", () => import("./LearnInterview.tsx"), (m) => m.Interview);
// ---- Work with AI ----
const AiLab = page("ai-track", () => import("./LearnAiLab.tsx"), (m) => m.AiLab);
const AiWork = page("ai-track", () => import("./LearnAiWork.tsx"), (m) => m.AiWork);
// ---- Labs ----
/** A lab: a focus screen, as a problem's. */
export const LabWork = page("lab-work", () => import("./labs/LabWork.tsx"), (m) => m.LabWork);
const Labs = page("labs", () => import("./LearnLabs.tsx"), (m) => m.Labs);
// ---- Verified solves and the Pramaan Score ----
const Pramaan = page("pramaan", () => import("./LearnProof.tsx"), (m) => m.Pramaan);
// ---- end lanes ----
knowChunks(chunks);

const PAGES: Readonly<Record<string, (sub: string | null) => ReactNode>> = {
  // ---- Lane A ----
  achievements: (sub) => <Achievements sub={sub} />,
  // ---- Lane B ----
  leaderboard: () => <Leaderboard />,
  // ---- Lane C ----
  plan: (sub) => <Planner sub={sub} />,
  // ---- Lane D ----
  lists: (sub) => <Lists sub={sub} />,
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
  contests: (sub) => (sub === null ? <Contests /> : <Round key={sub} slug={sub} />),
  contest: (sub) => <ContestPage sub={sub} />,
  // ---- Lane G ----
  aptitude: (sub) => <Aptitude sub={sub} />,
  "core-cs": (sub) => <CoreCs sub={sub} />,
  ide: (sub) => <Ide sub={sub} />,
  "saved-code": (sub) => <SavedCode sub={sub} />,
  // ---- Lane H ----
  blog: (sub) => <Blog sub={sub} />,
  pricing: (sub) => <Pricing sub={sub} />,
  referral: (sub) => <Referral sub={sub} />,
  "hall-of-fame": (sub) => <HallOfFame sub={sub} />,
  // ---- Stage tests ----
  "stage-tests": (sub) => <StageTests sub={sub} />,
  // ---- Study plans ----
  "study-plans": () => <StudyPlans />,
  // ---- The mock's own pages ----
  build: (sub) => <Projects sub={sub} />,
  battles: (sub) => {
    const friends = sub === null ? null : /^friends(?:\/([a-z0-9]{10}))?$/.exec(sub);
    return sub === "board" ? <BattleBoard /> : friends !== null ? <BattleFriends person={friends[1] ?? null} /> : <Battles sub={sub} />;
  },
  interview: (sub) => <Interview sub={sub} />,
  // ---- Work with AI ----
  "ai-track": (sub) => (sub?.startsWith("labs/") === true ? <AiLab key={sub} id={sub.slice("labs/".length)} /> : <AiWork sub={sub} />),
  // ---- Labs ----
  labs: (sub) => <Labs sub={sub} />,
  // ---- Verified solves and the Pramaan Score ----
  pramaan: (sub) => <Pramaan sub={sub} />,
  // ---- end lanes ----
};

/** The lane's page for an address, or null when the address is not a lane's. */
export function lanePage(route: string): ReactNode {
  // An editorial of a stage test's attempt, deeper than a lane's own addresses.
  if (TEST_WORK_ROUTE.test(route)) return <StageTests sub={route.slice("stage-tests/".length)} />;
  const below = LANE_ROUTE.exec(route);
  const id = below?.[1] ?? route;
  return Object.hasOwn(PAGES, id) ? PAGES[id]!(below?.[2] ?? null) : null;
}
