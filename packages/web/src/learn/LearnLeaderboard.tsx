import { useDeferredValue, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, CalendarCheck, CodeXml, Flame, ListChecks, Lock, Repeat } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { BoardMe, BoardPage, BoardPeriod, BoardRow, RatingBoard, RatingRow } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { useContestRating } from "./api-contests.ts";
import { saidWhy, SocialApi, useBoard, useRatingBoard } from "./api-social.ts";
import { Bar, Box, Tag, toneClass } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import type { LearnIcon } from "./icons.tsx";
import { Change, Face, RatingLine } from "./own-parts.tsx";
import { art, PageHead } from "./page-head.tsx";
import { ChevronLeft, ChevronRight, Choose, count, Finder } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";
import type { Tone } from "./screens.ts";
import "./learn-social.css";

/**
 * Leaderboard, a page of its own (the approved mock's, docs/learn/mock-v7 pages.js `Leaderboard`; until 27 Dec 2026 a tab
 * of Achievements): everyone by contest rating, with their titles, and by the points of steady work, a week or a month at
 * a time (TP2 row 72; TP2-PLAN §8). The rating's board is there while the site's contests are rated.
 *
 * Only learners who joined are on either, under a name they typed for it here; on the rating's, only those who agreed
 * that others see their contest rating (core `BOARD_RATING_NOTICE`): who joined before it was asked says so here first.
 */

type By = "rating" | "points";
const PERIODS: readonly { readonly id: BoardPeriod; readonly label: string }[] = [
  { id: "week", label: "This week" },
  { id: "last-week", label: "Last week" },
  { id: "month", label: "This month" },
];
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const span = (from: string, to: string) => `${day.format(new Date(from))} to ${day.format(new Date(to))}`;
const days = (n: number) => (n === 1 ? "1 day" : `${n} days`);
const points = (n: number) => (n === 1 ? "1 point" : `${n} points`);
/** A title's colour, the same wherever it is named. */
const TITLE_TONE: Readonly<Record<string, Tone>> = { Grandmaster: "red", Master: "gold", Expert: "violet", Coder: "blue", Learner: "teal", Newbie: "green" };
const titleTone = (title: string): Tone => TITLE_TONE[title] ?? "slate";

export function Leaderboard() {
  const { signedIn } = useLearnData();
  const settings = useSettings();
  const online = useOnline();
  const rated = settings.features.contestRating;
  const [by, setBy] = useState<By>("rating");
  const at: By = rated ? by : "points";
  const head = (
    <PageHead title="Leaderboard" sub={at === "rating" ? "Everyone who joined, by contest rating." : "Points for steady work, week by week. Only learners who joined are on it."} tone="gold">
      {signedIn && rated ? (
        <Seg<By>
          label="Leaderboard by"
          value={by}
          onChange={setBy}
          items={[
            { id: "rating", label: "Contest rating" },
            { id: "points", label: "Points" },
          ]}
        />
      ) : null}
      {screenOn(settings, "contests") ? (
        <ScreenLink to="contests" className="ln-btn">
          Contests
        </ScreenLink>
      ) : null}
    </PageHead>
  );
  return (
    <div className="vk-stack lb-page">
      {head}
      {online || !signedIn ? null : <Offline />}
      {!signedIn ? <SignedOut title="Sign in to see the leaderboard" /> : at === "rating" ? <ByRating /> : <ByPoints />}
    </div>
  );
}

/** What stands in a board's place while it is read or cannot be; null when it is there. */
function before(query: Parameters<typeof waitingForNetwork>[0] & { readonly isPending: boolean; readonly isError: boolean; readonly error: unknown; readonly isFetching: boolean; readonly refetch: () => unknown }): ReactNode {
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.isPending) return <Loading shape="cards" />;
  if (!query.isError) return null;
  if (query.error instanceof ApiError && query.error.code === "off") return <p className="ln-notice ln-notice-info">The leaderboard is not open on this site.</p>;
  return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />;
}

// --- by contest rating -------------------------------------------------------------------------------------------------------

