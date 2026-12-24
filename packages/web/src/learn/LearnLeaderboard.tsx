import { useId, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Seg } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { BoardMe, BoardPage, BoardPeriod, BoardRow } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { saidWhy, SocialApi, useBoard } from "./api-social.ts";
import { Failed, learnKey, Loading, Offline, SignedOut, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { useLearn } from "./context.tsx";
import { Lock } from "./icons.tsx";
import "./learn-social.css";

/**
 * The Achievements page's Leaderboard tab (TP2 row 72; TP2-PLAN §8, §11.2), shown while the `leaderboard` feature is on:
 * the top three as a flat three-step block with the places after it in a table, a period to choose, and the learner's
 * own place always at the foot. Only learners who joined are on it, under a name they typed for it here.
 */

const PERIODS: readonly { readonly id: BoardPeriod; readonly label: string }[] = [
  { id: "week", label: "This week" },
  { id: "last-week", label: "Last week" },
  { id: "month", label: "This month" },
];
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const span = (from: string, to: string) => `${day.format(new Date(from))} to ${day.format(new Date(to))}`;
const days = (n: number) => (n === 1 ? "1 day" : `${n} days`);
const points = (n: number) => (n === 1 ? "1 point" : `${n} points`);
/** Up to two letters for a name's round mark. */
const initials = (name: string) =>
  name
    .split(/[\s._-]+/)
    .filter((w) => w !== "")
    .slice(0, 2)
    .map((w) => [...w][0]!.toUpperCase())
    .join("");

export function Leaderboard() {
  const { signedIn } = useLearnData();
  const online = useOnline();
  const [period, setPeriod] = useState<BoardPeriod>("week");
  const [page, setPage] = useState(1);
  const board = useBoard(period, page);
  if (!signedIn) return <SignedOut title="Sign in to see the leaderboard" />;
  if (waitingForNetwork(board)) return <Offline waiting />;
  if (board.isPending) return <Loading shape="cards" />;
  if (board.isError) {
    if (board.error instanceof ApiError && board.error.code === "off") return <p className="ln-notice ln-notice-info">The leaderboard is not open on this site.</p>;
    return <Failed error={board.error} onRetry={() => void board.refetch()} retrying={board.isFetching} />;
  }
  const b = board.data;
  return (
    <div className="lb-page">
      {online ? null : <Offline />}
      <div className="lb-head">
        <Seg
          label="Period"
          items={PERIODS}
          value={period}
          onChange={(next) => {
            setPeriod(next);
            setPage(1);
          }}
        />
        <p className="ln-faint ln-dated">{span(b.from, b.to)}</p>
      </div>
      <Places board={b} page={page} onPage={setPage} />
      <Mine board={b} />
      <HowPoints />
      <Membership me={b.me} noticeVersion={b.noticeVersion} online={online} />
    </div>
  );
}

function Places({ board, page, onPage }: { readonly board: BoardPage; readonly page: number; readonly onPage: (page: number) => void }) {
  if (!board.open) {
    return (
      <div className="ln-card lb-quiet">
        <Lock aria-hidden="true" />
        <p>The board opens when more learners join. Until then nobody is named, and you see only your own points.</p>
      </div>
    );
  }
  if (board.rows.length === 0) {
    return (
      <div className="ln-card lb-quiet">
        <p>Nobody has points in this period yet. Solve a problem or finish a lesson to be the first.</p>
      </div>
    );
  }
  // Three steps need three people; the rest of a tie at the third place is in the table.
  const top = board.page === 1 && board.rows.length >= 3 ? board.rows.slice(0, 3) : [];
  const rest = board.rows.slice(top.length);
  return (
    <div className={top.length > 0 ? "lb-board lb-has-top" : "lb-board"}>
      {top.length === 0 ? null : <TopThree rows={top} />}
      <div className="lb-side">
        {rest.length === 0 ? null : (
          <table className="lb-table">
            <caption className="ln-sr">Places on the leaderboard</caption>
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Learner</th>
                <th scope="col" className="lb-num">
                  Points
                </th>
                <th scope="col" className="lb-num">
                  Days
                </th>
              </tr>
            </thead>
            <tbody>
              {rest.map((r) => (
                <tr key={`${r.rank}-${r.name}`} className={r.you ? "lb-you" : undefined}>
                  <td className="lb-rank">#{r.rank}</td>
                  <th scope="row">
                    <Who row={r} />
                  </th>
                  <td className="lb-num lb-points">
                    {r.points}
                    <span className="lb-unit"> {r.points === 1 ? "point" : "points"}</span>
                  </td>
                  <td className="lb-num ln-faint">
                    {r.days}
                    <span className="lb-unit"> {r.days === 1 ? "day" : "days"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {board.pages > 1 ? (
          <nav className="lb-pager" aria-label="Pages of the leaderboard">
            <button type="button" className="ln-btn ln-btn-sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>
              Previous
            </button>
            <span className="ln-faint">
              Page {board.page} of {board.pages}
            </span>
            <button type="button" className="ln-btn ln-btn-sm" disabled={page >= board.pages} onClick={() => onPage(page + 1)}>
              Next
            </button>
          </nav>
        ) : null}
      </div>
    </div>
  );
}

function Who({ row }: { readonly row: Pick<BoardRow, "name" | "you"> }) {
  return (
    <span className="lb-who">
      <span className="ln-avatar lb-avatar" aria-hidden="true">
        {initials(row.name)}
      </span>
      <span className="lb-name" data-content>
        {row.name}
      </span>
      {row.you ? <span className="lb-tag">You</span> : null}
    </span>
  );
}

/** First in the middle, second at its left, third at its right; read in the order of the places. A step's height is its rank's, so a tie stands level. */
function TopThree({ rows }: { readonly rows: readonly BoardRow[] }) {
  return (
    <section className="lb-top" aria-label="Top three">
      <ol>
        {rows.map((r, i) => (
          <li key={r.name} className={`lb-step lb-step-${r.rank} lb-at-${i + 1}${r.you ? " lb-you" : ""}`}>
            <span className="ln-avatar lb-avatar lb-avatar-big" aria-hidden="true">
              {initials(r.name)}
            </span>
            <span className="lb-name" data-content>
              {r.name}
            </span>
            {r.you ? <span className="lb-tag">You</span> : null}
            <span className="lb-block">
              <span className="lb-block-rank">
                #{r.rank}
              </span>
              <span className="lb-points">{points(r.points)}</span>
              <span className="ln-faint">{days(r.days)}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The learner's own place, always shown, and what gets them on when they have none. */
function Mine({ board }: { readonly board: BoardPage }) {
  const { me } = board;
  const next = me.ageLocked
    ? "Learners under 18 cannot join the leaderboard."
    : !me.joined
      ? "You are not on the leaderboard. Join below to get a place."
      : me.hiddenReason !== null
        ? `Your name is hidden: ${me.hiddenReason}`
        : me.points === 0
          ? "Solve a problem or finish a lesson to get on the board."
          : me.pastEnd
            ? "Places are worked out for the first 1,000 learners, and yours is after them for now. Your points count."
            : board.open && me.rank === null
              ? "Your place shows here within a minute."
              : null;
  return (
    <section className="ln-card lb-mine" aria-label="Your place">
      <span className="lb-rank">{me.rank === null ? "–" : `#${me.rank}`}</span>
      <Who row={{ name: me.name ?? "You", you: me.joined }} />
      <span className="lb-mine-n">
        <b className="lb-points">{me.points ?? "–"}</b> <span className="ln-faint">{me.points === 1 ? "point" : "points"}</span>
      </span>
      <span className="lb-mine-n">
        <b>{me.days ?? "–"}</b> <span className="ln-faint">{me.days === 1 ? "day" : "days"}</span>
      </span>
      {next === null ? null : <p className="lb-mine-next">{next}</p>}
    </section>
  );
}

function HowPoints() {
  return (
    <details className="ln-card lb-how">
      <summary>How points work</summary>
      <dl>
        <div>
          <dt>A problem solved for the first time</dt>
          <dd>4, 7 or 10, by how hard it is</dd>
        </div>
        <div>
          <dt>The problem of the day, on its day</dt>
          <dd>3 more</dd>
        </div>
        <div>
          <dt>A lesson finished</dt>
          <dd>3, for two a day</dd>
        </div>
        <div>
          <dt>Five quiz questions right in a day</dt>
          <dd>3</dd>
        </div>
        <div>
          <dt>A problem solved again after a week</dt>
          <dd>2, for two a day</dd>
        </div>
      </dl>
      <p>A day gives 20 points at most, so steady days count for more than one long one. Sending the same answer again gives nothing. Equal points and days share a place.</p>
    </details>
  );
}

const longDay = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long" }).format(new Date(iso));
const why = (error: unknown) => saidWhy(error) ?? "That did not work. Nothing has changed: try again.";

function Membership({ me, noticeVersion, online }: { readonly me: BoardMe; readonly noticeVersion: number; readonly online: boolean }) {
  const { site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const [renaming, setRenaming] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const refresh = () => queryClient.invalidateQueries({ queryKey: learnKey(site, "board") });
  const join = useMutation({
    mutationFn: (name: string) => new SocialApi(client).joinBoard(name, noticeVersion),
    onSuccess: async (page) => {
      setRenaming(false);
      notify({ tone: "ok", text: `You appear as ${page.me.name}.` });
      await refresh();
    },
  });
  const leave = useMutation({
    mutationFn: () => new SocialApi(client).leaveBoard(),
    onSuccess: async () => {
      setLeaving(false);
      notify({ tone: "ok", text: "You left the leaderboard. Your name and points are deleted." });
      await refresh();
    },
  });
  if (me.ageLocked && !me.joined) return null;
  if (!me.joined) {
    return (
      <section className="ln-card ln-card-pad lb-join" aria-labelledby="lb-join-h">
        <h2 id="lb-join-h">Join the leaderboard</h2>
        <p>Other signed-in learners here will see your board name, your points and how many days you practised. Not your account name, email, college, class or streak. Leave any time; your name and points are deleted at once.</p>
        <p className="ln-faint">
          {me.renameFrom === null ? (
            "A name can change once in 30 days. If you leave before that, we keep the date and a scrambled copy of the name until the 30 days end, so that leaving does not change it."
          ) : (
            <>
              You left not long after choosing a name. Until <span className="ln-dated">{longDay(me.renameFrom)}</span> you can come back only under that name.
            </>
          )}
        </p>
        <NameForm label="Join" busy={join.isPending} online={online} error={join.isError ? why(join.error) : null} adult onSend={(name) => join.mutate(name)} />
      </section>
    );
  }
  return (
    <section className="ln-card ln-card-pad lb-join" aria-label="Your board name">
      <p>
        You appear as <b data-content>{me.name}</b>.
      </p>
      {renaming ? (
        <NameForm label="Save name" busy={join.isPending} online={online} error={join.isError ? why(join.error) : null} onSend={(name) => join.mutate(name)} onCancel={() => setRenaming(false)} />
      ) : (
        <div className="lb-row">
          <button type="button" className="ln-btn ln-btn-sm" disabled={me.renameFrom !== null || !online} onClick={() => setRenaming(true)}>
            Change name
          </button>
          <button type="button" className="ln-btn ln-btn-sm" disabled={!online} onClick={() => setLeaving(true)}>
            Leave the leaderboard
          </button>
          {me.renameFrom === null ? null : (
            <span className="ln-faint">
              A name can change once in 30 days: next from <span className="ln-dated">{longDay(me.renameFrom)}</span>.
            </span>
          )}
        </div>
      )}
      {leaving ? (
        <Dialog label="Leave the leaderboard" onClose={() => setLeaving(false)} className="lb-dialog">
          <h2>Leave the leaderboard?</h2>
          <p>Your name and points are deleted now. If you join again later, this week and this month are counted again from your work.{me.renameFrom === null ? "" : ` Until ${longDay(me.renameFrom)} you can come back only under this name.`}</p>
          {leave.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              {why(leave.error)}
            </p>
          ) : null}
          <div className="lb-row">
            <button type="button" className="ln-btn ln-btn-pri" disabled={leave.isPending} onClick={() => leave.mutate()}>
              {leave.isPending ? "Leaving…" : "Leave"}
            </button>
            <button type="button" className="ln-btn" onClick={() => setLeaving(false)}>
              Stay
            </button>
          </div>
        </Dialog>
      ) : null}
    </section>
  );
}

/** The board name, typed here and never filled in from the account; the first time with "I am 18 or older". */
function NameForm({ label, busy, online, error, adult = false, onSend, onCancel }: { readonly label: string; readonly busy: boolean; readonly online: boolean; readonly error: string | null; readonly adult?: boolean; readonly onSend: (name: string) => void; readonly onCancel?: () => void }) {
  const id = useId();
  const [name, setName] = useState("");
  const [old, setOld] = useState(false);
  const [missing, setMissing] = useState<string | null>(null);
  const said = missing ?? error;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const wrong = name.trim().length < 2 ? "Type a name of 2 to 40 letters." : adult && !old ? "The leaderboard is for learners of 18 and older: tick the box if you are." : null;
    setMissing(wrong);
    if (wrong === null) onSend(name.trim());
  };
  return (
    <form className="lb-form" onSubmit={submit} noValidate>
      <label className="ln-field" htmlFor={`${id}-name`}>
        Board name
        <input
          id={`${id}-name`}
          className="ln-input"
          value={name}
          maxLength={40}
          autoComplete="off"
          aria-describedby={said === null ? `${id}-hint` : `${id}-hint ${id}-error`}
          aria-invalid={said === null ? undefined : true}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p className="ln-faint" id={`${id}-hint`}>
        A name you are happy for others to read. It need not be your own.
      </p>
      {adult ? (
        <label className="lb-check">
          <input type="checkbox" checked={old} onChange={(e) => setOld(e.target.checked)} /> I am 18 or older
        </label>
      ) : null}
      {said === null ? null : (
        <p className="ln-notice ln-notice-error" id={`${id}-error`} role="alert">
          {said}
        </p>
      )}
      <div className="lb-row">
        <button type="submit" className="ln-btn ln-btn-pri" disabled={busy || !online}>
          {busy ? "Saving…" : label}
        </button>
        {onCancel === undefined ? null : (
          <button type="button" className="ln-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
        {online ? null : <span className="ln-faint">You are offline</span>}
      </div>
    </form>
  );
}
