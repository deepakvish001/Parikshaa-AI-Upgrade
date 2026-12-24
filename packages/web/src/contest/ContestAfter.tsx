import { Suspense, useCallback, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Circle, CircleCheck, Clock, Trophy, Users } from "lucide-react";
import { Empty, Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { ContestKind } from "@parikshaa/core/browser";
import { withMarkerAlt } from "@parikshaa/core/markers";
import { lazy } from "../lazy-chunk.ts";
import { finishRun, openRunOf, readEditorial, startRun, useAfter, type AfterEditorial, type AfterProblem, type ContestAfterView, type Run } from "./after-api.ts";
import { useDifficultyHidden } from "../learn/hidden-tags.ts";
import { langOf, useReadingOn, useTextLang } from "../learn/text-lang.ts";
import { contestKey, useContest } from "./context.tsx";
import { Badge, codeOf, count, Failed, Frame, Loading, plural } from "./parts.tsx";
import { clockOf, lengthOf, rangeOf, useServerNow, whenOf } from "./time.ts";
import "./contest-after.css";

/**
 * A contest once it is over (TP6; TUF-PARITY-PLAN §4 TP6): its problems with where each is practised, its editorials
 * once our team released them, and a run: the whole contest again against its own clock, on the problems' practice
 * pages, scored as the contest was and set beside its board. A run changes no rating, and nobody else sees it.
 */

const practicePath = (kind: ContestKind, slug: string): string => (kind === "proctored" ? `contest/${slug}/practice` : `contest/practice/${slug}`);
const minuteText = (minute: number): string => `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;

/** To Learn's contests screen: a move inside its shell, a load from the contest app's own page (which has no such address). */
function AllContests({ className }: { readonly className: string }) {
  const { href, follow, embedded } = useContest();
  return (
    <a className={className} href={href("contests")} {...(embedded ? { onClick: follow("contests") } : {})}>
      All contests
    </a>
  );
}

export function ContestAfter({ kind, slug }: { readonly kind: ContestKind; readonly slug: string }) {
  const query = useAfter(kind, slug);
  const code = query.isError ? codeOf(query.error) : null;
  const all = <AllContests className="ct-btn" />;
  return (
    <Frame>
      {query.isPending ? (
        <Loading label="Loading the contest…" shape="doc" />
      ) : query.isError ? (
        code === "off" ? (
          <Empty icon={<Trophy />} title="Practising past contests is not open yet" body="Past problems are in practice once our team releases them." action={all} />
        ) : code === "not_over" ? (
          <Empty icon={<Trophy />} title="This contest is not over yet" body="Its problems and editorials can open once it ends." action={all} />
        ) : code === "not_found" || code === "invited_only" || code === "email_not_verified" ? (
          <Empty icon={<Trophy />} title="No past contest at this address" body="The link may have a typo, or the contest was for invited learners." action={all} />
        ) : (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="the contest" />
        )
      ) : (
        <Body view={query.data} />
      )}
    </Frame>
  );
}

function Body({ view }: { readonly view: ContestAfterView }) {
  const { href, follow } = useContest();
  const [reading, setReading] = useState<string | null>(null);
  const running = view.runs.mine.find((r) => r.finishedAt === null);
  const proctored = view.kind === "proctored";
  const open = view.problems.filter((p) => p.slug !== null).length;
  const solved = view.problems.filter((p) => p.status === "solved").length;
  return (
    <div className="ct-page">
      <header className="ct-head">
        <AllContests className="ct-small" />
        <h1 className="ct-title" data-content>
          {view.title}
        </h1>
        <p className="ct-row-meta">
          <span>
            <Clock aria-hidden="true" />
            {rangeOf(view.startsAt, view.endsAt)}
          </span>
          <span>
            {lengthOf(Date.parse(view.startsAt), Date.parse(view.endsAt))} · {plural(view.problems.length, "problem")}
          </span>
          {view.people === null ? null : (
            <span>
              <Users aria-hidden="true" />
              {count(view.people)} took part
            </span>
          )}
        </p>
        <p className="ct-row-badges">
          <Badge tone={proctored ? "pen" : "plain"}>{proctored ? "Proctored" : "Practice"}</Badge>
          {view.took ? (
            <Badge tone="tick" icon={<CircleCheck aria-hidden="true" />}>
              You took part
            </Badge>
          ) : null}
        </p>
        {proctored ? (
          <nav className="ct-actions-row" aria-label="This contest">
            {view.took ? (
              <a className="ct-btn ct-btn-sm" href={href(`contest/${view.slug}/result`)} onClick={follow(`contest/${view.slug}/result`)}>
                Your result
              </a>
            ) : null}
            <a className="ct-btn ct-btn-sm" href={href(`contest/${view.slug}/board`)} onClick={follow(`contest/${view.slug}/board`)}>
              Scoreboard
            </a>
          </nav>
        ) : null}
      </header>

      {running === undefined ? <StartRun view={view} /> : <Running view={view} run={running} />}

      <section className="ct-card ct-card-flush" aria-labelledby="ct-after-problems">
        <div className="ct-actions ct-pad">
          <h2 className="ct-card-title" id="ct-after-problems">
            Problems
          </h2>
          {open === 0 ? null : (
            <span className="ct-small ct-muted">
              {solved} of {open} solved
            </span>
          )}
        </div>
        {open === 0 ? <p className="ct-pad ct-muted">Not in practice yet. Each problem and its editorial opens here once our team releases them.</p> : null}
        <ul className="ct-after-list">
          {view.problems.map((p) => (
            <Problem key={p.letter} problem={p} running={running !== undefined} reading={reading === p.letter} onRead={() => setReading(reading === p.letter ? null : p.letter)} />
          ))}
        </ul>
      </section>
      {reading === null || running !== undefined ? null : <Editorial key={reading} kind={view.kind} slug={view.slug} letter={reading} />}

      <Past runs={view.runs.mine.filter((r) => r.finishedAt !== null)} />
    </div>
  );
}

function Problem({ problem: p, running, reading, onRead }: { readonly problem: AfterProblem; readonly running: boolean; readonly reading: boolean; readonly onRead: () => void }) {
  const { href } = useContest();
  const noLevel = useDifficultyHidden();
  return (
    <li>
      {p.status === "solved" ? <CircleCheck className="ct-t-tick" role="img" aria-label="Solved" /> : <Circle className="ct-muted" role="img" aria-label={p.status === "attempted" ? "Tried, not solved" : "Not solved"} />}
      <span className="ct-grow">
        <b data-content>
          {p.letter} · {p.title ?? "Problem"}
        </b>
        <span className="ct-small ct-muted">
          {[p.difficulty === null || noLevel ? null : p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1), plural(p.points, "point"), p.inContest ? "solved in the contest" : null].filter(Boolean).join(" · ")}
        </span>
      </span>
      {p.slug === null ? (
        <span className="ct-small ct-muted">Not open yet</span>
      ) : (
        // In a run a problem opens beside this page, so the clock stays in sight.
        <a className="ct-btn ct-btn-sm" href={href(`problems/${p.slug}`)} {...(running ? { target: "_blank", rel: "noopener" } : {})}>
          {p.status === "solved" ? "Open" : "Solve"} {p.letter}
          {running ? <span className="ct-sr"> (new tab)</span> : null}
        </a>
      )}
      {p.editorial && !running ? (
        <button type="button" className="ct-btn ct-btn-ghost ct-btn-sm" aria-expanded={reading} aria-label={`Editorial of ${p.letter}`} onClick={onRead}>
          <BookOpen aria-hidden="true" />
          Editorial
        </button>
      ) : null}
    </li>
  );
}

const LANGS = [
  { id: "en", label: "English" },
  { id: "hi-Latn", label: "Hinglish" },
] as const;

/** The editorial in words alone, each drawing as its alt text: where Learn's reader did not load. */
function Words({ doc }: { readonly doc: AfterEditorial; readonly kind: ContestKind; readonly slug: string; readonly refetch: () => void }) {
  return <Markdown source={withMarkerAlt(doc.editorial, { visuals: doc.visuals ?? [], media: doc.media ?? [] }, doc.textLanguage)} />;
}
const Drawn = lazy(() => import("./ContestEditorial.tsx").then((m) => ({ default: m.ContestEditorial })), Words);

function Editorial({ kind, slug, letter }: { readonly kind: ContestKind; readonly slug: string; readonly letter: string }) {
  const { site, practice, token } = useContest();
  // The reading language of the whole site: what was chosen in Learn is read here, and back.
  const { textLang, chosen, setTextLang } = useTextLang();
  const offered = useReadingOn();
  const lang = chosen ? textLang : null;
  const query = useQuery({ queryKey: contestKey(site, "editorial", kind, slug, letter, lang, token), queryFn: () => readEditorial(practice, kind, slug, letter, lang), staleTime: 5 * 60_000, placeholderData: keepPreviousData });
  const { refetch } = query;
  const again = useCallback(() => void refetch(), [refetch]);
  return (
    <section className="ct-card" aria-labelledby="ct-editorial-h">
      <div className="ct-actions">
        <h2 className="ct-card-title" id="ct-editorial-h">
          <BookOpen aria-hidden="true" />
          Editorial of {letter}
        </h2>
        {offered && query.data !== undefined && query.data.textLanguages.length > 1 ? <Seg label="Editorial's language" value={lang ?? query.data.textLanguage} onChange={setTextLang} items={LANGS} /> : null}
      </div>
      {query.isPending ? (
        <Loading label="Loading the editorial…" shape="doc" />
      ) : query.isError ? (
        <Failed error={query.error} onRetry={again} what="the editorial" />
      ) : (
        <div className="ct-editorial" data-content lang={langOf(query.data.textLanguage)}>
          <Suspense fallback={<Loading label="Loading the editorial…" shape="doc" />}>
            <Drawn doc={query.data} kind={kind} slug={slug} refetch={again} />
          </Suspense>
        </div>
      )}
    </section>
  );
}

// --- runs -----------------------------------------------------------------------------------------------------------------

const CLOSED: Readonly<Record<"results" | "staff" | "problems", string>> = {
  results: "This opens once the contest's results are out.",
  staff: "Taking this contest again is closed.",
  problems: "This opens once every problem of the contest is in practice.",
};

function StartRun({ view }: { readonly view: ContestAfterView }) {
  const { site, practice, signedIn, token, href } = useContest();
  const queryClient = useQueryClient();
  const start = useMutation({
    mutationFn: () => startRun(practice, view.kind, view.slug),
    onSuccess: (next) => queryClient.setQueryData(contestKey(site, "after", view.kind, view.slug, token), next),
  });
  const here = practicePath(view.kind, view.slug);
  const failed = start.isError ? codeOf(start.error) : null;
  const other = start.isError ? openRunOf(start.error) : null;
  return (
    <section className="ct-card" aria-labelledby="ct-run-h">
      <h2 className="ct-card-title" id="ct-run-h">
        <Clock aria-hidden="true" />
        Take it against the clock
      </h2>
      {view.runs.closed !== null ? (
        <p className="ct-muted">{CLOSED[view.runs.closed]}</p>
      ) : (
        <>
          <p>
            You get {lengthOf(0, view.minutes * 60_000)}, as the contest did. What you submit in that time is scored the same way, and you see the place it would have had.
          </p>
          <p className="ct-small ct-muted">It is practice: no camera, no rating and no coins for a place. Editorials here close until your time ends.</p>
          <div className="ct-actions-row">
            {signedIn ? (
              <button type="button" className="ct-btn ct-btn-pri" disabled={start.isPending} onClick={() => start.mutate()}>
                {start.isPending ? "Starting…" : "Start the clock"}
              </button>
            ) : (
              <a className="ct-btn ct-btn-pri" href={`${href("signin")}?next=${encodeURIComponent(here)}`}>
                Sign in to start
              </a>
            )}
          </div>
          {start.isError ? (
            <p role="alert" className="ct-callout">
              {failed !== "run_open" ? (
                "The clock did not start. Check the connection and try again."
              ) : other === null ? (
                "You have another contest under way. End it first, then start this one."
              ) : (
                <>
                  Your clock is running in{" "}
                  <a href={href(practicePath(other.kind, other.slug))} data-content>
                    {other.title}
                  </a>{" "}
                  until {whenOf(other.endsAt)}. End it there first, then start this one.
                </>
              )}
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}

function Running({ view, run }: { readonly view: ContestAfterView; readonly run: Run }) {
  const { site, practice, token } = useContest();
  const queryClient = useQueryClient();
  const now = useServerNow();
  const [asking, setAsking] = useState(false);
  const left = Math.max(0, Math.ceil((Date.parse(run.endsAt) - now) / 1000));
  const again = () => queryClient.invalidateQueries({ queryKey: contestKey(site, "after", view.kind, view.slug, token) });
  const finish = useMutation({ mutationFn: () => finishRun(practice, run.id), onSuccess: again });
  return (
    <section className="ct-card ct-run" aria-labelledby="ct-run-h">
      <div className="ct-actions">
        <h2 className="ct-card-title" id="ct-run-h">
          <Clock aria-hidden="true" />
          Your clock is running
        </h2>
        <b className="ct-run-clock" role="timer" aria-label="Time left">
          {clockOf(left)}
        </b>
      </div>
      <p>
        {run.solved} of {run.of} solved so far. Each problem opens in a new tab; submit there, and this page keeps count.
      </p>
      <Cells run={run} />
      <div className="ct-actions-row">
        {left === 0 ? (
          <button type="button" className="ct-btn ct-btn-pri" onClick={() => void again()}>
            See how it went
          </button>
        ) : asking ? (
          <>
            <span>End it now? What you submit after this does not count.</span>
            <button type="button" className="ct-btn ct-btn-danger ct-btn-sm" disabled={finish.isPending} onClick={() => finish.mutate()}>
              {finish.isPending ? "Ending…" : "End it"}
            </button>
            <button type="button" className="ct-btn ct-btn-sm" onClick={() => setAsking(false)}>
              Keep going
            </button>
          </>
        ) : (
          <button type="button" className="ct-btn ct-btn-sm" onClick={() => setAsking(true)}>
            End early
          </button>
        )}
      </div>
      {finish.isError ? (
        <p role="alert" className="ct-callout">
          It did not end. Check the connection and try again.
        </p>
      ) : null}
    </section>
  );
}

function Cells({ run }: { readonly run: Run }) {
  return (
    <ul className="ct-run-cells" aria-label="Problem by problem">
      {run.problems.map((p) => (
        <li key={p.letter} className={p.minute !== null ? "ct-tone-tick" : p.wrong > 0 ? "ct-tone-red" : undefined}>
          <b>{p.letter}</b>
          <span>{p.minute !== null ? minuteText(p.minute) : p.wrong > 0 ? `${p.wrong} wrong` : "Not tried"}</span>
          {p.minute === null ? null : <span className="ct-sr">solved{p.wrong > 0 ? ` after ${p.wrong} wrong` : ""}</span>}
        </li>
      ))}
    </ul>
  );
}

function Past({ runs }: { readonly runs: readonly Run[] }) {
  if (runs.length === 0) return null;
  return (
    <section className="ct-card" aria-labelledby="ct-runs-h">
      <h2 className="ct-card-title" id="ct-runs-h">
        <Trophy aria-hidden="true" />
        Your runs
      </h2>
      <ul className="ct-runs">
        {runs.map((run) => (
          <li key={run.id}>
            <span className="ct-grow">
              <b>{run.place === null ? `${run.solved} of ${run.of} solved` : `Place ${count(run.place.rank)} of ${count(run.place.of)}`}</b>
              <span className="ct-small ct-muted">
                {whenOf(run.startedAt)}
                {run.place === null ? "" : ` · ${run.solved} of ${run.of} solved · ${run.scoring === "ioi" ? plural(run.points, "point") : `penalty ${run.penalty} min`}`}
              </span>
            </span>
            <Cells run={run} />
          </li>
        ))}
      </ul>
      <p className="ct-small ct-muted">The place is where the run would have stood on the contest's own scoreboard.</p>
    </section>
  );
}
