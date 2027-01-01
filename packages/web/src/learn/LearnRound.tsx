import { Suspense, useEffect, useMemo, type ReactNode } from "react";
import { FocusBar } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { Contest } from "../practice/client.ts";
import { rangeOf, useServerNow } from "../contest/time.ts";
import { Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEVEL_WORD } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, SignedOut, useLearnData, useLearnQuery, waitingForNetwork } from "./data.tsx";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { PageHead } from "./page-head.tsx";
import { clockOf } from "./run-clock.tsx";
import { CHUNKS, fromChunk } from "./screen-chunks.tsx";
import { TestWorkScope, type TestWork } from "./test-work.ts";
import "./learn-contests.css";

/**
 * A practice contest (`contests/<contest>`): when it is, its problems once it has started, and its scoreboard; and a
 * problem of it while it runs (`contests/<contest>/<problem>`), in Learn's own workspace, its submissions counted in the
 * contest. They were the older site's pages until 1 Jan 2027, the last that were (owner: "isko hatao sab jagah se").
 * A proctored contest is the contest app's (LearnContests.tsx).
 */

const Workspace = fromChunk(CHUNKS.workspace, (m) => m.Workspace);
const NOTHING = (): void => undefined;
export const roundPath = (contest: string, problem?: string): string => `contests/${contest}${problem === undefined ? "" : `/${problem}`}`;
/** The board of a contest that runs is read again this often. */
const AGAIN_MS = 30_000;
const DAY_S = 86_400;
const span = (ms: number): string => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return s < DAY_S ? clockOf(s) : `${Math.floor(s / DAY_S)} d ${clockOf(s % DAY_S)}`;
};

/** The contest, read again while it runs and the moment it starts or ends. */
function useRound(slug: string) {
  const query = useLearnQuery(["round", slug], (client) => client.contest(slug), { session: false });
  const { refetch } = query;
  const c = query.data;
  const now = useServerNow();
  const edge = c === undefined || c.state === "ended" ? null : Date.parse(c.state === "upcoming" ? c.startsAt : c.endsAt);
  const past = edge !== null && now >= edge;
  const running = c?.state === "running";
  useEffect(() => {
    if (past) void refetch();
  }, [past, refetch]);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => void refetch(), AGAIN_MS);
    return () => clearInterval(timer);
  }, [running, refetch]);
  return { query, now };
}

function Before({ query }: { readonly query: ReturnType<typeof useRound>["query"] }) {
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.isPending) return <Loading shape="cards" />;
  if (isNotFound(query.error)) {
    return (
      <div className="vk-stack">
        <PageHead title="This contest is not here" sub="It may have been taken down, or its address may be wrong." tone="pink" />
        <p>
          <ScreenLink to="contests" className="ln-btn ln-btn-pri">
            See all contests
          </ScreenLink>
        </p>
      </div>
    );
  }
  return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />;
}

export function Round({ slug }: { readonly slug: string }) {
  const { query, now } = useRound(slug);
  const { signedIn } = useLearnData();
  const { setTitle } = useLearn();
  const c = query.data;
  useEffect(() => {
    setTitle?.(c?.title ?? null);
    return () => setTitle?.(null);
  }, [c?.title, setTitle]);
  if (c === undefined) return <Before query={query} />;
  return (
    <div className="vk-stack lf-page">
      <PageHead title={c.title} content sub={rangeOf(c.startsAt, c.endsAt)} tone="pink">
        {c.state === "ended" ? (
          <span className="vk-tag">Ended</span>
        ) : (
          <p className="lf-clock" role="timer" aria-label={c.state === "upcoming" ? "Time until it starts" : "Time left"}>
            {`${c.state === "upcoming" ? "Starts in" : "Ends in"} ${span(Date.parse(c.state === "upcoming" ? c.startsAt : c.endsAt) - now)}`}
          </p>
        )}
      </PageHead>
      {c.description.trim() === "" ? null : (
        <Box>
          <div className="ln-md" data-content>
            <Markdown source={c.description} />
          </div>
        </Box>
      )}
      <Problems contest={c} />
      {c.state === "running" && !signedIn ? <SignedOut title="Sign in to take part" headingLevel={2} /> : null}
      {c.state === "upcoming" ? null : <Scoreboard contest={c} />}
    </div>
  );
}

function Problems({ contest: c }: { readonly contest: Contest }) {
  const { t } = useLearn();
  const noLevel = useDifficultyHidden();
  return (
    <Box id="lf-round-problems" title="Problems" flush>
      {c.state === "upcoming" ? (
        <p className="lf-none">The problems open when the contest starts.</p>
      ) : (
        <ol className="lf-list" aria-labelledby="lf-round-problems">
          {c.problems.map((p) => (
            <li key={p.slug} className="vk-row">
              <span className="lf-letter" aria-hidden="true">
                {p.label}
              </span>
              <span className="lf-name">
                {/* Once it is over a problem is solved at its own address, as any other. */}
                <ScreenLink to={c.state === "running" ? roundPath(c.slug, p.slug) : `problems/${p.slug}`}>
                  <span className="ln-sr">{`${p.label}: `}</span>
                  <b data-content>{p.title}</b>
                </ScreenLink>
              </span>
              {noLevel ? null : <span className={`pk-lv pk-lv-${p.difficulty}`}>{t(LEVEL_WORD[p.difficulty])}</span>}
              {p.status === "solved" ? <span className="vk-tag">Solved</span> : p.status === "attempted" ? <span className="vk-tag">Tried</span> : null}
            </li>
          ))}
        </ol>
      )}
    </Box>
  );
}

