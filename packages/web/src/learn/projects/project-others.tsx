import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProjectVotes } from "@parikshaa/core/browser";
import { ProjectsApi, useProject, useProjectBoard } from "../api-projects.ts";
import { Box } from "../box.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { learnKey, useLearnData, useOnline } from "../data.tsx";
import { clockOf } from "../run-clock.tsx";
import { LANGUAGES, pointsTone } from "./project-parts.tsx";

/**
 * What others did with a project and say of it (PROJECTS-PLAN §8): its board, of those who joined the leaderboard and
 * agreed that it names their projects; and how many it helped or met one like it in an interview, once enough have said.
 */
export function Board({ slug }: { readonly slug: string }) {
  const { data: board, isError } = useProjectBoard(slug);
  if (isError) return null;
  const me = board?.me;
  return (
    <Box title="Who did it best" id="pr-board" sub="More points first, then less time." flush={board !== undefined && board.rows.length > 0}>
      {board === undefined ? (
        <p className="ln-faint">Loading…</p>
      ) : board.rows.length === 0 ? (
        <p>{board.open ? "Nobody is on it yet." : "It opens when a few more learners are on it."}</p>
      ) : (
        <div className="pr-scroll">
          <table className="pr-board">
            <caption className="ln-sr">Learners by their best points in this project</caption>
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Name</th>
                <th scope="col">Points</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {board.rows.map((r, i) => (
                <tr key={i} className={r.you ? "pr-you" : undefined}>
                  <td>{r.rank}</td>
                  <th scope="row">
                    <span data-content>{r.name}</span>
                    <small>{r.you ? `You, ${LANGUAGES[r.language]}` : LANGUAGES[r.language]}</small>
                  </th>
                  <td>
                    <b className={pointsTone(r.points)}>{r.points}</b>
                  </td>
                  <td>{clockOf(r.seconds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {me === undefined || me.shown ? null : (
        <p className="pr-join">
          {me.joined ? "You are on the leaderboard, but not on this board." : "Only learners who joined the leaderboard are here."}
          {me.best === null ? "" : ` Your best is ${me.best.points} points in ${clockOf(me.best.seconds)}.`} <ScreenLink to="leaderboard">{me.joined ? "Say yes there" : "Join it"}</ScreenLink>
        </p>
      )}
    </Box>
  );
}

const learners = (n: number) => `${n} ${n === 1 ? "learner" : "learners"}`;

/** The counts, for whoever looks at the project. Nothing while too few have said. */
export function Said({ votes: { helpful, interview } }: { readonly votes: ProjectVotes }) {
  if (helpful === null && interview === null) return null;
  return (
    <Box title="Learners say" id="pr-said">
      <ul className="pr-said">
        {helpful === null ? null : (
          <li>
            <b>{Math.round((100 * helpful.yes) / helpful.of)}%</b> found it helpful, of {learners(helpful.of)}
          </li>
        )}
        {interview === null ? null : (
          <li>
            <b>{interview.yes}</b> of {learners(interview.of)} met one like it in an interview
          </li>
        )}
      </ul>
    </Box>
  );
}

const ASKED = [
  ["helpful", "Did it help you?"],
  ["interview", "Did you meet one like it in an interview?"],
] as const;

/** The learner's own word, after they have submitted something. Pressed again, an answer is taken back. */
export function Vote({ slug }: { readonly slug: string }) {
  const { site } = useLearn();
  const { client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const votes = useProject(slug).data?.votes;
  const vote = useMutation({
    mutationFn: (said: ProjectVotes["mine"]) => new ProjectsApi(client).vote(slug, said),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: learnKey(site, "projects", "page", slug) }),
  });
  if (votes === undefined) return null;
  const mine = vote.isPending ? vote.variables : votes.mine;
  return (
    <Box title="What do you say?" id="pr-vote" sub="Others see only how many said so.">
      {ASKED.map(([key, words]) => (
        <div key={key} className="pr-marks" role="group" aria-label={words}>
          <span>{words}</span>
          {([[true, "Yes"], [false, "No"]] as const).map(([value, name]) => (
            <button key={name} type="button" className={mine[key] === value ? "ln-btn ln-btn-sm ln-on" : "ln-btn ln-btn-sm"} aria-pressed={mine[key] === value} disabled={vote.isPending || !online} onClick={() => vote.mutate({ ...votes.mine, [key]: mine[key] === value ? null : value })}>
              {name}
            </button>
          ))}
        </div>
      ))}
      {vote.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          That was not saved. Try again.
        </p>
      ) : null}
    </Box>
  );
}
