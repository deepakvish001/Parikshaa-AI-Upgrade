import { useMemo, useState, type ReactNode } from "react";
import { Check, Ticket, Trophy, Zap } from "lucide-react";
import { Meter, OfflineBanner, PHONE_QUERY, Seg, useMedia } from "@parikshaa/brand/kit";
import type { ContestKind, ContestWhen, RatingPoint } from "@parikshaa/core/browser";
import { useServerNow } from "../contest/time.ts";
import { useContestList, useContestRating, useContestRuns, useProctoredList, type ContestRatingView, type ListedContest, type RunUnderWay } from "./api-contests.ts";
import { useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { art, PageHead } from "./page-head.tsx";
import { Nothing, Section } from "./page-parts.tsx";

/**
 * The contests' list, as the approved mock's Contests page (docs/learn/mock-v6): the rounds around today on a line, tabs
 * by when with how many are in each, a live one with its clock, the others a row each with the one thing to do next, and
 * the learner's last rounds and rating. `ContestHub` (TP6, `contestOneList`) has proctored and practice contests
 * together; `ProctoredHub`, until a site turns that on, the proctored ones. Nobody else's name or rating is here.
 */
type Tab = ContestWhen | "invited";
const TABS: readonly { readonly id: Tab; readonly label: string }[] = [
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "invited", label: "Invited" },
];
type KindFilter = "all" | ContestKind;
const KINDS: readonly { readonly id: KindFilter; readonly label: string }[] = [
  { id: "all", label: "All" },
  { id: "proctored", label: "Proctored" },
  { id: "practice", label: "Practice" },
];
const LEVEL: Readonly<Record<string, string>> = { standard: "full screen", strict: "camera and screen", maximum: "camera, screen and phone", classroom: "in the room" };
const NONE: Readonly<Record<Tab, readonly [title: string, body: string]>> = {
  live: ["No contest is live right now", "When one is scheduled it shows here, with its date and its rules."],
  upcoming: ["No contest is coming up yet", "When one is scheduled it shows here, with its date and its rules."],
  past: ["No past contests yet", "Once a contest ends, its results and its practice are here."],
  invited: ["No contest is by invitation right now", "A round only invited learners can enter, such as a college's own, is marked here."],
};
const PAGE = 20;
const DAY_MS = 86_400_000;

