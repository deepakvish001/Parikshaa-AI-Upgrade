import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trophy } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import type { BoardCell, Contest, ContestApi, StaffBoard, StaffBoardRow } from "../contest-api.ts";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import { failureText, Gate, ist, NEEDS, Pager, plural, type ContestCan, type ReviewTab } from "./ContestKit.tsx";

/**
 * A contest's results (docs/learn/CONTEST.md §3.3 A8, §5.8): the board as staff see it, never frozen, with those set
 * aside (disqualified, void) greyed at the foot with the reason, and the submissions made after the contest's end
 * marked; then publishing the results, which waits until every similarity pair is decided and, in a rated contest,
 * every identity that must be reviewed is (409 pairs_pending, identities_pending), with the way to each.
 */

/** An ICPC minute as "h:mm". */
const clock = (minute: number) => `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;

/** What one problem's cell says, as a screen reader would read it, and as it is drawn. */
function cellOf(cell: BoardCell | undefined, scoring: StaffBoard["scoring"]): { readonly text: string; readonly said: string; readonly tone: string } {
  if (cell === undefined) return { text: "", said: "not tried", tone: "" };
  const pending = cell.pending > 0 ? ` (${cell.pending} judging)` : "";
  if (scoring === "ioi") {
    if (cell.score === null) return { text: cell.wrong > 0 ? `−${cell.wrong}` : "", said: cell.wrong > 0 ? `${plural(cell.wrong, "wrong try", "wrong tries")}${pending}` : `not tried${pending}`, tone: "" };
    return { text: String(cell.score), said: `${cell.score} points${cell.wrong > 0 ? `, ${plural(cell.wrong, "wrong try", "wrong tries")}` : ""}${pending}`, tone: cell.solved ? "ok" : "part" };
  }
  if (cell.solved)
    return {
      text: `+${cell.wrong > 0 ? cell.wrong : ""} ${cell.minute === null ? "" : clock(cell.minute)}`.trim(),
      said: `solved at ${cell.minute === null ? "?" : clock(cell.minute)}${cell.wrong > 0 ? ` after ${plural(cell.wrong, "wrong try", "wrong tries")}` : ""}${cell.first ? ", first to solve" : ""}`,
      tone: cell.first ? "first" : "ok",
    };
  if (cell.wrong > 0) return { text: `−${cell.wrong}`, said: `${plural(cell.wrong, "wrong try", "wrong tries")}${pending}`, tone: "bad" };
  if (cell.pending > 0) return { text: "?", said: `${cell.pending} judging`, tone: "" };
  return { text: "", said: "not tried", tone: "" };
}

/** The staff board: every row, unfrozen, the set-aside ones greyed with why. */
export function StaffBoardTable({ board, onOpen }: { board: StaffBoard; onOpen?: ((row: StaffBoardRow) => void) | null }) {
  const icpc = board.scoring === "icpc";
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label="Board table">
      <table className="ct-board">
        <thead>
          <tr>
            <th scope="col" className="num">
              Rank
            </th>
            <th scope="col">Name</th>
            <th scope="col" className="num">
              {icpc ? "Solved" : "Score"}
            </th>
            {icpc ? (
              <th scope="col" className="num">
                Penalty
              </th>
            ) : null}
            {board.problems.map((p) => (
              <th key={p.letter} scope="col" className="num" title={`${p.points} points`}>
                {p.letter}
              </th>
            ))}
            <th scope="col" className="num">
              After the end
            </th>
          </tr>
        </thead>
        <tbody>
          {board.rows.map((row) => (
            <tr key={row.attemptId} className={row.setAside === null ? undefined : "ct-set-aside"}>
              <td className="num">{row.rank ?? "—"}</td>
              <td>
                {onOpen === undefined || onOpen === null ? (
                  <strong>{row.displayName}</strong>
                ) : (
                  <button type="button" className="crumb" onClick={() => onOpen(row)}>
                    {row.displayName}
                  </button>
                )}
                <div className="notice small">
                  {row.learnerName} · {row.learnerEmail}
                </div>
                {row.setAside === null ? null : (
                  <div className="notice small">
                    <span className="pill bad">{row.setAside === "disqualified" ? "Disqualified" : "Void"}</span> {row.setAsideReason ?? ""}
                  </div>
                )}
              </td>
              <td className="num">{icpc ? row.solved : (row.score ?? "—")}</td>
              {icpc ? <td className="num">{row.penalty ?? "—"}</td> : null}
              {board.problems.map((p) => {
                const cell = cellOf(
                  row.cells.find((c) => c.letter === p.letter),
                  board.scoring,
                );
                return (
                  <td key={p.letter} className={`num ct-cell${cell.tone === "" ? "" : ` ${cell.tone}`}`}>
                    <span aria-hidden="true">{cell.text}</span>
                    <span className="visually-hidden">
                      {p.letter}: {cell.said}
                    </span>
                  </td>
                );
              })}
              <td className="num">{row.afterEnd > 0 ? <span className="pill attention">{row.afterEnd}</span> : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The board's pages: one board query, shared by the results page and the live wall's Scoreboard tab. */
export function useStaffBoard(api: ContestApi, contestId: string, page: number, refetchMs: number | false) {
  return useQuery({ queryKey: ["contest", contestId, "board", page], queryFn: () => api.board(contestId, page), refetchInterval: refetchMs });
}

export function BoardPages({ api, contest, refetchMs, onOpen }: { api: ContestApi; contest: Contest; refetchMs: number | false; onOpen?: ((row: StaffBoardRow) => void) | null }) {
  const [page, setPage] = useState(1);
  const board = useStaffBoard(api, contest.id, page, refetchMs);
  // The server's page size, learnt from the first full page (100 by §5.8).
  const perPage = Math.max(100, page === 1 ? (board.data?.rows.length ?? 0) : 0);
  if (board.isPending) return <SkeletonRows rows={6} columns={4 + contest.problems.length} label="Loading the board…" />;
  if (board.error !== null)
    return (
      <Banner tone="danger" title="Could not load the board.">
        {failureText(board.error)}
      </Banner>
    );
  if (board.data.rows.length === 0)
    return (
      <EmptyState icon={Trophy} compact>
        The board fills as submissions are judged.
      </EmptyState>
    );
  return (
    <>
      <StaffBoardTable board={board.data} onOpen={onOpen ?? null} />
      <Pager page={page} more={(page - 1) * perPage + board.data.rows.length < board.data.total} onPage={setPage} />
    </>
  );
}

export function ContestResults({
  api,
  contest,
  can,
  onReview,
  onOpenCandidate,
}: {
  api: ContestApi;
  contest: Contest;
  can: ContestCan;
  onReview: (tab: ReviewTab) => void;
  onOpenCandidate: ((attemptId: string) => void) | null;
}) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [refusal, setRefusal] = useState<Error | null>(null);
  const publish = useMutation({
    mutationFn: () => api.publishResults(contest.id),
    onMutate: () => setRefusal(null),
    onSuccess: async (next) => {
      queryClient.setQueryData(["contest", contest.id], next);
      await queryClient.invalidateQueries({ queryKey: ["contests"] });
      toast("Results published: learners see the final board", "success");
    },
    onError: (e) => setRefusal(e),
  });
  const ready = contest.state === "ended" || contest.state === "reviewing";
  const code = refusal instanceof ConsoleError ? refusal.code : null;
  return (
    <>
      <section className="card" aria-label="Publishing the results">
        <div className="bar">
          <strong>{contest.state === "published" ? "Results published" : "Final board"}</strong>
          {contest.rated ? null : <span className="pill">Unrated</span>}
          <span className="spacer" />
          {ready && can.publish !== "no" ? (
            <Gate allowed={can.publish} needs={NEEDS.publish} disabled={publish.isPending} onClick={() => publish.mutate()}>
              Publish results
            </Gate>
          ) : null}
        </div>
        {contest.state === "published" ? (
          <p className="notice">
            Published {ist(contest.resultsPublishedAt)} IST{contest.resultsPublishedBy === null ? "" : ` by ${contest.resultsPublishedBy}`}. Learners see this board; appeal windows run on
            confirmed cases.
          </p>
        ) : ready ? (
          <p className="notice">
            Staff see the board unfrozen. Publishing shows it to learners and lifts the freeze: every similarity pair needs a decision first
            {contest.rated ? `, and the identity of the top ${contest.identityReviewTop} and of anyone with a high case needs a person's review` : ""}.
          </p>
        ) : (
          <p className="notice">The results can be published once the contest has ended. Until then this is the live board, unfrozen for staff.</p>
        )}
        {code === "pairs_pending" ? (
          <Banner
            tone="danger"
            title="Similarity pairs wait for a decision"
            action={
              can.review ? (
                <button type="button" className="secondary" onClick={() => onReview("similarity")}>
                  Go to similarity
                </button>
              ) : undefined
            }
          >
            {failureText(refusal)}
          </Banner>
        ) : code === "identities_pending" ? (
          <Banner
            tone="danger"
            title="Identities wait for a review"
            action={
              can.review ? (
                <button type="button" className="secondary" onClick={() => onReview("identities")}>
                  Go to identities
                </button>
              ) : undefined
            }
          >
            {failureText(refusal)}
          </Banner>
        ) : refusal === null ? null : (
          <Banner tone="danger" title="Not published">
            {failureText(refusal)}
          </Banner>
        )}
        <p className="notice small">This board is what learners will see. Its rating, and releasing its problems and editorials: Learn, Practice contests, Rating and practice, once the results are out.</p>
      </section>
      <section className="card" aria-label="The board">
        <BoardPages api={api} contest={contest} refetchMs={contest.state === "live" ? 10_000 : false} onOpen={onOpenCandidate === null ? null : (row) => onOpenCandidate(row.attemptId)} />
      </section>
    </>
  );
}
