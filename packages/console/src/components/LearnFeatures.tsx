import { memo, useState } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import { LEARN_FEATURE_IDS, type LearnFeatureId, type LearnFeatures as Switches } from "@parikshaa/core/browser";
import { LearnNotices } from "./LearnNotices.tsx";

/** Both cards of switches the settings page loads after itself: one part, asked for once. */
export function LearnSwitches({ draft, setDraft, onSet }: Parameters<typeof LearnNotices>[0] & { readonly onSet: (id: LearnFeatureId, on: boolean) => void }) {
  return (
    <>
      <LearnFeatures features={draft.features} onSet={onSet} />
      <LearnNotices draft={draft} setDraft={setDraft} />
    </>
  );
}

/**
 * Learn's features (core learn-config.ts `features`): the parts of Learn that are not a screen of their own, each with a
 * switch, off until staff turn it on. A lane names its own here (docs/learn/launch/tp-all/SEAM.md); a feature without a name fails the typecheck.
 */
interface FeatureWords {
  readonly name: string;
  readonly what: string;
  /** What to do before turning it on, said beside the switch. */
  readonly first?: string;
  /** Asked before the switch goes on, for what cannot be taken back once learners have seen it. Turning off asks nothing. */
  readonly ask?: string;
}

const FEATURES: Readonly<Record<LearnFeatureId, FeatureWords>> = {
  // ---- Lane A ----
  streakPanel: { name: "Streak panel", what: "The flame in the top bar opens this week, days off left and the next milestone." },
  rewards: { name: "Rewards", what: "The Rewards tab of Achievements: milestones and what learners may claim for them." },
  whatsNew: { name: "What's new", what: "A window of up to three pages about a new part of Learn, once per learner." },
  firstSteps: { name: "First steps", what: "A new learner is shown round Learn once, and Today lists what is left to set up: the email, the prep and the profile." },
  // ---- Lane B ----
  leaderboard: { name: "Leaderboard", what: "The Leaderboard tab of Achievements. Only learners who join are on it, under a name they choose.", first: "Shows learners to each other. Some are under 18: have the privacy review done first.", ask: "Learners will see each other's board names. Turn this on only after the review for learners under 18." },
  discussion: { name: "Discussion", what: "Threads and replies on problems and lessons.", first: "Learners write to each other here: have a moderator in place first.", ask: "Learners will read what others write, and some of them are under 18. Turn this on only after the review for learners under 18, and with a moderator who reads the reports." },
  // ---- Lane C ----
  planWizard: { name: "Plan wizard", what: "The step-by-step planner, its dashboard and today's tasks on the home page." },
  taskBar: { name: "Task bar", what: "The plan's task and its timer above a problem and a lesson." },
  // ---- Lane D ----
  publicProfile: { name: "Public profiles", what: "A learner may open their profile to anyone with its link. Each profile stays private until its owner opens it. Off, the older site's profile pages are closed too.", first: "Shows learners to anyone with the link. Some are under 18: have the privacy review done first." },
  profilePage: { name: "Profile page and share card", what: "An open profile gets a page of its own at /u/<username>, with contests, a card to share and, if its owner agrees, a place in search engines. It needs Public profiles on.", first: "Shows learners to anyone with the link. Some are under 18: have the privacy review done first." },
  smartLists: { name: "Smart lists", what: "Lists that fill themselves, such as problems tried and not solved." },
  // ---- Lane E ----
  reportProblem: { name: "Report a problem", what: "A form on problems and lessons, with replies under My reports. It takes the place of the mail link." },
  outageCard: { name: "Status notice", what: "The notice above every page while something is not working." },
  loginHistory: { name: "Sign-in history", what: "A learner sees where their account was used: device and time.", first: "Keeps more about each sign-in: have the privacy review done first." },
  oneDevice: { name: "One device at a time", what: "Signing in somewhere signs the learner out everywhere else.", first: "Someone studying on a phone and a laptop has to sign in again at each change." },
  // ---- Lane F ----
  contestRating: { name: "Contest rating", what: "Proctored contests change a rating learners can see." },
  contestVirtual: { name: "Practise a past contest", what: "Take a finished contest against its clock, and solve what was left. A past practice contest is found only with One contest list on." },
  contestOneList: { name: "One contest list", what: "Practice contests are listed with the proctored ones." },
  contestShell: { name: "Contest pages inside Learn", what: "A contest's page, scoreboard and result open with Learn's side bar. The check, the lobby and the contest itself stay full pages.", first: "Changes the page learners register on: turn it on between contests." },
  // ---- A proctored contest's own checks ----
  contestChecks: { name: "Contest checks", what: "The contest wizard offers an order of problems for each candidate, a faint code on the page, hidden tests that differ between candidates, and questions about their own code. Each is chosen contest by contest. Off, no new contest can turn one on; a contest already set up keeps its own." },
  // ---- Lane G ----
  moduleQuizzes: { name: "Module quizzes", what: "A short quiz after a module's last lesson." },
  // ---- The plan page and Practice in the course's order ----
  courseOrder: { name: "Practice in course order", what: "Practice lists the main course's problems from 1 to the last, under their stages and modules, with the rest in a second list. Off, one list as before." },
  planPage: { name: "Plan page", what: "The first page of the planner: learners write what they are preparing for and check what was understood. Off, the planner opens on its older page. It needs Plan wizard on." },
  // ---- The timed tests at the end of a stage ----
  verified: { name: "Verified solves and Pramaan Score", what: "After a solve is accepted, 2 or 3 short questions on the learner's own code, answered by running it on the judge: passed, the solve is Verified. The score (300 to 900) and its history are on the page Pramaan. Off: no questions, no score, and nothing is lost.", },
  webStudio: { name: "Web problems (Code Studio)", what: "Problems answered with HTML, CSS and JavaScript files: an editor with a live preview in the browser, and Submit judged in a real browser on the web judge (WEB_RUNNER_URL). Off: learners see no web problem anywhere.", },
  stageTests: { name: "Stage tests", what: "A timed test at the end of each stage of the main course, on problems kept out of Practice: a first try, then a retake with other problems. The practice contests on the Contests page too, which a learner starts at any time. Off, no page shows any of them and an attempt under way stops." },
  // ---- Projects ----
  projectBoard: { name: "Projects' boards", what: "Who did each project best, and how fast, under the names learners chose for the leaderboard; only those who agreed that it names their projects. Needs the leaderboard on. The projects' answers must not be public then.", },
  projectAgent: { name: "Sahayak in projects", what: "The AI helper in a project's workspace: it reads the learner's files, explains, and proposes changes that go in only when the learner accepts them with a reason. Never told of the hidden checks or our answer. It spends the AI budget of the month: set one first. Needs the server opened for it (PROJECT_AGENT); until then this switch changes nothing." },
  battleChat: { name: "Messages between friends", what: "Two friends in Battles write to each other: plain text, only between learners who both said they are 18 or older, kept 90 days, closed while a contest runs. A reported message comes to Moderation. Off: friends, challenges and the leaderboard stay, and nobody reads or writes a message." },
  projects: { name: "Projects", what: "Small real systems a learner builds or mends in a timed run, judged by hidden checks for points out of 100, on the web judge (WEB_RUNNER_URL). Off: the page Projects shows the older list to do on a laptop, and a run under way waits.", },
  // ---- Lane H ----
  landing: { name: "Landing page", what: "The page written in the console opens at the site's address in place of the present one.", first: "Changes the first page everyone sees." },
  termsPage: { name: "Terms page", what: "The published Terms open to anyone, with a link at the foot of the outside pages and Learn's own.", first: "Have a lawyer read them before you publish." },
  privacyPage: { name: "Privacy page", what: "The published Privacy policy opens to anyone, with a link at the foot of the outside pages and Learn's own.", first: "Have a lawyer read it before you publish." },
  refundPage: { name: "Refund page", what: "The published Refund policy opens to anyone, with a link at the foot of the outside pages and Learn's own.", first: "Have a lawyer read it before you publish." },
  // ---- end lanes ----
};