const IST = "Asia/Kolkata";
const DAY = new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: IST });
const MONTH = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: IST });
const WEEKDAY = new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: IST });
const TIME = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: IST });
const FULL = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: IST });
const SHORT = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: IST });
const plural = (n: number, one: string) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : `${one}s`}`;
function length(from: string, to: string): string {
  const minutes = Math.round((Date.parse(to) - Date.parse(from)) / 60_000);
  const [days, hours, rest] = [Math.floor(minutes / 1440), Math.floor((minutes % 1440) / 60), minutes % 60];
  return [days > 0 ? plural(days, "day") : null, hours > 0 ? `${hours} h` : null, rest > 0 ? `${rest} min` : null].filter(Boolean).join(" ");
}
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
/** "Proctored: camera and screen", or "Practice". */
const kindOf = (c: ListedContest) => (c.kind === "practice" ? "Practice" : c.preset !== null && LEVEL[c.preset] !== undefined ? `Proctored: ${LEVEL[c.preset]}` : "Proctored");

/** Every contest in one list, under the title and the line the site gave it. */
export function ContestHub({ children }: { readonly children?: ReactNode }) {
  const query = useContestList();
  const list = query.data;
  return (
    <Page title={list?.title ?? "Contests"} lede={list?.lede ?? ""} query={query} contests={list?.contests ?? []} runs={list?.runs ?? []}>
      {children}
    </Page>
  );
}

/** The proctored contests alone, as `GET …/proctored-contests` has them. */
export function ProctoredHub({ children }: { readonly children?: ReactNode }) {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  const query = useProctoredList(features.contestVirtual);
  const runs = useContestRuns(features.contestVirtual && signedIn);
  return (
    <Page
      title="Contests"
      lede="Timed, with a real rank. Every attempt is recorded, and a person reviews anything that looks wrong before it counts."
      query={query}
      contests={query.data ?? []}
      runs={runs.data?.runs ?? []}
    >
      {children}
    </Page>
  );
}

function Page({ title, lede, query, contests, runs, children }: { readonly title: string; readonly lede: string; readonly query: ReturnType<typeof useContestList> | ReturnType<typeof useProctoredList>; readonly contests: readonly ListedContest[]; readonly runs: readonly RunUnderWay[]; readonly children?: ReactNode }) {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  const online = useOnline();
  const rated = features.contestRating && signedIn;
  return (
    <div className="pp-page lf-page">
      <PageHead title={title} sub={lede === "" ? undefined : lede} tone="pink" picture="cp" />
      {online || query.data === undefined ? null : <OfflineBanner title="You are offline.">The list shows what was last loaded.</OfflineBanner>}
      {runs.map((run) => (
        <UnderWay key={run.id} run={run} />
      ))}
      {waitingForNetwork(query) ? (
        <Offline waiting />
      ) : query.isPending ? (
        <Loading />
      ) : query.isError ? (
        <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={2} />
      ) : (
        <Rounds contests={contests} rated={rated} />
      )}
      {rated ? <RatingCard /> : null}
      {children}
    </div>
  );
}

function Rounds({ contests, rated }: { readonly contests: readonly ListedContest[]; readonly rated: boolean }) {
  const { href } = useLearn();
  const [picked, setPicked] = useState<Tab | null>(null);
  const [kind, setKind] = useState<KindFilter>("all");
  const [shown, setShown] = useState(PAGE);
  const ofKind = contests.filter((c) => kind === "all" || c.kind === kind);
  const inTab = (id: Tab) => ofKind.filter((c) => (id === "invited" ? c.invited : c.when === id));
  const n = (id: Tab) => inTab(id).length;
  // Where there is something to do now; else what is to come, else what can be practised.
  const tab = picked ?? (n("live") > 0 ? "live" : n("upcoming") > 0 ? "upcoming" : n("past") > 0 ? "past" : "upcoming");
  const rows = inTab(tab);
  const next = tab === "live" ? inTab("upcoming").slice(0, 3) : [];
  const both = new Set(contests.map((c) => c.kind)).size > 1;
  const pick = (id: Tab) => {
    setPicked(id);
    setShown(PAGE);
  };
  return (
    <>
      <Ruler contests={contests} onPick={pick} />
      <div className="lf-filters">
        <Seg
          className="pp-seg"
          label="When"
          value={tab}
          onChange={pick}
          items={TABS.map((w) => ({
            id: w.id,
            label: (
              <>
                {w.id === "live" && n("live") > 0 ? <i className="lf-dot" aria-hidden="true" /> : null}
                {w.label} <small>{n(w.id)}</small>
              </>
            ),
          }))}
        />
        {both ? (
          <Seg
            className="pp-seg"
            label="Kind of contest"
            value={kind}
            onChange={(to: KindFilter) => {
              setKind(to);
              setShown(PAGE);
            }}
            items={KINDS}
          />
        ) : null}
      </div>
      {rows.length === 0 ? (
        <Nothing
          picture="podium"
          title={NONE[tab][0]}
          body={NONE[tab][1]}
          action={
            <a className="ln-btn ln-btn-pri" href={href("")}>
              Practise meanwhile
            </a>
          }
        />
      ) : (
        <ul className="lf-list" aria-label={`${TABS.find((w) => w.id === tab)!.label} contests`}>
          {rows.slice(0, shown).map((c) => (c.when === "live" ? <LiveCard key={`${c.kind}-${c.slug}`} contest={c} /> : <Row key={`${c.kind}-${c.slug}`} contest={c} rated={rated} />))}
        </ul>
      )}
      {rows.length > shown ? (
        <button type="button" className="ln-btn lf-more" onClick={() => setShown(shown + PAGE)}>
          Show {Math.min(PAGE, rows.length - shown)} more
        </button>
      ) : null}
      {next.length === 0 ? null : (
        <Section id="lf-next" title="Next up">
          <ul className="lf-list">
            {next.map((c) => (
              <Row key={`${c.kind}-${c.slug}`} contest={c} rated={rated} headingLevel={3} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

/** India's own midnight before a moment (IST is UTC+5:30, all year). */
const midnight = (at: number) => Math.floor((at + 5.5 * 3_600_000) / DAY_MS) * DAY_MS - 5.5 * 3_600_000;

/** The rounds around today, on a line; nothing where there is none. The list below says each in words, so this is a picture, and a shortcut for a pointer. */
function Ruler({ contests, onPick }: { readonly contests: readonly ListedContest[]; readonly onPick: (tab: Tab) => void }) {
  const phone = useMedia(PHONE_QUERY);
  const today = midnight(useServerNow(60_000));
  const [before, after] = phone ? [7, 9] : [14, 16];
  const x = (at: number) => `${((at - today) / DAY_MS + before) * (100 / (before + after))}%`;
  // A live round is today's, whenever it began.
  const at = (c: ListedContest) => (c.when === "live" ? today : midnight(Date.parse(c.startsAt)));
  const near = contests.filter((c) => at(c) >= today - before * DAY_MS && at(c) <= today + after * DAY_MS);
  if (near.length === 0) return null;
  const days = Array.from({ length: before + after + 1 }, (_, i) => today + (i - before) * DAY_MS);
  return (
    <div className="lf-ruler" aria-hidden="true">
      <div className="lf-ruler-line">
        {days.map((day) => {
          const monday = new Date(day + DAY_MS / 2).getUTCDay() === 1;
          return (
            <i key={day} className={monday ? "lf-week" : undefined} style={{ insetInlineStart: x(day) }}>
              {monday ? (
                <small>
                  {DAY.format(day)} {MONTH.format(day)}
                </small>
              ) : null}
            </i>
          );
        })}
        <b style={{ insetInlineStart: x(today) }}>Today</b>
        {near.map((c) => {
          const what = c.when !== "past" && c.invited ? "invited" : c.when;
          return (
            <span key={`${c.kind}-${c.slug}`} className={`lf-at lf-at-${what}`} style={{ insetInlineStart: x(at(c)) }} title={c.title} onClick={() => onPick(c.when)}>
              {what === "live" ? <Zap /> : what === "past" ? <Check /> : what === "invited" ? <Ticket /> : <Trophy />}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** A contest's page is the contest app's or the older site's (PracticeRoot.tsx chooses at load): a load of its address, never a move within Learn. */
function useAddress() {
  const { href } = useLearn();
  return {
    page: (c: Pick<ListedContest, "kind" | "slug">) => (c.kind === "proctored" ? href(`contest/${c.slug}`) : href(`contests/${encodeURIComponent(c.slug)}`)),
    after: (c: Pick<ListedContest, "kind" | "slug">) => href(c.kind === "proctored" ? `contest/${c.slug}/practice` : `contest/practice/${c.slug}`),
  };
}

function UnderWay({ run }: { readonly run: RunUnderWay }) {
  const { after } = useAddress();
  return (
    <section className="pp-card lf-run" aria-label="Your contest under way">
      <p>
        <b data-content>{run.title}</b>: your clock runs until {FULL.format(Date.parse(run.endsAt))} IST.
      </p>
      <a className="ln-btn ln-btn-pri" href={after(run)}>
        Go on
      </a>
    </section>
  );
}

const two = (n: number) => String(n).padStart(2, "0");
/** "01:10:59", with the days before it when there are any. */
const left = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(s / 86_400);
  return `${days > 0 ? `${plural(days, "day")} ` : ""}${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
};

