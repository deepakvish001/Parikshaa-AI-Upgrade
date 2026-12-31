import type { Learner, PracticeSite } from "@parikshaa/store";
import type { LaneBase, LaneRouteDeps, LaneRoutes, LaneService, LearnerStep } from "./learn-lane-base.js";
import { LearnAccount } from "./learn-account.js";
import { registerLearnAccountRoutes } from "./learn-account-routes.js";
import { LearnAptitude } from "./learn-aptitude.js";
import { registerLearnAptitudeRoutes } from "./learn-aptitude-routes.js";
import { LearnBadges } from "./learn-badges.js";
import { registerLearnBadgesRoutes } from "./learn-badges-routes.js";
import { LearnContests } from "./learn-contests.js";
import { registerLearnContestsRoutes } from "./learn-contests-routes.js";
import { LearnHelp } from "./learn-help.js";
import { registerLearnHelpRoutes } from "./learn-help-routes.js";
import { LearnIde } from "./learn-ide.js";
import { LearnAiWork } from "./learn-ai-work.js";
import { registerLearnAiWorkRoutes } from "./learn-ai-work-routes.js";
import { registerLearnIdeRoutes } from "./learn-ide-routes.js";
import { LearnNotices } from "./learn-notices.js";
import { registerLearnNoticeRoutes } from "./learn-notice-routes.js";
import { LearnPlanner } from "./learn-planner.js";
import { LearnPotd } from "./learn-potd.js";
import { registerLearnPlannerRoutes } from "./learn-planner-routes.js";
import { LearnPublic } from "./learn-public.js";
import { ProfilePages } from "./learn-profile-page.js";
import { registerProfilePageRoutes } from "./learn-profile-page-routes.js";
import { registerLearnPublicRoutes } from "./learn-public-routes.js";
import { LearnSocial } from "./learn-social.js";
import { registerLearnSocialRoutes } from "./learn-social-routes.js";
import { LearnSpace } from "./learn-space.js";
import { registerLearnSpaceRoutes } from "./learn-space-routes.js";
import { LearnStageTests } from "./learn-stage-tests.js";
import { registerLearnStageTestsRoutes } from "./learn-stage-tests-routes.js";
import { LearnProjects } from "./learn-projects.js";
import { ProjectAgent } from "./project-agent.js";
import { registerLearnProjectsRoutes } from "./learn-projects-routes.js";
import { LearnLabs } from "./learn-labs.js";
import { registerLearnLabsRoutes } from "./learn-labs-routes.js";
import { LearnBattles } from "./learn-battles.js";
import { LearnFriends } from "./learn-friends.js";
import { registerLearnFriendsRoutes } from "./learn-friends-routes.js";
import { registerLearnBattlesRoutes } from "./learn-battles-routes.js";
import { LearnProof } from "./learn-proof.js";
import { registerLearnProofRoutes } from "./learn-proof-routes.js";

/**
 * TP2 to TP8's services and routes, wired once for the server, the tests' harness and the OpenAPI document
 * (docs/learn/launch/tp-all/SEAM.md). A lane that needs something more in `LaneBase` asks the coordinator.
 */
export interface LearnLanes {
  readonly base: LaneBase;
  readonly badges: LearnBadges;
  readonly social: LearnSocial;
  readonly planner: LearnPlanner;
  readonly space: LearnSpace;
  readonly account: LearnAccount;
  readonly help: LearnHelp;
  readonly contests: LearnContests;
  readonly aptitude: LearnAptitude;
  readonly ide: LearnIde;
  readonly public: LearnPublic;
  readonly profilePages: ProfilePages;
  readonly notices: LearnNotices;
  readonly stageTests: LearnStageTests;
  readonly aiWork: LearnAiWork;
  readonly projects: LearnProjects;
  /** Sahayak in a project's workspace. */
  readonly projectAgent: ProjectAgent;
  readonly labs: LearnLabs;
  readonly battles: LearnBattles;
  readonly friends: LearnFriends;
  /** Verified solves and the Pramaan Score: `proof.proofOf(learner)`, and the questions on accepted code, `proof.questions`. */
  readonly proof: LearnProof;
  /** The problems of the learner's timed set, stage test or battle running now, or null when none runs: the tutor is closed then. */
  readonly runningPaper: (site: PracticeSite, learner: Learner) => Promise<ReadonlySet<string> | null>;
  /** Every lane that keeps itself tidy, one after the other; one that fails does not stop the rest. */
  readonly sweep: () => Promise<void>;
}

const typeOf = (error: unknown) => (error instanceof Error ? error.name : typeof error);

