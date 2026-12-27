import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Snowflake, Trophy } from "lucide-react";
import { Empty, PHONE_QUERY, useMedia } from "@parikshaa/brand/kit";
import type { Contest } from "../practice/client.ts";
import { useSwitches } from "./after-api.ts";
import type { BoardCell, BoardRow, PublicBoard } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { Badge, count, cx, Failed, Frame, Loading } from "./parts.tsx";
import { RoundHead, RoundTabs } from "./RoundHead.tsx";
import { whenOf } from "./time.ts";

/**
 * L10, a round's own leaderboard (docs/learn/CONTEST.md §3.1, §5.8): rank, the scoreboard name, solved and penalty (ICPC) or
 * points (IOI), and a cell per problem: "+2 0:31" solved at minute 31 after two wrong tries, "−3" three wrong, "?"
 * tried during the freeze. The learner's own row is pinned and always live; pages of 100. On a phone each row is
 * rank, name and score, and opens to its problems.
 */

/** Minutes as the board writes them: 0:31, 1:12. */
const minuteText = (minute: number): string => `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;

/** A cell's text, and what a screen reader hears for it. */
export function cellOf(cell: BoardCell, scoring: PublicBoard["scoring"]): { readonly text: string; readonly said: string; readonly tone: "tick" | "red" | "frozen" | "none" } {
  if (scoring === "ioi") {
    const score = cell.score === null ? "—" : String(cell.score);
    if (cell.frozen > 0) return { text: `${score} ?`, said: `${cell.score ?? 0} points, ${cell.frozen} tries hidden by the freeze`, tone: "frozen" };
    return { text: score, said: cell.score === null ? "not tried" : `${cell.score} points`, tone: cell.score === null ? "none" : cell.score > 0 ? "tick" : "red" };
  }
  if (cell.solved && cell.minute !== null)
    return { text: `+${cell.wrong > 0 ? cell.wrong : ""} ${minuteText(cell.minute)}`, said: `solved at ${minuteText(cell.minute)}${cell.wrong > 0 ? ` after ${cell.wrong} wrong` : ""}${cell.first ? ", first to solve" : ""}`, tone: "tick" };
  if (cell.frozen > 0) return { text: `${cell.wrong > 0 ? `−${cell.wrong} ` : ""}+? (${cell.frozen})`, said: `${cell.frozen} tries hidden by the freeze${cell.wrong > 0 ? `, ${cell.wrong} wrong before it` : ""}`, tone: "frozen" };
  if (cell.pending > 0) return { text: "…", said: "being judged", tone: "none" };
  if (cell.wrong > 0) return { text: `−${cell.wrong}`, said: `${cell.wrong} wrong`, tone: "red" };
  return { text: "", said: "not tried", tone: "none" };
}

/** Two letters of a name, for its round mark. */
const Face = ({ name }: { readonly name: string }) => {
  const words = name.split(/[\s._-]+/).filter((w) => w !== "");
  return (
    <span className="ct-face" aria-hidden="true">
      {(words.length > 1 ? words.slice(0, 2).map((w) => [...w][0]) : [...(words[0] ?? "")].slice(0, 2)).join("").toUpperCase()}
    </span>
  );
};

const scoreOf = (row: BoardRow, scoring: PublicBoard["scoring"]): string => (scoring === "icpc" ? `${row.solved}` : `${row.score ?? 0}`);

export function BoardView({ board, onPage, caption }: { readonly board: PublicBoard; readonly onPage: (page: number) => void; readonly caption: string }) {
  const phone = useMedia(PHONE_QUERY);
  const pages = Math.max(1, Math.ceil(board.total / 100));
  const mineShown = board.mine !== null && board.rows.some((r) => r.me);
  return (
    <div className="ct-board">
      {board.rated && !board.frozen ? null : (
        <p className="ct-row-badges">
          {board.rated ? null : <Badge>Unrated</Badge>}
          {board.frozen ? (
            <Badge tone="ai" icon={<Snowflake aria-hidden="true" />}>
              Frozen{board.frozenAt === null ? "" : ` since ${whenOf(board.frozenAt)}`}
            </Badge>
          ) : null}
        </p>
      )}
      {board.frozen ? <p className="ct-small ct-muted">Others' tries during the freeze show as "?" until the results are out. Your own row is always up to date.</p> : null}
      {board.rows.length === 0 ? (
        <Empty icon={<Trophy />} title="No one on the board yet" body="Rows appear as submissions are judged." headingLevel={3} />
      ) : phone ? (
        <ol className="ct-board-list" aria-label={caption}>
          {[...(board.mine !== null && !mineShown ? [board.mine] : []), ...board.rows].map((row, i) => (
            <li key={`${row.rank}-${row.displayName}-${i}`} className={cx(row.me && "ct-me")}>
              <details>
                <summary>
                  <span className="ct-rank">{row.rank}</span>
                  <Face name={row.displayName} />
                  <span className="ct-grow" data-content>
                    {row.displayName}
                    {row.me ? " (you)" : ""}
                  </span>
                  <b>{scoreOf(row, board.scoring)}</b>
                </summary>
                <ul className="ct-board-cells">
                  {row.cells.map((cell) => {
                    const c = cellOf(cell, board.scoring);
                    return (
                      <li key={cell.letter}>
                        <b>{cell.letter}</b> <span className={`ct-cell-${c.tone}`}>{c.said}</span>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      ) : (
        <div className="ct-table-wrap" tabIndex={0} role="region" aria-label={caption}>
          <table className="ct-table">
            <caption className="ct-sr">{caption}</caption>
            <thead>
              <tr>
                <th scope="col" className="ct-first-col">
                  Rank
                </th>
                <th scope="col">Name</th>
                <th scope="col" className="ct-r">
                  {board.scoring === "icpc" ? "Solved" : "Points"}
                </th>
                {board.scoring === "icpc" ? (
                  <th scope="col" className="ct-r">
                    Penalty
                  </th>
                ) : null}
                {board.problems.map((p) => (
                  <th key={p.letter} scope="col" className="ct-c">
                    {p.letter}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {board.mine !== null && !mineShown ? <Line row={board.mine} board={board} pinned /> : null}
              {board.rows.map((row, i) => (
                <Line key={`${row.rank}-${i}`} row={row} board={board} />
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 ? (
        <nav className="ct-pager" aria-label="Leaderboard pages">
          <button type="button" className="ct-btn ct-btn-sm" disabled={board.page <= 1} onClick={() => onPage(board.page - 1)}>
            Previous
          </button>
          <span className="ct-small">
            {count(board.total)} took part. Page {board.page} of {pages}
          </span>
          <button type="button" className="ct-btn ct-btn-sm" disabled={board.page >= pages} onClick={() => onPage(board.page + 1)}>
            Next
          </button>
        </nav>
      ) : null}
    </div>
  );
}

function Line({ row, board, pinned = false }: { readonly row: BoardRow; readonly board: PublicBoard; readonly pinned?: boolean }) {
  return (
    <tr className={cx(row.me && "ct-me", pinned && "ct-pinned")}>
      <td className="ct-first-col ct-num">{row.rank}</td>
      <th scope="row">
        <span className="ct-name">
          <Face name={row.displayName} />
          <span data-content>
            {row.displayName}
            {row.me ? <span className="ct-you"> (you)</span> : null}
          </span>
        </span>
      </th>
      <td className="ct-r ct-num">{scoreOf(row, board.scoring)}</td>
      {board.scoring === "icpc" ? <td className="ct-r ct-num">{row.penalty ?? 0}</td> : null}
      {row.cells.map((cell) => {
        const c = cellOf(cell, board.scoring);
        return (
          <td key={cell.letter} className={cx("ct-c ct-num", `ct-cell-${c.tone}`, cell.first && "ct-first")}>
            <span aria-hidden="true">{c.text}</span>
            <span className="ct-sr">{`${cell.letter}: ${c.said}`}</span>
          </td>
        );
      })}
    </tr>
  );
}

/**
 * The board as its own page (`contest/<slug>/board`), from the learner's session: the round's own leaderboard. Its name
 * and day are the brief's; without them (a contest for invited learners) the board still says whose it is.
 */
export function ContestBoardPage({ slug }: { readonly slug: string }) {
  const { site, client, token } = useContest();
  const { contestVirtual } = useSwitches();
  const [page, setPage] = useState(1);
  const query = useQuery({ queryKey: contestKey(site, "board", slug, page, token), queryFn: () => client.board(slug, page), placeholderData: keepPreviousData, refetchInterval: 30_000 });
  const brief = useQuery({ queryKey: contestKey(site, "brief", slug, token), queryFn: () => client.brief(slug), staleTime: 60_000, retry: false }).data;
  const mine = query.data?.mine ?? query.data?.rows.find((r) => r.me) ?? null;
  const over = brief?.state === "published" || brief?.state === "reviewing" || brief?.state === "ended";
  return (
    <Frame wide>
      <div className="ct-page">
        <RoundHead about={{ kind: "proctored", slug, title: brief?.title ?? null, ...(brief === undefined ? {} : { startsAt: brief.startsAt, endsAt: brief.endsAt, problems: brief.problems.length }) }} mine={mine} />
        <RoundTabs at="board" board={`contest/${slug}/board`} problems={contestVirtual && over ? `contest/${slug}/practice` : null} />
        {query.isPending ? (
          <Loading label="Loading the leaderboard…" />
        ) : query.isError ? (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="the leaderboard" />
        ) : (
          <BoardView board={query.data} onPage={setPage} caption="Leaderboard" />
        )}
      </div>
    </Frame>
  );
}

const PLACES = 100;
/** A practice contest's places as the same board has them: minutes to each solve and the wrong tries before it. */
export function practiceBoard(places: Contest["scoreboard"], letters: readonly string[], page: number): PublicBoard {
  const row = (p: Contest["scoreboard"][number]): BoardRow => ({
    rank: p.rank,
    displayName: p.name,
    solved: p.solved,
    penalty: p.penalty,
    score: null,
    cells: p.problems.map((c, i) => ({ letter: letters[i] ?? "", solved: c.minutes !== null, minute: c.minutes, wrong: c.wrong, first: false, frozen: 0, pending: 0, score: null })),
    me: p.you,
  });
  const mine = places.find((p) => p.you);
  return { scoring: "icpc", rated: true, frozen: false, frozenAt: null, version: "", problems: letters.map((letter) => ({ letter, points: 0 })), rows: places.slice((page - 1) * PLACES, page * PLACES).map(row), mine: mine === undefined ? null : row(mine), total: places.length, page };
}