/** A live round: its clock, and the way in. */
function LiveCard({ contest: c }: { readonly contest: ListedContest }) {
  const { page } = useAddress();
  const over = Date.parse(c.endsAt) - useServerNow();
  const into = c.kind === "proctored" && c.mine === "registered" ? `${page(c)}/live` : page(c);
  return (
    <li className="lf-live ln-tone ln-t-pink">
      <div>
        <p className="lf-now">
          <i className="lf-dot" aria-hidden="true" />
          Live now
        </p>
        <h2 className="lf-live-title">
          <a href={page(c)} data-content>
            {c.title}
          </a>
        </h2>
        <p className="lf-clock" role="timer" aria-label="Time left">
          {left(over)}
        </p>
        <p>
          {over > 0 ? "left in this round" : "This round has ended"}. {plural(c.problems, "problem")}, {c.rated ? "rated" : "unrated"}. {kindOf(c)}.
          {c.people === null || c.people === 0 ? null : (
            <>
              {" "}
              <span>{c.people.toLocaleString("en-IN")} {c.kind === "proctored" ? "registered" : "took part"}</span>.
            </>
          )}
          {c.invited ? " Invited learners only." : null}
        </p>
        <div className="lf-live-acts">
          {c.mine === "disqualified" ? (
            <Standing contest={c} rated={false} />
          ) : (
            <a className="ln-btn lf-join" href={into}>
              {c.kind === "practice" || c.mine === "registered" ? "Join the round" : "See the round"}
              <ArrowRight aria-hidden="true" />
            </a>
          )}
          {c.kind === "practice" ? null : (
            <a className="ln-btn lf-standings" href={`${page(c)}/board`}>
              See the standings
            </a>
          )}
          {c.mine === null || c.mine === "disqualified" ? null : <Standing contest={c} rated={false} />}
        </div>
      </div>
      <img src={art("podium")} alt="" width="190" height="190" />
    </li>
  );
}

