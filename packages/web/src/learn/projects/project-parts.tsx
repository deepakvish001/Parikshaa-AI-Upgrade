import type { ReactNode } from "react";
import { Bot, Bug, CircleCheck, CircleX, Hammer, PencilRuler, type LucideIcon } from "lucide-react";
import { Empty } from "@parikshaa/brand/kit";
import type { ProjectKind, ProjectLanguage, ProjectRunCheck, ProjectSubmissionView } from "@parikshaa/core/browser";
import type { WebWords } from "@parikshaa/core/web";
import type { UseQueryResult } from "@tanstack/react-query";
import { ApiError } from "../../api.ts";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, waitingForNetwork } from "../data.tsx";
import { ScreenLink } from "../context.tsx";
import { useLevelName } from "../problem-extras.tsx";
import { Level } from "../page-kit.tsx";
import type { Tone } from "../screens.ts";
import { clockOf, useLeft, useSaid } from "../run-clock.tsx";
import type { Run, Running } from "../api-projects.ts";
import { caseMessage, coded } from "../studio/Results.tsx";
import "./projects.css";

/** What the pages of Projects share: names, a project's look, its clock, and what a submission's groups came to. */
export const KINDS: Readonly<Record<ProjectKind, { readonly name: string; readonly tone: Tone; readonly icon: LucideIcon }>> = {
  build: { name: "Build", tone: "sky", icon: Hammer },
  fix: { name: "Fix", tone: "red", icon: Bug },
  design: { name: "Design", tone: "violet", icon: PencilRuler },
  ai: { name: "AI", tone: "pink", icon: Bot },
};
export const LANGUAGES: Readonly<Record<ProjectLanguage, string>> = { node: "Node.js", python: "Python" };
/** A topic as it is stored (`api-design`), in words. */
export const topicName = (topic: string): string => topic.replaceAll("-", " ").replace(/\b(ai|api|cli|http|json|sql|ui)\b/g, (w) => w.toUpperCase()).replace(/^./, (c) => c.toUpperCase());
export const pointsTone = (points: number): string => (points === 100 ? "pr-all" : points >= 60 ? "pr-part" : "pr-few");
export const plural = (n: number, one: string): string => `${n} ${one}${n === 1 ? "" : "s"}`;

export function LevelOf({ of }: { readonly of: "easy" | "medium" | "hard" }) {
  const { levelName } = useLevelName();
  return <Level of={of} name={levelName(of)} />;
}

/** A check's title or message, in the language its project is read in. */
export const sayer =
  (textLanguage: string) =>
  (words: WebWords): string =>
    textLanguage === "hi-Latn" ? words.hg : words.en;

/** The time left of a run, counted by the server's clock. */
export function Clock({ at }: { readonly at: Pick<Running | Run, "endsAt" | "ahead"> }) {
  const left = useLeft(at);
  const said = useSaid(left);
  return (
    <>
      <b className={left < 300 ? "pr-clock pr-low" : "pr-clock"} role="timer" aria-label="Time left">
        {clockOf(left)}
      </b>
      <span className="ln-sr" role="status">
        {said}
      </span>
    </>
  );
}

/** The points of a submission, group by group, with the checks that did not pass: a hidden one by its title alone. */
export function Groups({ groups, checks, submission, say }: { readonly groups: Run["groups"]; readonly checks: readonly ProjectRunCheck[]; readonly submission: ProjectSubmissionView; readonly say: (words: WebWords) => string }) {
  return (
    <ul className="pr-groups" data-content>
      {groups.map((g) => {
        const part = submission.parts.find((p) => p.id === g.id);
        const whole = part !== undefined && part.points === part.worth;
        const missed = submission.checks.filter((c) => c.status !== "passed" && checks.some((x) => x.id === c.id && x.group === g.id));
        return (
          <li key={g.id}>
            <div className="pr-group">
              {whole ? <CircleCheck className="pr-yes" aria-hidden="true" /> : <CircleX className="pr-no" aria-hidden="true" />}
              <b className="ln-grow">{say(g.title)}</b>
              <span className="pr-count">{part === undefined ? "" : `${part.passed} of ${part.of} checks`}</span>
              <b className={whole ? "pr-pts pr-all" : "pr-pts"}>
                {part?.points ?? 0}/{g.worth}
              </b>
            </div>
            {missed.length === 0 ? null : (
              <ul>
                {missed.map((c) => {
                  const check = checks.find((x) => x.id === c.id)!;
                  const why = check.shown ? caseMessage(c.said) : null;
                  return (
                    <li key={c.id}>
                      {say(check.title)} {check.shown ? null : <span className="pr-mini">Hidden</span>}
                      {c.status === "not_run" ? <span className="pr-why">The judge's time ran out before this one.</span> : why === null ? null : <span className="pr-why">{coded(say(why))}</span>}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A box of a page with nothing to show in it. */
export const Gone = ({ title = "There is no such project", body = "It may have been taken off the list." }: { readonly title?: string; readonly body?: ReactNode }) => (
  <Empty
    title={title}
    body={body}
    action={
      <ScreenLink to="build" className="ln-btn ln-btn-pri">
        All projects
      </ScreenLink>
    }
  />
);

/** What stands in a page's place until it is read; null once it is. `mine`: only for a signed-in learner. */
export function useWait(query: UseQueryResult<unknown>, { mine = false, title }: { readonly mine?: boolean; readonly title?: string } = {}): ReactNode {
  const { signedIn } = useLearnData();
  const online = useOnline();
  if (query.data !== undefined) return null;
  if (mine && !signedIn) return <SignedOut {...(title === undefined ? {} : { title })} />;
  if (query.isError) {
    if (query.error instanceof ApiError && query.error.status === 404) return <Gone {...(mine ? { title: "There is no such run", body: "It may be another learner's." } : {})} />;
    return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />;
  }
  return !online || waitingForNetwork(query) ? <Offline waiting /> : <Loading />;
}