export function createLearnLanes(base: LaneBase): LearnLanes {
  const badges = new LearnBadges(base);
  const social = new LearnSocial(base);
  const planner = new LearnPlanner(base);
  const space = new LearnSpace(base, badges);
  const account = new LearnAccount(base);
  const help = new LearnHelp(base);
  const contests = new LearnContests(base);
  const aptitude = new LearnAptitude(base);
  const ide = new LearnIde(base);
  const pages = new LearnPublic(base, { contests });
  const profilePages = new ProfilePages(base, space, pages);
  const notices = new LearnNotices(base);
  const stageTests = new LearnStageTests(base, badges.streak);
  const potd = new LearnPotd(base);
  const aiWork = new LearnAiWork(base);
  const projects = new LearnProjects(base, badges.streak, async (orgId) => (await social.settings(orgId)).minMembers);
  const labs = new LearnLabs(base, badges.streak);
  const battles = new LearnBattles(base);
  const friends = new LearnFriends(base, battles, async (site, learner) => ((await stageTests.runningPaper(site, learner)) ?? (await aptitude.runningPaper(site, learner))) !== null);
  const proof = new LearnProof(base);
  // A stage test closes the tutor everywhere, as nobody can tell which problem a question is about.
  const runningPaper = async (site: PracticeSite, learner: Learner) => (await stageTests.runningPaper(site, learner)) ?? (await aptitude.runningPaper(site, learner)) ?? (await battles.runningPaper(site, learner));
  const projectAgent = new ProjectAgent(base, projects, { test: async (site, learner) => (await runningPaper(site, learner)) !== null, contest: (orgId) => battles.closed(orgId) });
  // The profile's page shows it to whoever may open the page.
  space.useProof((orgId, id) => proof.proofOf({ orgId, id }));
  space.useBuilt(projects.done);
  // A contest asks about code through the same engine (contest-code-round.ts), and holds practice's Runs as these do.
  const rounds = base.contests?.codeRounds;
  if (rounds !== undefined) {
    rounds.useEngine(proof.questions);
    const own = base.practice.questionsOpen;
    base.practice.questionsOpen = async (orgId, learnerId) => (own !== null && (await own(orgId, learnerId))) || rounds.asking(orgId, learnerId);
  }
  const services: readonly LaneService[] = [badges, social, planner, space, account, help, contests, aptitude, ide, pages, notices, stageTests, potd, aiWork, projects, labs, battles, friends, proof];
  // What a learner finishes, told to each lane that listens. Never fails the step itself: the learner's answer is stored.
  base.prep.useSteps(async (step: LearnerStep) => {
    for (const service of services) {
      try {
        await service.onStep?.(step);
      } catch (error) {
        base.warn(`Learn ${service.name}: a learner's step was not counted (${typeOf(error)})`);
      }
    }
  });
  // Lane C: a plan of the planner's, changed from the older plan page while the planner is off.
  base.prep.useSprintPlans((site, learner, change) => planner.adjust(site, learner, change, false, true));
  return {
    base,
    badges,
    social,
    planner,
    space,
    account,
    help,
    contests,
    aptitude,
    ide,
    public: pages,
    profilePages,
    notices,
    stageTests,
    aiWork,
    projects,
    projectAgent,
    labs,
    battles,
    friends,
    proof,
    runningPaper,
    sweep: async () => {
      for (const service of services) {
        try {
          await service.sweep?.();
        } catch (error) {
          base.warn(`Learn ${service.name}: the hourly sweep failed (${typeOf(error)})`);
        }
      }
    },
  };
}

export function registerLearnLaneRoutes(routes: LaneRoutes, lanes: LearnLanes, deps: Omit<LaneRouteDeps, "base">): void {
  const all: LaneRouteDeps = { ...deps, base: lanes.base };
  registerLearnBadgesRoutes(routes, all, lanes.badges);
  registerLearnSocialRoutes(routes, all, lanes.social);
  registerLearnPlannerRoutes(routes, all, lanes.planner);
  registerLearnSpaceRoutes(routes, all, lanes.space);
  registerLearnAccountRoutes(routes, all, lanes.account);
  registerLearnHelpRoutes(routes, all, lanes.help);
  registerLearnContestsRoutes(routes, all, lanes.contests);
  registerLearnAptitudeRoutes(routes, all, lanes.aptitude);
  registerLearnIdeRoutes(routes, all, lanes.ide);
  registerLearnPublicRoutes(routes, all, lanes.public);
  registerProfilePageRoutes(routes, all, lanes.profilePages);
  registerLearnNoticeRoutes(routes, all, lanes.notices);
  registerLearnStageTestsRoutes(routes, all, lanes.stageTests);
  registerLearnAiWorkRoutes(routes, all, lanes.aiWork);
  registerLearnProjectsRoutes(routes, all, lanes.projects, lanes.projectAgent);
  registerLearnLabsRoutes(routes, all, lanes.labs);
  registerLearnBattlesRoutes(routes, all, lanes.battles, lanes.friends);
  registerLearnFriendsRoutes(routes, all, lanes.friends);
  registerLearnProofRoutes(routes, all, lanes.proof);
}