/** How the learner stands in a contest, in a word or two; with nothing to say of them, whether it is rated. */
function Standing({ contest: c, rated }: { readonly contest: ListedContest; readonly rated: boolean }) {
  const { signedIn } = useLearnData();
  if (c.mine === "disqualified") return <span className="lf-down">Disqualified</span>;
  if (rated && c.result !== null)
    return (
      <span className="lf-place">
        <span>
          <b>{c.result.rank.toLocaleString("en-IN")}</b> of {c.result.field.toLocaleString("en-IN")}
        </span>
        <span className={c.result.change < 0 ? "lf-down" : "lf-up"}>{signed(c.result.change)} rating</span>
      </span>
    );
  if (c.mine !== null) return <span className="lf-up">{c.when === "past" ? (c.mine === "took" ? "You took part" : "You registered") : c.mine === "took" ? "Taking part" : "Registered"}</span>;
  if (c.when === "past" && signedIn) return <span>You did not take part</span>;
  return <span>{c.rated ? "Rated" : "Unrated"}</span>;
}

function Row({ contest: c, rated, headingLevel = 2 }: { readonly contest: ListedContest; readonly rated: boolean; readonly headingLevel?: 2 | 3 }) {
  const { page, after } = useAddress();
  const { signedIn } = useLearnData();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const at = Date.parse(c.startsAt);
  const past = c.when === "past";
  // The leaf has the day and the month: a round far from today says its year too.
  const far = Math.abs(at - Date.now()) > 180 * DAY_MS;
  const main: ReactNode =
    c.mine === "disqualified" ? null : c.when === "upcoming" ? (
      <a className="ln-btn" href={page(c)}>
        {c.kind === "practice" ? "Details" : c.mine === "registered" ? "Rules" : "Register"}
      </a>
    ) : c.after.practice ? (
      <a className="ln-btn" href={after(c)}>
        Practise
      </a>
    ) : null;
  return (
    <li className="lf-row">
      <time className="lf-date" dateTime={c.startsAt}>
        {MONTH.format(at)} <b>{DAY.format(at)}</b>
      </time>
      <div className="lf-row-main">
        <Heading className="lf-row-title">
          <a href={page(c)} data-content>
            {c.title}
          </a>
        </Heading>
        <p>
          {far ? SHORT.format(at) : WEEKDAY.format(at)}, {TIME.format(at)} IST. {length(c.startsAt, c.endsAt)}, {plural(c.problems, "problem")}
          {c.people === null ? null : (
            <>
              , <span>{c.kind === "proctored" ? `${c.people.toLocaleString("en-IN")} registered` : `${c.people.toLocaleString("en-IN")} took part`}</span>
            </>
          )}
        </p>
        <p className="lf-kind">
          {kindOf(c)}.{/* Where Standing has nothing to say of the learner, it says this. */}
          {!c.rated && (c.mine !== null || (past && signedIn)) ? " Unrated." : null}
          {c.invited ? " Invited learners only." : null}
          {past && !c.resultsOut ? " Results in review." : null}
        </p>
      </div>
      <p className="lf-stand">
        <Standing contest={c} rated={rated} />
      </p>
      <div className="lf-acts">
        {main}
        {past ? (
          <a className="ln-btn ln-btn-ghost" href={c.kind === "practice" ? page(c) : c.entered ? `${page(c)}/result` : `${page(c)}/board`}>
            {c.kind === "proctored" && c.entered ? "Result" : "Scoreboard"}
          </a>
        ) : null}
      </div>
    </li>
  );
}

// --- the rating ---------------------------------------------------------------------------------------------------------------

function RatingCard() {
  const query = useContestRating(true);
  if (query.isPending) return <Loading shape="cards" />;
  if (query.isError) return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={2} />;
  return (
    <>
      <LastRounds history={query.data.history} />
      <Rating view={query.data} />
    </>
  );
}

