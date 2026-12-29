import { Suspense } from "react";
import { lazy } from "../lazy-chunk.ts";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Circle, CircleCheck, Medal, Scale, Trophy } from "lucide-react";
import { Empty } from "@parikshaa/brand/kit";
import { useSwitches, type Switches } from "./after-api.ts";
import type { ContestResult as Result, IntegrityKind } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { Badge, codeOf, count, Failed, Frame, Loading } from "./parts.tsx";
import { whenOf } from "./time.ts";

/**
 * L11, a learner's result (docs/learn/CONTEST.md §2.1 step 7, §3.1; mock `ContestResultBody`): the rank and score,
 * "Provisional" until the results are published, each problem (points, when solved, wrong tries, its practice page
 * once published), and the integrity card: a confirmed and countersigned finding with the way to appeal, and of
 * anything still in review only how many (never what).
 */

/** The MCQ part, in its own chunk (it carries the Markdown renderer); only a contest with MCQs loads it. */
const ContestMcqResult = lazy(() => import("./ContestMcqResult.tsx").then((m) => ({ default: m.ContestMcqResult })));

/** The questions on their own code (P3), in their own chunk; only a contest that asks them loads it. */
const CodeRound = lazy(() => import("./CodeRound.tsx").then((m) => ({ default: m.CodeRound })));

/** What each kind of finding is about, as a learner reads it. */
export const KIND_LABEL: Readonly<Record<IntegrityKind, string>> = {
  tab_switches: "Leaving the contest's tab",
  fullscreen_exits: "Leaving full screen",
  paste_outside: "Pasting from outside",
  devtools: "Developer tools",
  no_face: "No face on the camera",
  many_faces: "More than one face on the camera",
  face_turned: "Face turned away",
  face_check: "The face check could not run",
  camera: "The camera",
  screen_share: "The screen share",
  second_screen: "A second screen",
  voice: "Voices heard",
  sessions: "More than one device",
  third_eye: "The phone camera",
  offline: "Time offline",
  typing: "Code arriving too fast",
  late_entry: "Late entry",
  identity: "Identity",
  proxy: "Someone else taking it",
  similarity: "Code like another's",
  manual: "An invigilator's observation",
};

/** A problem's practice page, once it is published there. */
const problemHref = (site: string, editorial: string): string | null =>
  /^[a-z0-9][a-z0-9-]{0,120}$/.test(editorial) ? `/practice/${site}/problems/${editorial}` : editorial.startsWith(`/practice/${site}/`) ? editorial : null;