function ByRating() {
  const [q, setQ] = useState("");
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);
  const said = useDeferredValue(q.trim());
  const query = useRatingBoard({ page, q: said, title });
  // Who one is on the board, and the way onto it or off it: the points board's own answer.
  const mine = useBoard("week", 1).data;
  const [toMe, setToMe] = useState(false);
  const board = query.data;
  const settled = board !== undefined && !query.isPlaceholderData;
  useEffect(() => {
    if (!toMe || !settled) return;
    setToMe(false);
    document.getElementById("lb-you")?.scrollIntoView({ block: "center" });
  }, [toMe, settled]);
  const wait = board === undefined ? before(query) : null;
  if (board === undefined) return wait;
  const { me } = board;
  const filtered = said !== "" || title !== "";
  return (
    <div className="vk-two">
      <div className="vk-stack">
        {board.top.length < 3 ? null : <Podium rows={board.top} say={(r) => <Said title={r.title} rating={r.rating} />} />}
        {!board.open ? (
          <Quiet locked>The board opens when more learners join. Until then nobody is named, and you see only your own rating.</Quiet>
        ) : (
          <>
            <div className="lb-tools" role="search">
              <Finder
                label="Search a name"
                value={q}
                onChange={(next) => {
                  setQ(next);
                  setPage(1);
                }}
              />
              <Choose
                label="Title"
                value={title}
                none=""
                onChange={(next) => {
                  setTitle(next);
                  setPage(1);
                }}
                options={[["", "Every title"], ...board.titles.map((t) => [t.name, t.name] as const)]}
              />
              {me.page === null ? null : (
                <button
                  type="button"
                  className="ln-btn"
                  onClick={() => {
                    setQ("");
                    setTitle("");
                    setPage(me.page!);
                    setToMe(true);
                  }}
                >
                  Go to me
                </button>
              )}
            </div>
            <Ratings board={board} filtered={filtered} onPage={setPage} />
          </>
        )}
        {mine === undefined ? null : <Membership me={mine.me} noticeVersion={mine.noticeVersion} />}
      </div>
      <aside className="vk-stack" aria-label="Your place and the titles">
        <MyRating board={board} />
        {board.open ? <Titles board={board} /> : null}
        <MyRounds />
      </aside>
    </div>
  );
}

const Said = ({ title, rating }: { readonly title: string; readonly rating: number }) => (
  <>
    <span>{title}</span> <b>{rating}</b>
  </>
);

/** The first three: the first in the middle and highest, the second at its left, the third at its right; read in their order. */
function Podium<R extends { readonly name: string; readonly rank: number; readonly you: boolean }>({ rows, say }: { readonly rows: readonly R[]; readonly say: (row: R) => ReactNode }) {
  return (
    <ol className="lb-podium" aria-label="Top three">
      {rows.slice(0, 3).map((r, i) => (
        <li key={r.name} className={`vk-tint lb-at-${i + 1} ${toneClass(PODIUM[i]!)}`}>
          {r.rank === 1 ? <img src={art("cp")} alt="" width="64" height="64" /> : <i className="lb-coin">{r.rank}</i>}
          <span className="ln-sr">Rank {r.rank} </span>
          <h2 data-content>{r.name}</h2>
          <p>{say(r)}</p>
          {r.you ? <span className="lb-tag">You</span> : null}
        </li>
      ))}
    </ol>
  );
}
const PODIUM: readonly Tone[] = ["gold", "blue", "red"];

function Quiet({ locked = false, children }: { readonly locked?: boolean; readonly children: ReactNode }) {
  return (
    <div className="vk-box lb-quiet">
      {locked ? <Lock aria-hidden="true" /> : null}
      <p>{children}</p>
    </div>
  );
}

const Who = ({ row }: { readonly row: Pick<BoardRow, "name" | "you"> }) => (
  <span className="lb-who">
    <Face name={row.name} me={row.you} />
    <span className="lb-name" data-content>
      {row.name}
    </span>
    {row.you ? <span className="lb-tag">You</span> : null}
  </span>
);