/** The learner's last four rated rounds, newest first, each with what it did to the rating. */
function LastRounds({ history }: { readonly history: readonly RatingPoint[] }) {
  if (history.length === 0) return null;
  return (
    <Section id="lf-last" title="Your last rounds">
      <ul className="lf-last">
        {history
          .slice(-4)
          .reverse()
          .map((h) => (
            <li key={`${h.kind}-${h.slug}`} className="pp-card">
              <b data-content>{h.title}</b>
              <span className={h.after < h.before ? "lf-down" : "lf-up"}>{signed(h.after - h.before)}</span>
              <p>
                Rank {h.rank.toLocaleString("en-IN")} of {h.field.toLocaleString("en-IN")}
              </p>
            </li>
          ))}
      </ul>
    </Section>
  );
}

function Rating({ view }: { readonly view: ContestRatingView }) {
  const [open, setOpen] = useState(false);
  const last = view.history.at(-1);
  if (view.rating === null || last === undefined)
    return (
      <section className="pp-card lf-rating lf-unrated" aria-labelledby="lf-rating-h">
        <h2 id="lf-rating-h">Your contest rating</h2>
        <p>You have none yet. Take part in a rated contest and submit at least once: your rating starts from there.</p>
      </section>
    );
  const from = view.bands.filter((b) => b.from <= view.rating!).at(-1)!;
  return (
    <section className="pp-card lf-rating" aria-labelledby="lf-rating-h">
      <div className="lf-rating-now">
        <h2 id="lf-rating-h">Your contest rating</h2>
        <p className="lf-rating-n">
          <b>{view.rating}</b>
          <span className="lf-title">{view.title}</span>
        </p>
        <p className={last.after < last.before ? "lf-down" : "lf-up"}>
          {signed(last.after - last.before)} in {last.title}
        </p>
        {view.next === null ? null : (
          <>
            <Meter label={`From ${from.name} to ${view.next.name}`} value={view.rating - from.from} max={view.next.from - from.from} />
            <p className="ln-faint">
              {view.next.toGo} to {view.next.name}
            </p>
          </>
        )}
      </div>
      <Line history={view.history} />
      <dl className="lf-facts">
        <div>
          <dt>Contests</dt>
          <dd>{view.contests}</dd>
        </div>
        <div>
          <dt>Best rating</dt>
          <dd>{view.best}</dd>
        </div>
        <div>
          <dt>Top three</dt>
          <dd>{view.topThree}</dd>
        </div>
      </dl>
      <button type="button" className="ln-btn lf-history-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide every contest" : "See every contest"}
      </button>
      {open ? <History history={view.history} /> : null}
    </section>
  );
}

/** The rating after each contest, as a line. The table under it says the same in words, so this is a picture only. */
function Line({ history }: { readonly history: readonly RatingPoint[] }) {
  const points = useMemo(() => [history[0]!.before, ...history.map((h) => h.after)], [history]);
  const [low, high] = [Math.min(...points), Math.max(...points)];
  const span = Math.max(40, high - low);
  const at = points.map((p, i) => [8 + (i * 304) / (points.length - 1), 88 - ((p - low) * 76) / span] as const);
  const d = at.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [x, y] = at.at(-1)!;
  return (
    <svg className="lf-line" viewBox="0 0 320 96" role="img" aria-label={`Rating from ${points[0]} to ${points.at(-1)} over ${plural(history.length, "contest")}`} preserveAspectRatio="none">
      <path d={`${d} L${x.toFixed(1)} 96 L8 96 Z`} className="lf-line-area" />
      <path d={d} className="lf-line-path" vectorEffect="non-scaling-stroke" />
      {/* A dot that stays round however wide the picture is drawn. */}
      <path d={`M${x.toFixed(1)} ${y.toFixed(1)} h0.01`} className="lf-line-dot" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function History({ history }: { readonly history: readonly RatingPoint[] }) {
  return (
    <div className="pp-table lf-table" tabIndex={0} role="region" aria-label="Every rated contest">
      <table>
        <thead>
          <tr>
            <th scope="col">Contest</th>
            <th scope="col">Date</th>
            <th scope="col">Place</th>
            <th scope="col">Rating</th>
            <th scope="col">Change</th>
          </tr>
        </thead>
        <tbody>
          {[...history].reverse().map((h) => (
            <tr key={`${h.kind}-${h.slug}`}>
              <th scope="row" data-content>
                {h.title}
              </th>
              <td>{SHORT.format(Date.parse(h.at))}</td>
              <td>
                {h.rank} of {h.field}
              </td>
              <td>{h.after}</td>
              <td className={h.after < h.before ? "lf-down" : "lf-up"}>{signed(h.after - h.before)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