export const LearnFeatures = memo(function LearnFeatures({ features, onSet }: { readonly features: Switches; readonly onSet: (id: LearnFeatureId, on: boolean) => void }) {
  const [asking, setAsking] = useState<LearnFeatureId | null>(null);
  return (
    <section className="card" aria-label="Features">
      <div className="bar">
        <strong>Features</strong>
        <span className="pill">{LEARN_FEATURE_IDS.filter((id) => features[id]).length} on</span>
      </div>
      <p className="notice">Parts of Learn that sit inside its screens. A new part starts off, and learners see nothing of it until you turn it on. Practice in course order, Plan page and Stage tests start on.</p>
      {LEARN_FEATURE_IDS.map((id) => {
        const { name, what, first } = FEATURES[id];
        return (
          <div key={id} className="field">
            <label className="check">
              <input
                type="checkbox"
                checked={features[id]}
                aria-describedby={`feature-${id}`}
                onChange={(e) => (e.target.checked && FEATURES[id].ask !== undefined ? setAsking(id) : onSet(id, e.target.checked))}
              />{" "}
              {name}
            </label>
            <p className="notice" id={`feature-${id}`}>
              {what}
              {first === undefined ? null : <strong> {first}</strong>}
            </p>
          </div>
        );
      })}
      {asking === null ? null : (
        <Dialog label={`Turn on ${FEATURES[asking].name}`} onClose={() => setAsking(null)}>
          <h2 className="dialog-title">Turn on {FEATURES[asking].name}?</h2>
          <p>{FEATURES[asking].ask}</p>
          <p className="notice">It goes on when you save Learn settings.</p>
          <div className="row">
            <button
              type="button"
              onClick={() => {
                onSet(asking, true);
                setAsking(null);
              }}
            >
              Turn it on
            </button>
            <button type="button" className="secondary" onClick={() => setAsking(null)}>
              Leave it off
            </button>
          </div>
        </Dialog>
      )}
    </section>
  );
});