function Foot({ said, page, pages, onPage, label }: { readonly said: string; readonly page: number; readonly pages: number; readonly onPage: (page: number) => void; readonly label: string }) {
  return (
    <div className="lb-foot">
      <span>{said}</span>
      {pages < 2 ? null : (
        <nav aria-label={label}>
          <button type="button" className="ln-btn ln-btn-sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>
            <ChevronLeft aria-hidden="true" />
            Before
          </button>
          <span>
            <span className="ln-sr">Page </span>
            {page} / {pages}
          </span>
          <button type="button" className="ln-btn ln-btn-sm" disabled={page >= pages} onClick={() => onPage(page + 1)}>
            Next
            <ChevronRight aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}

const people = (n: number) => (n === 1 ? "1 person" : `${count(n)} people`);

function Ratings({ board, filtered, onPage }: { readonly board: RatingBoard; readonly filtered: boolean; readonly onPage: (page: number) => void }) {
  if (board.rows.length === 0) return <Quiet>{filtered ? "No one here by that name or title." : "Nobody has a rating yet. It starts with a rated contest."}</Quiet>;
  return (
    <div className="vk-box lb-box">
      <div className="lb-scroll">
        <table className="lb-table">
          <caption className="ln-sr">Learners by contest rating</caption>
          <thead>
            <tr>
              <th scope="col" className="lb-c-rank">
                Rank
              </th>
              <th scope="col">Name</th>
              <th scope="col" className="lb-mid">
                Title
              </th>
              <th scope="col" className="lb-num">
                Rating
              </th>
              <th scope="col" className="lb-num lb-far">
                Last round
              </th>
              <th scope="col" className="lb-num lb-far">
                Rounds
              </th>
            </tr>
          </thead>
          <tbody>
            {board.rows.map((r) => (
              <RatingLineRow key={`${r.rank}-${r.name}`} row={r} />
            ))}
          </tbody>
        </table>
      </div>
      <Foot said={people(board.found)} page={board.page} pages={board.pages} onPage={onPage} label="Pages of the leaderboard" />
    </div>
  );
}

const RatingLineRow = ({ row: r }: { readonly row: RatingRow }) => (
  <tr className={r.you ? "lb-you" : undefined} id={r.you ? "lb-you" : undefined}>
    <td className="lb-c-rank">{r.rank}</td>
    <th scope="row">
      <Who row={r} />
    </th>
    <td className="lb-mid">
      <Tag tone={titleTone(r.title)}>{r.title}</Tag>
    </td>
    <td className="lb-num">
      <b>{r.rating}</b>
    </td>
    <td className="lb-num lb-far">
      <Change by={r.change} />
    </td>
    <td className="lb-num lb-far lb-quiet-n">{r.contests}</td>
  </tr>
);

/** The learner's own place, or what is between them and one. */
function MyRating({ board }: { readonly board: RatingBoard }) {
  const { me } = board;
  if (me.rating === null)
    return (
      <Mine label="Your rank" big="–">
        <p>You have no rating yet. Take part in a rated contest and submit at least once.</p>
      </Mine>
    );
  const to = me.next;
  return (
    <Mine label={me.rank === null ? "Your rating" : "Your rank"} big={count(me.rank ?? me.rating)}>
      <p>{me.rank === null ? `${me.title}, after ${me.contests === 1 ? "1 round" : `${me.contests} rounds`}.` : `of ${people(board.people)}. Rating ${me.rating}.`}</p>
      {to === null ? null : (
        <>
          <Bar done={me.rating - me.from} of={to.from - me.from} />
          <p className="lb-small">
            {me.title}, {to.toGo} more to {to.name}
          </p>
        </>
      )}
      {me.rank !== null || !board.open ? null : <p className="lb-small">{!me.joined ? "Join below to be on the board." : !me.shown ? "Others do not see your rating. You can change that below." : "Your place shows here within a minute."}</p>}
    </Mine>
  );
}

const Mine = ({ label, big, children }: { readonly label: string; readonly big: string; readonly children: ReactNode }) => (
  <section className="vk-tint lb-mine ln-tone ln-t-blue" aria-label={label}>
    <p>{label}</p>
    <b className="lb-mine-n">{big}</b>
    {children}
  </section>
);

function Titles({ board }: { readonly board: RatingBoard }) {
  const most = Math.max(1, ...board.titles.map((t) => t.learners));
  return (
    <Box id="lb-titles-h" title="Titles">
      <ul className="lb-titles">
        {board.titles.map((t, i) => (
          <li key={t.name} className={toneClass(titleTone(t.name))}>
            <span>
              <b>{t.name}</b>
              <span>{t.from === 0 ? `to ${board.titles[i - 1]!.from - 1}` : `${t.from}+`}</span>
              <span>
                {count(t.learners)}
                <span className="ln-sr"> here</span>
              </span>
            </span>
            <Bar done={t.learners} of={most} />
          </li>
        ))}
      </ul>
    </Box>
  );
}

function MyRounds() {
  const history = useContestRating(true).data?.history ?? [];
  if (history.length === 0) return null;
  return (
    <Box id="lb-rounds-h" title="Your rounds">
      <RatingLine history={history} />
    </Box>
  );
}

// --- by points ---------------------------------------------------------------------------------------------------------------

function ByPoints() {
  const [period, setPeriod] = useState<BoardPeriod>("week");
  const [page, setPage] = useState(1);
  const board = useBoard(period, page);
  const b = board.data;
  if (b === undefined) return before(board);
  return (
    <div className="vk-two">
      <div className="vk-stack">
        <div className="lb-tools">
          <Seg
            label="Period"
            items={PERIODS}
            value={period}
            onChange={(next) => {
              setPeriod(next);
              setPage(1);
            }}
          />
          <p className="lb-span ln-dated">{span(b.from, b.to)}</p>
        </div>
        {!b.open ? (
          <Quiet locked>The board opens when more learners join. Until then nobody is named, and you see only your own points.</Quiet>
        ) : b.rows.length === 0 ? (
          <Quiet>Nobody has points in this period yet. Solve a problem or finish a lesson to be the first.</Quiet>
        ) : (
          <>
            {b.page > 1 || b.rows.length < 3 ? null : <Podium rows={b.rows} say={(r) => <b>{points(r.points)}</b>} />}
            <Places board={b} onPage={setPage} />
          </>
        )}
        <Membership me={b.me} noticeVersion={b.noticeVersion} />
      </div>
      <aside className="vk-stack" aria-label="Your place and how points work">
        <MyPoints board={b} />
        <HowPoints />
      </aside>
    </div>
  );
}

/** Everyone on this page, the top three too; a bar shows each one's points against the first's. */
function Places({ board, onPage }: { readonly board: BoardPage; readonly onPage: (page: number) => void }) {
  const most = Math.max(1, ...board.rows.map((r) => r.points));
  return (
    <div className="vk-box lb-box">
      <div className="lb-scroll">
        <table className="lb-table">
          <caption className="ln-sr">Places on the leaderboard</caption>
          <thead>
            <tr>
              <th scope="col" className="lb-c-rank">
                Rank
              </th>
              <th scope="col">Name</th>
              <td className="lb-mid lb-c-bar" aria-hidden="true" />
              <th scope="col" className="lb-num">
                Points
              </th>
              <th scope="col" className="lb-num">
                Days
              </th>
            </tr>
          </thead>
          <tbody>
            {board.rows.map((r) => (
              <tr key={`${r.rank}-${r.name}`} className={r.you ? "lb-you" : undefined}>
                <td className="lb-c-rank">{r.rank}</td>
                <th scope="row">
                  <Who row={r} />
                </th>
                <td className="lb-mid lb-c-bar" aria-hidden="true">
                  <Bar done={r.points} of={most} />
                </td>
                <td className="lb-num">
                  <b>{r.points}</b>
                </td>
                <td className="lb-num lb-days">
                  <Flame aria-hidden="true" />
                  {r.days}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Foot said={span(board.from, board.to)} page={board.page} pages={board.pages} onPage={onPage} label="Pages of the leaderboard" />
    </div>
  );
}

/** The learner's own place, always shown, and what gets them on when they have none. */
function MyPoints({ board }: { readonly board: BoardPage }) {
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
    <Mine label="Your place" big={me.rank === null ? "–" : count(me.rank)}>
      <p>
        <span data-content>{me.name ?? "You"}</span>
        {me.points === null ? null : `, ${points(me.points)}`}
        {me.days === null ? null : `, ${days(me.days)}`}
      </p>
      {next === null ? null : <p className="lb-small">{next}</p>}
    </Mine>
  );
}

function HowPoints() {
  return (
    <Box id="lb-how-h" title="How points work" className="lb-how">
      <ul>
        {POINTS.map(([Icon, tone, what, gives]) => (
          <li key={what}>
            <span className={`ph-tile td-small ${toneClass(tone)}`} aria-hidden="true">
              <Icon />
            </span>
            <span>
              {what}: <b>{gives}</b>
            </span>
          </li>
        ))}
      </ul>
      <details>
        <summary>The limits</summary>
        <p>A day gives 20 points at most, so steady days count for more than one long one. Sending the same answer again gives nothing. Equal points and days share a place.</p>
      </details>
    </Box>
  );
}
const POINTS: readonly (readonly [icon: LearnIcon, tone: Tone, what: string, gives: string])[] = [
  [CodeXml, "blue", "A problem solved for the first time", "4, 7 or 10, by how hard it is"],
  [CalendarCheck, "red", "The problem of the day, on its day", "3 more"],
  [BookOpen, "teal", "A lesson finished", "3, for two a day"],
  [ListChecks, "pink", "Five quiz questions right in a day", "3"],
  [Repeat, "green", "A problem solved again after a week", "2, for two a day"],
];

// --- being on it -------------------------------------------------------------------------------------------------------------

const longDay = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long" }).format(new Date(iso));
const why = (error: unknown) => saidWhy(error) ?? "That did not work. Nothing has changed: try again.";

const RATING_WORDS = "your contest rating, its last change and how many rated contests you took";
const PROJECT_WORDS = "in each project you do, your best points, how long they took and in which language";

function Membership({ me, noticeVersion }: { readonly me: BoardMe; readonly noticeVersion: number }) {
  const { site, notify } = useLearn();
  const { client } = useLearnData();
  const { features } = useSettings();
  const online = useOnline();
  const queryClient = useQueryClient();
  const [renaming, setRenaming] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const refresh = () => Promise.all([queryClient.invalidateQueries({ queryKey: learnKey(site, "board") }), queryClient.invalidateQueries({ queryKey: learnKey(site, "board-rating") })]);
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
  // What the words they agreed to did not name yet: a yes, or a new name, agrees to all of it, so all of it is said.
  const more = [...(me.ratingShown ? [] : [RATING_WORDS]), ...(me.projectsShown ? [] : [PROJECT_WORDS])];
  const asks = (!me.ratingShown && features.contestRating) || (!me.projectsShown && features.projectBoard);
  if (me.ageLocked && !me.joined) return null;
  if (!me.joined) {
    return (
      <Box id="lb-join-h" title="Join the leaderboard" className="lb-join">
        <p>
          Other signed-in learners here will see your board name, your points and how many days you practised, and your contest rating, its last change and how many rated contests you took. In each project you do, they see your best points, how long they took and in which language. Not your account name, email, college, class or streak. Leave any time; your name and points are
          deleted at once.
        </p>
        <p className="lb-faint">
          {me.renameFrom === null ? (
            "A name can change once in 30 days. If you leave before that, we keep the date and a scrambled copy of the name until the 30 days end, so that leaving does not change it."
          ) : (
            <>
              You left not long after choosing a name. Until <span className="ln-dated">{longDay(me.renameFrom)}</span> you can come back only under that name.
            </>
          )}
        </p>
        <NameForm label="Join" busy={join.isPending} online={online} error={join.isError ? why(join.error) : null} adult onSend={(name) => join.mutate(name)} />
      </Box>
    );
  }
  return (
    <section className="vk-box vk-bb lb-join" aria-label="Your board name">
      <p>
        You appear as <b data-content>{me.name}</b>.
      </p>
      {!asks ? null : (
        <div className="lb-ask">
          <p>
            The leaderboard shows more now. Say yes, and other signed-in learners here also see {more.join("; and ")}, beside this name.
          </p>
          <button type="button" className="ln-btn ln-btn-pri" disabled={join.isPending || !online} onClick={() => join.mutate(me.name!)}>
            Yes, show it
          </button>
          {join.isError && !renaming ? (
            <p className="ln-notice ln-notice-error" role="alert">
              {why(join.error)}
            </p>
          ) : null}
        </div>
      )}
      {renaming ? (
        <NameForm label="Save name" busy={join.isPending} online={online} error={join.isError ? why(join.error) : null} onSend={(name) => join.mutate(name)} onCancel={() => setRenaming(false)} notice={more.join("; and ")} />
      ) : (
        <div className="lb-row">
          <button type="button" className="ln-btn" disabled={me.renameFrom !== null || !online} onClick={() => setRenaming(true)}>
            Change name
          </button>
          <button type="button" className="ln-btn" disabled={!online} onClick={() => setLeaving(true)}>
            Leave the leaderboard
          </button>
          {me.renameFrom === null ? null : (
            <span className="lb-faint">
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
function NameForm({ label, busy, online, error, adult = false, notice = "", onSend, onCancel }: { readonly label: string; readonly busy: boolean; readonly online: boolean; readonly error: string | null; readonly adult?: boolean; /** Saving agrees that others see their contest rating too, which they have not said yet. */ readonly notice?: string; readonly onSend: (name: string) => void; readonly onCancel?: () => void }) {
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
      <p className="lb-faint" id={`${id}-hint`}>
        A name you are happy for others to read. It need not be your own.{notice === "" ? null : ` Saving it also shows other signed-in learners here ${notice}.`}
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
        {online ? null : <span className="lb-faint">You are offline</span>}
      </div>
    </form>
  );
}
