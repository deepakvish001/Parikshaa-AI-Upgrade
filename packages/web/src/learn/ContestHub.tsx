import { useMemo, useState, type ReactNode } from "react";
import { Empty, Meter, OfflineBanner, Seg } from "@parikshaa/brand/kit";
import type { ContestKind, ContestWhen, RatingPoint } from "@parikshaa/core/browser";
import { useContestList, useContestRating, useContestRuns, type ContestRatingView, type ListedContest, type RunUnderWay } from "./api-contests.ts";
import { useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";

/**
 * Contests in one list (TP6, lane F): proctored and practice contests together, live first, each with when it is, how
 * long, and the one thing to do next; past ones with the learner's place, their results and their practice. Above it,
 * a run under way, and the learner's own rating with every contest that moved it. Nobody else's name or rating is here.
 */
const WHEN: readonly { readonly id: ContestWhen; readonly label: string }[] = [
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
];
type KindFilter = "all" | ContestKind;
const KINDS: readonly { readonly id: KindFilter; readonly label: string }[] = [
  { id: "all", label: "All" },
  { id: "proctored", label: "Proctored" },
  { id: "practice", label: "Practice" },
];
const LEVEL: Readonly<Record<string, string>> = { standard: "Full screen", strict: "Camera and screen", maximum: "Camera, screen and phone", classroom: "In the room", custom: "Proctored" };
const PAGE = 20;

const IST = "Asia/Kolkata";
const DAY = new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: IST });
const MONTH = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: IST });
const FULL = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: IST });
const SHORT = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: IST });
const plural = (n: number, one: string) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : `${one}s`}`;
function length(from: string, to: string): string {
  const minutes = Math.round((Date.parse(to) - Date.parse(from)) / 60_000);
  const [days, hours, rest] = [Math.floor(minutes / 1440), Math.floor((minutes % 1440) / 60), minutes % 60];
  return [days > 0 ? plural(days, "day") : null, hours > 0 ? `${hours} h` : null, rest > 0 ? `${rest} min` : null].filter(Boolean).join(" ");
}
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

export function ContestHub() {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  const query = useContestList();
  const online = useOnline();
  const [when, setWhen] = useState<ContestWhen | null>(null);
  const [kind, setKind] = useState<KindFilter>("all");
  const [shown, setShown] = useState(PAGE);
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.isPending) return <Loading />;
  if (query.isError) return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={2} />;
  const { title, lede, contests, runs } = query.data;
  const ofKind = contests.filter((c) => kind === "all" || c.kind === kind);
  const n = (id: ContestWhen) => ofKind.filter((c) => c.when === id).length;
  // Where there is something to do now; else what is to come, else what can be practised.
  const tab = when ?? (n("live") > 0 ? "live" : n("upcoming") > 0 ? "upcoming" : n("past") > 0 ? "past" : "upcoming");
  const rows = ofKind.filter((c) => c.when === tab);
  const both = new Set(contests.map((c) => c.kind)).size > 1;
  return (
    <div className="lf-page">
      <header className="lf-head">
        <h1 className="ln-page-h1">{title}</h1>
        {lede === "" ? null : <p className="lf-lede">{lede}</p>}
      </header>
      {online ? null : <OfflineBanner title="You are offline.">The list shows what was last loaded.</OfflineBanner>}
      {runs.map((run) => (
        <UnderWay key={run.id} run={run} />
      ))}
      {features.contestRating && signedIn ? <RatingCard /> : null}
      <div className="lf-filters">
        <Seg
          label="When"
          value={tab}
          onChange={(next: ContestWhen) => {
            setWhen(next);
            setShown(PAGE);
          }}
          items={WHEN.map((w) => ({ id: w.id, label: `${w.label} (${n(w.id)})` }))}
        />
        {both ? (
          <Seg
            label="Kind of contest"
            value={kind}
            onChange={(next: KindFilter) => {
              setKind(next);
              setShown(PAGE);
            }}
            items={KINDS}
          />
        ) : null}
      </div>
      {rows.length === 0 ? (
        <Empty
          title={tab === "live" ? "No contest is live right now" : tab === "past" ? "No past contests yet" : "No contest is coming up yet"}
          body={tab === "past" ? "Once a contest ends, its results and its practice are here." : "When one is scheduled it shows here, with its date and its rules."}
        />
      ) : (
        <ul className="lf-list" aria-label={`${WHEN.find((w) => w.id === tab)!.label} contests`}>
          {rows.slice(0, shown).map((c) => (
            <Row key={`${c.kind}-${c.slug}`} contest={c} rated={features.contestRating} />
          ))}
        </ul>
      )}
      {rows.length > shown ? (
        <button type="button" className="ln-btn lf-more" onClick={() => setShown(shown + PAGE)}>
          Show {Math.min(PAGE, rows.length - shown)} more
        </button>
      ) : null}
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

/** The learner's run under way above the older list, which has none of its own. Nothing while there is none, or it cannot be read. */
export function RunsUnderWay() {
  const query = useContestRuns(true);
  return (query.data?.runs ?? []).map((run) => <UnderWay key={run.id} run={run} />);
}

function UnderWay({ run }: { readonly run: RunUnderWay }) {
  const { after } = useAddress();
  return (
    <section className="ln-card lf-run" aria-label="Your contest under way">
      <p>
        <b data-content>{run.title}</b>: your clock runs until {FULL.format(Date.parse(run.endsAt))} IST.
      </p>
      <a className="ln-btn ln-btn-pri ln-btn-sm" href={after(run)}>
        Go on
      </a>
    </section>
  );
}

function Row({ contest: c, rated }: { readonly contest: ListedContest; readonly rated: boolean }) {
  const { page, after } = useAddress();
  const at = Date.parse(c.startsAt);
  const over = c.when === "past";
  const main: ReactNode =
    c.mine === "disqualified" ? null : c.when === "live" ? (
      c.kind === "practice" ? (
        <a className="ln-btn ln-btn-pri ln-btn-sm" href={page(c)}>
          Take part
        </a>
      ) : (
        <a className="ln-btn ln-btn-pri ln-btn-sm" href={c.mine === "registered" ? `${page(c)}/live` : page(c)}>
          {c.mine === "registered" ? "Enter" : "Open"}
        </a>
      )
    ) : c.when === "upcoming" ? (
      <a className="ln-btn ln-btn-sm" href={page(c)}>
        {c.kind === "practice" ? "Details" : c.mine === "registered" ? "Rules" : "Register"}
      </a>
    ) : c.after.practice ? (
      <a className="ln-btn ln-btn-sm" href={after(c)}>
        Practise
      </a>
    ) : null;
  return (
    <li className="ln-card lf-row">
      <span className="lf-date" aria-hidden="true">
        <b>{DAY.format(at)}</b>
        <span>{MONTH.format(at)}</span>
      </span>
      <div className="lf-row-main">
        <h2 className="lf-row-title">
          <a href={page(c)} data-content>
            {c.title}
          </a>
        </h2>
        <p className="lf-meta">
          <span>{FULL.format(at)} IST</span>
          <span>{length(c.startsAt, c.endsAt)}</span>
          <span>{plural(c.problems, "problem")}</span>
          {c.people === null ? null : <span>{c.kind === "proctored" ? `${c.people.toLocaleString("en-IN")} registered` : `${c.people.toLocaleString("en-IN")} took part`}</span>}
        </p>
        <p className="lf-tags">
          <span className={c.kind === "proctored" ? "lf-tag lf-pen" : "lf-tag"}>{c.kind === "proctored" ? "Proctored" : "Practice"}</span>
          {c.preset === null ? null : <span className="lf-tag">{LEVEL[c.preset] ?? "Proctored"}</span>}
          {c.rated ? null : <span className="lf-tag">Unrated</span>}
          {c.invited ? <span className="lf-tag">Invited learners only</span> : null}
          {c.mine === "disqualified" ? <span className="lf-tag lf-red">Disqualified</span> : c.mine === null ? null : <span className="lf-tag lf-tick">{over ? (c.mine === "took" ? "You took part" : "You registered") : c.mine === "took" ? "Taking part" : "Registered"}</span>}
          {over && !c.resultsOut ? <span className="lf-tag">Results in review</span> : null}
        </p>
      </div>
      {rated && c.result !== null ? (
        <p className="lf-place">
          <b>
            {c.result.rank.toLocaleString("en-IN")}
            <span className="ln-faint"> of {c.result.field.toLocaleString("en-IN")}</span>
          </b>
          <span className={c.result.change < 0 ? "lf-down" : "lf-up"}>{signed(c.result.change)} rating</span>
        </p>
      ) : null}
      <div className="lf-acts">
        {main}
        {over ? (
          <a className="ln-btn ln-btn-ghost ln-btn-sm" href={c.kind === "practice" ? page(c) : c.entered ? `${page(c)}/result` : `${page(c)}/board`}>
            {c.kind === "proctored" && c.entered ? "Result" : "Scoreboard"}
          </a>
        ) : null}
      </div>
    </li>
  );
}

// --- the rating ---------------------------------------------------------------------------------------------------------------

export function RatingCard() {
  const query = useContestRating(true);
  if (query.isPending) return <Loading shape="cards" />;
  if (query.isError) return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={2} />;
  return <Rating view={query.data} />;
}

function Rating({ view }: { readonly view: ContestRatingView }) {
  const [open, setOpen] = useState(false);
  const last = view.history.at(-1);
  if (view.rating === null || last === undefined)
    return (
      <section className="ln-card lf-rating lf-unrated" aria-labelledby="lf-rating-h">
        <h2 id="lf-rating-h">Your contest rating</h2>
        <p>You have none yet. Take part in a rated contest and submit at least once: your rating starts from there.</p>
      </section>
    );
  const from = view.bands.filter((b) => b.from <= view.rating!).at(-1)!;
  return (
    <section className="ln-card lf-rating" aria-labelledby="lf-rating-h">
      <div className="lf-rating-now">
        <h2 id="lf-rating-h">Your contest rating</h2>
        <p className="lf-rating-n">
          <b>{view.rating}</b>
          <span className="lf-tag lf-pen">{view.title}</span>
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
      <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm lf-history-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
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
    <div className="lf-table" tabIndex={0} role="region" aria-label="Every rated contest">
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
