import { useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { OfflineBanner, Seg } from "@parikshaa/brand/kit";
import type { ContestKind, RatingPoint } from "@parikshaa/core/browser";
import { useServerNow } from "../contest/time.ts";
import { useContestAfter, useContestList, useContestRating, useContestRuns, useProctoredList, type ContestRatingView, type ListedContest, type RunUnderWay } from "./api-contests.ts";
import { useRatingBoard } from "./api-social.ts";
import { Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight } from "./icons.tsx";
import { Change, RatingLine } from "./own-parts.tsx";
import { art, PageHead } from "./page-head.tsx";
import { Choose, Level } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";

/**
 * The contests' list, as the approved mock's Contests page (docs/learn/mock-v7, pages.js `Contests`): the round on now or
 * the next one with the time until it, the rounds to come and past a row each with the one thing to do next, the last
 * round's problems to warm up on, and beside them the learner's rating and the first five of the leaderboard.
 * `ContestHub` (TP6, `contestOneList`) has proctored and practice contests together; `ProctoredHub`, until a site turns
 * that on, the proctored ones. Whose names are in the five is the leaderboard's own rule (LearnLeaderboard.tsx).
 */
type Tab = "upcoming" | "past" | "invited";
const TABS: readonly { readonly id: Tab; readonly label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "invited", label: "Invited" },
];
type KindFilter = "all" | ContestKind;
const LEVEL: Readonly<Record<string, string>> = { standard: "full screen", strict: "camera and screen", maximum: "camera, screen and phone", classroom: "in the room" };
const NONE: Readonly<Record<Tab, string>> = {
  upcoming: "No contest is coming up yet. When one is scheduled it shows here, with its date and its rules.",
  past: "No past contests yet. Once a contest ends, its results and its practice are here.",
  invited: "No contest is by invitation right now.",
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
  const settings = useSettings();
  const online = useOnline();
  const rated = features.contestRating && signedIn;
  const live = contests.filter((c) => c.when === "live");
  const next = live.length > 0 ? undefined : contests.find((c) => c.when === "upcoming");
  const board = rated && features.leaderboard && screenOn(settings, "leaderboard");
  // The last round anyone may practise: its problems warm the next one up.
  const last = features.contestVirtual ? contests.find((c) => c.when === "past" && c.after.practice && c.after.released) : undefined;
  return (
    <div className="vk-stack lf-page">
      {/* The round at the top says what the page is about; without one, the page's own name does. */}
      {live.length > 0 || next !== undefined ? <h1 className="ln-sr">{title}</h1> : <PageHead title={title} sub={lede === "" ? undefined : lede} tone="pink" />}
      {online || query.data === undefined ? null : <OfflineBanner title="You are offline.">The list shows what was last loaded.</OfflineBanner>}
      {runs.map((run) => (
        <UnderWay key={run.id} run={run} />
      ))}
      {live.length === 0 ? null : (
        <ul className="lf-live-list" aria-label="Live contests">
          {live.map((c) => (
            <li key={`${c.kind}-${c.slug}`}>
              <Top contest={c} />
            </li>
          ))}
        </ul>
      )}
      {next === undefined ? null : <Top contest={next} />}
      {waitingForNetwork(query) ? (
        <Offline waiting />
      ) : query.isPending ? (
        <Loading />
      ) : query.isError ? (
        <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={2} />
      ) : (
        <div className={rated ? "vk-two" : undefined}>
          <div className="vk-stack">
            <Rounds contests={contests} rated={rated} sub={live.length > 0 || next !== undefined ? lede : ""} />
            {last === undefined ? null : <WarmUp contest={last} />}
            {children}
          </div>
          {rated ? (
            <aside className="vk-stack" aria-label="Your rating and the leaderboard">
              <RatingCard />
              {board ? <TopFive /> : null}
            </aside>
          ) : null}
        </div>
      )}
    </div>
  );
}