const minuteText = (minute: number): string => `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;

export function ContestResult({ slug }: { readonly slug: string }) {
  const { site, client, token } = useContest();
  const query = useQuery({ queryKey: contestKey(site, "result", slug, token), queryFn: () => client.result(slug), enabled: token !== null });
  return (
    <Frame>
      {token === null ? (
        <SignedOut slug={slug} />
      ) : query.isPending ? (
        <Loading label="Loading your result…" shape="doc" />
      ) : query.isError ? (
        codeOf(query.error) === "not_registered" || codeOf(query.error) === "not_entered" ? (
          <Empty icon={<Trophy />} title="You did not take this contest" body="A result shows here for those who took part." action={<BoardLink slug={slug} />} />
        ) : codeOf(query.error) === "not_ended" ? (
          <Empty icon={<Trophy />} title="The contest has not ended yet" body="Your result shows here once it ends." action={<BoardLink slug={slug} />} />
        ) : (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="your result" />
        )
      ) : (
        <ResultBody result={query.data} />
      )}
    </Frame>
  );
}

function SignedOut({ slug }: { readonly slug: string }) {
  const { href, follow } = useContest();
  return (
    <Empty
      title="Sign in to see your result"
      body="Results are each learner's own."
      action={
        <a className="ct-btn ct-btn-pri" href={href(`contest/${slug}`)} onClick={follow(`contest/${slug}`)}>
          Sign in on the contest's page
        </a>
      }
    />
  );
}

function BoardLink({ slug }: { readonly slug: string }) {
  const { href, follow } = useContest();
  return (
    <a className="ct-btn" href={href(`contest/${slug}/board`)} onClick={follow(`contest/${slug}/board`)}>
      Scoreboard
    </a>
  );
}

/** How this contest moved the learner's own rating (TP6), once it is rated; nothing until then, or while the rating is off. */
function RatingChange({ slug, on }: { readonly slug: string; readonly on: Switches }) {
  const { site, practice, token } = useContest();
  const query = useQuery({
    queryKey: contestKey(site, "rating", token),
    queryFn: () => practice.request<{ readonly history: readonly { readonly kind: string; readonly slug: string; readonly before: number; readonly after: number }[] }>("/contest-rating"),
    enabled: on.contestRating,
    staleTime: 60_000,
  });
  const change = query.data?.history.find((h) => h.kind === "proctored" && h.slug === slug);
  if (change === undefined) return null;
  const by = change.after - change.before;
  return (
    <div>
      <span className="ct-small ct-muted">Rating</span>
      <b className="ct-display">{change.after}</b>
      <span className={`ct-small ${by < 0 ? "ct-t-red" : "ct-t-tick"}`}>{by < 0 ? `−${-by}` : `+${by}`}</span>
    </div>
  );
}

function ResultBody({ result }: { readonly result: Result }) {
  const { site, href, follow } = useContest();
  const icpc = result.penalty !== null;
  const switches = useSwitches();
  return (
    <div className="ct-page">
      <section className="ct-result-hero" aria-labelledby="ct-result-h">
        <div className="ct-hero-main">
          <span className="ct-eyebrow">
            {result.title} · {result.provisional ? "provisional" : "final"}
            {result.rated ? "" : " · unrated"}
          </span>
          <h1 className="ct-sr" id="ct-result-h">
            Your result
          </h1>
          <div className="ct-result-figures">
            <div>
              <span className="ct-small ct-muted">Rank</span>
              <b className="ct-display">{result.rank === null ? "—" : `#${count(result.rank)}`}</b>
              <span className="ct-small ct-muted">of {count(result.of)}</span>
            </div>
            <div>
              <span className="ct-small ct-muted">{icpc ? "Solved" : "Points"}</span>
              <b className="ct-display">{icpc ? `${result.solved} / ${result.problems.length}` : count(result.score ?? 0)}</b>
              {icpc ? <span className="ct-small ct-muted">penalty {result.penalty} min</span> : null}
            </div>
            {result.rated && !result.provisional ? <RatingChange slug={result.slug} on={switches} /> : null}
          </div>
          {result.provisional ? <p className="ct-muted">Provisional: the organisers review the contest before results are final, so the rank may still change.</p> : null}
          <div className="ct-actions-row">
            <BoardLink slug={result.slug} />
            {switches.contestVirtual && !result.provisional ? (
              <a className="ct-btn" href={href(`contest/${result.slug}/practice`)} onClick={follow(`contest/${result.slug}/practice`)}>
                Practise this contest
              </a>
            ) : null}
          </div>
        </div>
        {result.provisional ? (
          <span className="ct-stamp" aria-hidden="true">
            Provisional
          </span>
        ) : null}
      </section>

      {result.codeQuestions === true ? (
        <Suspense fallback={null}>
          <CodeRound slug={result.slug} />
        </Suspense>
      ) : null}

      <section className="ct-card ct-card-flush" aria-labelledby="ct-problems-h">
        <h2 className="ct-card-title ct-pad" id="ct-problems-h">
          <Medal aria-hidden="true" />
          Problem by problem
        </h2>
        <div className="ct-table-wrap" tabIndex={0} role="region" aria-labelledby="ct-problems-h">
          <table className="ct-table">
            <thead>
              <tr>
                <th scope="col">Problem</th>
                <th scope="col" className="ct-r">
                  Points
                </th>
                <th scope="col" className="ct-r">
                  Solved at
                </th>
                <th scope="col" className="ct-r">
                  Wrong
                </th>
                <th scope="col">Practise</th>
              </tr>
            </thead>
            <tbody>
              {result.problems.map((p) => {
                const page = p.editorial === null ? null : problemHref(site, p.editorial);
                return (
                  <tr key={p.letter}>
                    <th scope="row">
                      <span className="ct-inline">
                        {p.solved ? <CircleCheck className="ct-t-tick" role="img" aria-label="Solved" /> : <Circle className="ct-muted" role="img" aria-label="Not solved" />}
                        <span data-content>
                          {p.letter} · {p.title}
                        </span>
                      </span>
                    </th>
                    <td className="ct-r ct-num">{p.score ?? (p.solved ? p.points : 0)}</td>
                    <td className="ct-r ct-num">{p.minute === null ? "—" : minuteText(p.minute)}</td>
                    <td className={`ct-r ct-num${p.wrong > 0 ? " ct-t-red" : ""}`}>{p.wrong}</td>
                    <td>
                      {page === null ? (
                        <span className="ct-muted">After review</span>
                      ) : (
                        <a href={page}>
                          <BookOpen aria-hidden="true" className="ct-ic-inline" />
                          Practise {p.letter}
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {result.mcq == null ? null : (
        <Suspense fallback={<Loading label="Loading the MCQs…" shape="doc" />}>
          <ContestMcqResult mcq={result.mcq} />
        </Suspense>
      )}

      <section className="ct-card" aria-labelledby="ct-integrity-h">
        <h2 className="ct-card-title" id="ct-integrity-h">
          <Scale aria-hidden="true" />
          Integrity
        </h2>
        {result.integrity.length === 0 && result.inReview === 0 ? <p className="ct-muted">Nothing was found that needs a decision.</p> : null}
        {result.inReview > 0 ? (
          <p className="ct-callout" role="status">
            {result.inReview === 1 ? "1 thing is" : `${result.inReview} things are`} in review. A person looks at it; you are told by email only if
            a finding is confirmed.
          </p>
        ) : null}
        {result.integrity.length === 0 ? null : (
          <ul className="ct-cases">
            {result.integrity.map((c) => (
              <li key={c.id}>
                <span className="ct-grow">
                  <b>{KIND_LABEL[c.kind]}</b>
                  <span className="ct-small ct-muted">
                    {c.state === "confirmed" ? "Confirmed by reviewers" : c.state === "appealed" ? "Appealed: waiting for a decision" : c.state === "upheld" ? "Upheld after appeal" : c.state === "overturned" ? "Overturned on appeal" : "In review"}
                    {c.appealDeadline !== null && c.state === "confirmed" ? ` · appeal by ${whenOf(c.appealDeadline)}` : ""}
                  </span>
                </span>
                {c.state === "confirmed" ? <Badge tone="red">Confirmed</Badge> : c.state === "overturned" ? <Badge tone="tick">Overturned</Badge> : null}
                <a className="ct-btn ct-btn-sm" href={href(`contest/${result.slug}/integrity/${c.id}`)} onClick={follow(`contest/${result.slug}/integrity/${c.id}`)}>
                  {c.state === "confirmed" ? "See it and appeal" : "See it"}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