function Scoreboard({ contest: c }: { readonly contest: Contest }) {
  // The first to solve each problem: the least minutes among those who did.
  const firsts = c.problems.map((_, i) => Math.min(...c.scoreboard.flatMap((row) => row.problems[i]?.minutes ?? [])));
  return (
    <Box id="lf-round-board" title="Scoreboard" sub="Most solved first, then the least time. Each wrong try before a right one adds 20 minutes." flush>
      {c.scoreboard.length === 0 ? (
        <p className="lf-none">Nobody has submitted yet.</p>
      ) : (
        // A wide table scrolls by itself, and by the keyboard.
        <div className="lf-board" tabIndex={0} role="region" aria-labelledby="lf-round-board">
          <table>
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Name</th>
                <th scope="col">Solved</th>
                <th scope="col">Time</th>
                {c.problems.map((p) => (
                  <th key={p.slug} scope="col">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.scoreboard.map((row, r) => (
                <tr key={`${row.rank}-${r}`} className={row.you ? "lf-you" : undefined}>
                  <td>{row.rank}</td>
                  <th scope="row" data-content>
                    {/* The learner's own row comes from the server as "You". */}
                    {row.name}
                  </th>
                  <td>{row.solved}</td>
                  <td>{row.penalty}</td>
                  {row.problems.map((cell, i) => (
                    <td key={i}>
                      <Cell {...cell} first={cell.minutes !== null && cell.minutes === firsts[i]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Box>
  );
}

const tries = (n: number) => `${n} wrong ${n === 1 ? "try" : "tries"}`;
/** "+1 24′": solved at 24 minutes after one wrong try; "−2": two wrong tries, not solved. */
function Cell({ minutes, wrong, first }: { readonly minutes: number | null; readonly wrong: number; readonly first: boolean }) {
  if (minutes === null && wrong === 0) return null;
  const [mark, said] = minutes === null ? [`−${wrong}`, `Not solved, ${tries(wrong)}`] : [`+${wrong === 0 ? "" : wrong} ${minutes}′`, `${first ? "First to solve it, at" : "Solved at"} ${minutes} minutes${wrong === 0 ? "" : `, after ${tries(wrong)}`}`];
  return (
    <span className={minutes === null ? "lf-cell-no" : first ? "lf-cell-first" : "lf-cell-ok"}>
      <span aria-hidden="true">{mark}</span>
      <span className="ln-sr">{said}</span>
    </span>
  );
}

/* ---------------- one of its problems ---------------- */

/** A problem of a contest that runs: a focus screen. Once the contest is over, its page. */
export function RoundWorkspace({ contest: slug, problem, more }: { readonly contest: string; readonly problem: string; readonly more: ReactNode }) {
  const { go, href } = useLearn();
  const { signedIn } = useLearnData();
  const { query } = useRound(slug);
  const c = query.data;
  const over = c?.state === "ended";
  useEffect(() => {
    if (over) go(roundPath(slug), true);
  }, [over, go, slug]);
  const endsAt = c?.endsAt;
  const title = c?.title;
  const work = useMemo(
    (): TestWork | null =>
      endsAt === undefined || title === undefined
        ? null
        : {
            id: `round-${slug}`,
            kind: "contest",
            over: false,
            path: roundPath(slug),
            lang: null,
            bar: <Bar slug={slug} title={title} endsAt={endsAt} />,
            calls: (client) => ({
              problem: (p, reading) => client.problem(p, slug, reading),
              submissions: (p) => client.submissions(p, slug),
              run: (p, language, source, input) => client.run(p, language, source, input, slug),
              submit: (p, answer, language) => client.submit(p, answer, language, slug),
              visual: (p, key) => client.problemVisual(p, key, slug),
            }),
          },
    [slug, title, endsAt],
  );
  const inIt = c?.state === "running" && c.problems.some((p) => p.slug === problem);
  if (work !== null && inIt && signedIn) {
    return (
      <TestWorkScope value={work}>
        <Suspense fallback={<Loading shape="workspace" />}>
          <Workspace slug={problem} more={more} back={roundPath(slug)} ai={false} setAi={NOTHING} />
        </Suspense>
      </TestWorkScope>
    );
  }
  const back = roundPath(slug);
  return (
    <div className="lf-focus">
      <FocusBar
        back={{
          href: href(back),
          label: "Back",
          onNavigate: (event) => {
            event.preventDefault();
            go(back);
          },
        }}
        title={title ?? "Contest"}
        titleAs="div"
        more={more}
      />
      <div className="lf-focus-b">
        {c === undefined ? (
          <Before query={query} />
        ) : inIt ? (
          <SignedOut title="Sign in to take part" />
        ) : (
          <>
            <PageHead title={c.state === "upcoming" ? "This contest has not started" : "This problem is not in the contest"} tone="pink" />
            <ScreenLink to={back} className="ln-btn ln-btn-pri">
              Back to the contest
            </ScreenLink>
          </>
        )}
      </div>
    </div>
  );
}

function Bar({ slug, title, endsAt }: { readonly slug: string; readonly title: string; readonly endsAt: string }) {
  const now = useServerNow();
  return (
    <div className="lf-bar" role="region" aria-label="Your contest">
      <b data-content>{title}</b>
      <span role="timer" aria-label="Time left" className="lf-bar-t">
        {span(Date.parse(endsAt) - now)}
      </span>
      <span>left</span>
      <span className="ln-grow" />
      <ScreenLink to={roundPath(slug)} className="ln-btn ln-btn-sm">
        All problems
      </ScreenLink>
    </div>
  );
}