const two = (n: number) => String(n).padStart(2, "0");
/** "01:10:59", with the days before it when there are any. */
const left = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(s / 86_400);
  return `${days > 0 ? `${plural(days, "day")} ` : ""}${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
};
/** The time until a round, a box a unit. */
const until = (ms: number): readonly (readonly [n: string, unit: string])[] => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [[two(Math.floor(s / 86_400)), "days"], [two(Math.floor(s / 3600) % 24), "hours"], [two(Math.floor(s / 60) % 60), "min"], [two(s % 60), "sec"]];
};

/** The round on now, or the next one: what it is, the way in, and its clock. */
function Top({ contest: c }: { readonly contest: ListedContest }) {
  const { page } = useAddress();
  const now = useServerNow();
  const live = c.when === "live";
  const starts = Date.parse(c.startsAt);
  const ends = Date.parse(c.endsAt);
  const over = live && ends <= now;
  const into = live && c.kind === "proctored" && c.mine === "registered" ? `${page(c)}/live` : page(c);
  const facts = `${plural(c.problems, "problem")}, ${c.rated ? "rated" : "unrated"}. ${kindOf(c)}.`;
  const people = c.people === null || c.people === 0 || (c.kind === "practice" && !live) ? null : `${c.people.toLocaleString("en-IN")} ${c.kind === "practice" && live ? "took part" : "registered"}`;
  return (
    <section className="vk-tint lf-top ln-tone ln-t-pink" aria-label={live ? "Live now" : "Next round"}>
      <img src={art(live ? "podium" : "icpc")} alt="" width="112" height="112" />
      <div className="lf-top-main">
        <span className="vk-tag ln-tone ln-t-pink">
          {live ? <i className="lf-dot" aria-hidden="true" /> : null}
          {live ? "Live now" : "Next round"}
        </span>
        <h2>
          <a href={page(c)} data-content>
            {c.title}
          </a>
        </h2>
        <p>
          {live ? (over ? "This round has ended" : `Until ${TIME.format(ends)} IST`) : `${WEEKDAY.format(starts)}, ${DAY.format(starts)} ${MONTH.format(starts)}, ${TIME.format(starts)} IST. ${length(c.startsAt, c.endsAt)}`}
          {". "}
          {facts}
          {c.invited ? " Invited learners only." : null}
        </p>
        <div className="lf-top-acts">
          {c.mine === "disqualified" ? null : live ? (
            <a className="ln-btn ln-btn-pri" href={into}>
              {c.kind === "practice" || c.mine === "registered" ? "Join the round" : "See the round"}
              <ArrowRight aria-hidden="true" />
            </a>
          ) : (
            <a className={`ln-btn${c.kind === "proctored" && c.mine === null ? " ln-btn-pri" : ""}`} href={page(c)}>
              {c.kind === "proctored" && c.mine === null ? "Register" : "Details"}
            </a>
          )}
          {live && c.kind === "proctored" ? (
            <a className="ln-btn" href={`${page(c)}/board`}>
              See the standings
            </a>
          ) : null}
          {c.mine === null ? null : <Standing contest={c} rated={false} />}
          {people === null ? null : <span>{people}</span>}
        </div>
      </div>
      {live ? (
        <p className="lf-clock" role="timer" aria-label="Time left">
          {left(ends - now)}
        </p>
      ) : (
        <div className="lf-boxes" role="timer" aria-label="Time until it starts">
          {until(starts - now).map(([n, unit]) => (
            <span key={unit}>
              <b>{n}</b> <small>{unit}</small>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

const kinds: readonly (readonly [KindFilter, string])[] = [
  ["all", "Every kind"],
  ["proctored", "Proctored"],
  ["practice", "Practice"],
];

/** `sub`: the site's own line on its contests, when no page head says it. */
function Rounds({ contests, rated, sub }: { readonly contests: readonly ListedContest[]; readonly rated: boolean; readonly sub: string }) {
  const [picked, setPicked] = useState<Tab | null>(null);
  const [kind, setKind] = useState<KindFilter>("all");
  const [shown, setShown] = useState(PAGE);
  const ofKind = contests.filter((c) => kind === "all" || c.kind === kind);
  const inTab = (id: Tab) => ofKind.filter((c) => (id === "invited" ? c.invited : c.when === id));
  // What is to come; with nothing to come, what can be looked back on.
  const tab = picked ?? (contests.some((c) => c.when === "upcoming") || !contests.some((c) => c.when === "past") ? "upcoming" : "past");
  const rows = inTab(tab);
  const both = new Set(contests.map((c) => c.kind)).size > 1;
  const pick = (id: Tab) => {
    setPicked(id);
    setShown(PAGE);
  };
  return (
    <Box
      id="lf-rounds-h"
      title="Rounds"
      sub={sub === "" ? undefined : sub}
      flush
      side={
        <>
          {both ? (
            <Choose<KindFilter>
              label="Kind of contest"
              value={kind}
              none="all"
              onChange={(to) => {
                setKind(to);
                setShown(PAGE);
              }}
              options={kinds}
            />
          ) : null}
          <Seg label="When" value={tab} onChange={pick} items={TABS.filter((w) => w.id !== "invited" || contests.some((c) => c.invited))} />
        </>
      }
    >
      {rows.length === 0 ? (
        <p className="lf-none">{NONE[tab]}</p>
      ) : (
        <ul className="lf-list" aria-label={`${TABS.find((w) => w.id === tab)!.label} contests`}>
          {rows.slice(0, shown).map((c) => (
            <Row key={`${c.kind}-${c.slug}`} contest={c} rated={rated} />
          ))}
        </ul>
      )}
      {rows.length > shown ? (
        <button type="button" className="ln-btn lf-more" onClick={() => setShown(shown + PAGE)}>
          Show {Math.min(PAGE, rows.length - shown)} more
        </button>
      ) : null}
    </Box>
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
    <section className="vk-box lf-run" aria-label="Your contest under way">
      <p>
        <b data-content>{run.title}</b>: your clock runs until {FULL.format(Date.parse(run.endsAt))} IST.
      </p>
      <a className="ln-btn ln-btn-pri" href={after(run)}>
        Go on
      </a>
    </section>
  );
}

/** How the learner stands in a contest, in a word or two; with nothing to say of them, nothing (a past one: that they were not in it). */
function Standing({ contest: c, rated }: { readonly contest: ListedContest; readonly rated: boolean }) {
  const { signedIn } = useLearnData();
  if (c.mine === "disqualified") return <span className="lf-down">Disqualified</span>;
  if (rated && c.result !== null)
    return (
      <span className="lf-place">
        <span>
          Rank {c.result.rank.toLocaleString("en-IN")} of {c.result.field.toLocaleString("en-IN")}
        </span>
        <span>
          <Change by={c.result.change} /> rating
        </span>
      </span>
    );
  if (c.mine !== null)
    return (
      <span className="lf-in">
        <Check aria-hidden="true" />
        {c.when === "past" ? (c.mine === "took" ? "You took part" : "You registered") : c.mine === "took" ? "Taking part" : "Registered"}
      </span>
    );
  return c.when === "past" && signedIn ? <span>Not taken</span> : null;
}

function Row({ contest: c, rated }: { readonly contest: ListedContest; readonly rated: boolean }) {
  const { page, after } = useAddress();
  const at = Date.parse(c.startsAt);
  const past = c.when === "past";
  // The leaf has the day and the month: a round far from today says its year too.
  const far = Math.abs(at - Date.now()) > 180 * DAY_MS;
  const main: ReactNode =
    c.mine === "disqualified" ? null : !past ? (
      <a className="ln-btn ln-btn-sm" href={page(c)}>
        {c.when === "live" ? "Open" : c.kind === "practice" ? "Details" : c.mine === "registered" ? "Rules" : "Register"}
      </a>
    ) : c.after.practice ? (
      <a className="ln-btn ln-btn-sm" href={after(c)}>
        Practise
      </a>
    ) : null;
  return (
    <li className="vk-row lf-row">
      <time className={`lf-date ln-tone ln-t-${c.kind === "practice" ? "gold" : c.invited ? "violet" : "pink"}`} dateTime={c.startsAt}>
        <span>{MONTH.format(at)}</span> <b>{DAY.format(at)}</b>
      </time>
      <div className="lf-row-main">
        <h3>
          <a href={page(c)} data-content>
            {c.title}
          </a>
        </h3>
        <p>
          {far ? SHORT.format(at) : WEEKDAY.format(at)}, {TIME.format(at)} IST. {length(c.startsAt, c.endsAt)}, {plural(c.problems, "problem")}
          {c.people === null || (c.kind === "practice" && c.when === "upcoming") ? null : <span>, {`${c.people.toLocaleString("en-IN")} ${c.kind === "proctored" ? "registered" : "took part"}`}</span>}. {kindOf(c)}.{c.rated ? null : " Unrated."}
          {c.invited ? " Invited learners only." : null}
          {past && !c.resultsOut ? " Results in review." : null}
        </p>
      </div>
      <div className="lf-stand">
        <Standing contest={c} rated={rated} />
      </div>
      <div className="lf-acts">
        {main}
        {past && c.kind === "proctored" && c.entered ? (
          <a className="ln-btn ln-btn-sm" href={`${page(c)}/result`}>
            Result
          </a>
        ) : null}
        {past ? (
          <a className="ln-btn ln-btn-sm" href={c.kind === "practice" ? page(c) : `${page(c)}/board`}>
            Leaderboard
          </a>
        ) : null}
      </div>
    </li>
  );
}

/** The last round's problems, each on its practice page; its own page has their editorials. */
function WarmUp({ contest: c }: { readonly contest: ListedContest }) {
  const { href } = useLearn();
  const { after } = useAddress();
  const { levelNames } = useSettings();
  const noLevel = useDifficultyHidden();
  const problems = useContestAfter(c.kind, c.slug).data?.problems.filter((p) => p.slug !== null) ?? [];
  if (problems.length === 0) return null;
  return (
    <Box
      id="lf-warm-h"
      title="Warm up first"
      sub="The last round's problems, with their editorials"
      flush
      side={
        <a className="ln-btn ln-btn-sm" href={after(c)}>
          Editorials
        </a>
      }
    >
      <ul className="lf-list">
        {problems.map((p) => (
          <li key={p.letter}>
            <a className="vk-row" href={href(`problems/${p.slug!}`)}>
              <b className="lf-letter">{p.letter}</b>
              <span className="lf-name" data-content>
                {p.title}
              </span>
              {p.difficulty === null || noLevel ? null : <Level of={p.difficulty} name={levelNames[p.difficulty]} />}
            </a>
          </li>
        ))}
      </ul>
    </Box>
  );
}

// --- beside the rounds ----------------------------------------------------------------------------------------------------------

function RatingCard() {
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
      <Box id="lf-rating-h" title="Your rating">
        <p className="lf-quiet">You have none yet. Take part in a rated contest and submit at least once: your rating starts from there.</p>
      </Box>
    );
  return (
    <Box id="lf-rating-h" title="Your rating" flush>
      <div className="vk-bb">
        <p className="lf-rating-n">
          <b>{view.rating}</b> <Change by={last.after - last.before} /> <span className="ln-sr">in {last.title}</span>
        </p>
        <p className="lf-quiet">
          {view.title}
          {view.next === null ? "." : `. ${view.next.toGo} more to ${view.next.name}.`}
        </p>
        <RatingLine history={view.history} />
      </div>
      <dl className="ow-nums">
        <div>
          <dt>{view.contests === 1 ? "round" : "rounds"}</dt>
          <dd>{view.contests}</dd>
        </div>
        <div>
          <dt>best rank</dt>
          <dd>{Math.min(...view.history.map((h) => h.rank)).toLocaleString("en-IN")}</dd>
        </div>
        <div>
          <dt>best rating</dt>
          <dd>{view.best}</dd>
        </div>
      </dl>
      <button type="button" className="ln-btn lf-more" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide every round" : "See every round"}
      </button>
      {open ? <History history={view.history} /> : null}
    </Box>
  );
}

function History({ history }: { readonly history: readonly RatingPoint[] }) {
  return (
    <ul className="lf-list lf-history" aria-label="Every rated round">
      {[...history].reverse().map((h) => (
        <li key={`${h.kind}-${h.slug}`} className="vk-row">
          <span className="lf-name">
            <b data-content>{h.title}</b>{" "}
            <small>
              {SHORT.format(Date.parse(h.at))}. Rank {h.rank} of {h.field}
            </small>
          </span>
          <span className="lf-after">
            <b>{h.after}</b> <Change by={h.after - h.before} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The first five by contest rating, of those who let others see theirs. Nothing until the board names anyone. */
function TopFive() {
  const rows = useRatingBoard({ page: 1, q: "", title: "" }).data?.rows.slice(0, 5) ?? [];
  if (rows.length === 0) return null;
  return (
    <Box
      id="lf-top-h"
      title="Global top 5"
      flush
      side={
        <ScreenLink to="leaderboard" className="ln-btn ln-btn-sm">
          Full board
        </ScreenLink>
      }
    >
      <ol className="lf-list">
        {rows.map((r) => (
          <li key={r.name} className="vk-row lf-five">
            <span className="lf-letter">{r.rank}</span>
            <span className="lf-name" data-content>
              {r.name}
            </span>
            <b className="lf-after">{r.rating}</b>
          </li>
        ))}
      </ol>
    </Box>
  );
}
