import { lazy, Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Play } from "lucide-react";
import type { CandidateReport, CodePlayback, ProctoringView } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import { NotYours, Nums } from "./decide-kit.tsx";
import { Box, Btn, count, dayTime, None, Note, plural, Read, Tag, useAct, useHire, wordsOf, type TagTone } from "./hire-kit.tsx";
import { ROUND_STATUS } from "./hire-words.ts";
import { markingUrl, marksItself, toMark } from "./mark-tests.tsx";
import { Photo } from "./test-photo.tsx";
import { useTestSource, type TestSource } from "./test-source.ts";
import { time } from "./when.ts";

/**
 * The applicant's test (the mock's `te` tab): the marks, each answer and its code, how the code was written, and what the
 * camera and the browser saw. What was seen is there to be looked at: it changes no mark, and is no finding.
 */

const PlaybackDrawer = lazy(() => import("../components/Playback.tsx").then((m) => ({ default: m.PlaybackDrawer })));

const EVENTS: Readonly<Record<string, string>> = {
  tab_hidden: "Left the test's tab",
  tab_visible: "Came back to the test",
  fullscreen_exit: "Left full screen",
  fullscreen_enter: "Back in full screen",
  copy: "Copied",
  paste: "Pasted",
  camera_off: "The camera stopped",
  camera_on: "The camera came back",
  screen_share_off: "Stopped sharing the screen",
  screen_share_on: "Shared the screen again",
  second_screen: "A second screen was connected",
  voice: "Talking or noise was heard",
  no_face: "Nobody was in view",
  many_faces: "More than one face was in view",
  virtual_camera: "The camera is one made by software",
  devtools: "The browser's developer tools were opened",
  device_changed: "Went on with the test on another device",
  third_eye_lost: "The phone camera dropped",
  typing_burst: "Code appeared faster than anyone types",
};
const eventName = (kind: string): string => EVENTS[kind] ?? kind.charAt(0).toUpperCase() + kind.slice(1).replace(/_/g, " ");
const VERDICT = { consistent: ["Fits their work", "ok"], shallow: ["Thin", "warn"], inconsistent: ["Does not fit their work", "warn"], inconclusive: ["Hard to say", "plain"] } as const satisfies Record<string, readonly [string, TagTone]>;
const mins = (ms: number): string => (ms < 60_000 ? "Under a minute" : plural(Math.round(ms / 60_000), "minute"));
const marks = (n: number): number => Math.round(n * 10) / 10;
/** Of the photos taken while they answered, so many until all are asked for. */
const SOME = 8;

export default function TestTab({ a, job }: PanelProps) {
  const tests = job.rounds.filter((r) => r.kind === "assessment");
  // With more than one test, the latest they began.
  const result = tests.map((r) => a.results.find((x) => x.roundId === r.id)).filter((r) => r !== undefined).reverse().find((r) => r.attemptId !== null);
  const attemptId = result?.attemptId ?? null;
  const from = useTestSource(a.id, attemptId);
  const report = useQuery({ queryKey: ["hire", "test", attemptId], queryFn: () => from!.report(), enabled: from !== null });
  const watch = useQuery({ queryKey: ["hire", "proctoring", attemptId], queryFn: () => from!.watched(), enabled: from !== null });
  if (tests.length === 0) return <NotYours>This job has no test.</NotYours>;
  if (attemptId === null) {
    const sent = a.results.find((r) => tests.some((t) => t.id === r.roundId))?.status;
    return <NotYours>{a.name.split(" ")[0]} has not taken the test yet.{sent === undefined || sent === "pending" ? "" : ` ${ROUND_STATUS[sent]}.`}</NotYours>;
  }
  if (from === null) return <NotYours>Your account may not read answers. Ask an owner.</NotYours>;
  return (
    <div className="hr-stack hr-stack-l">
      <Read query={report} what="Loading the test">
        {(r) => <Answers r={r} attemptId={attemptId} from={from} itself={result !== undefined && marksItself(result)} unread={toMark(result)} noAi={a.aiOptOut} />}
      </Read>
      {watch.data === null ? null : watch.data !== undefined ? <Watched v={watch.data} from={from} name={a.name} /> : watch.error == null ? null : <Note tone="bad">What the camera and the browser saw could not be read. {wordsOf(watch.error)}</Note>}
    </div>
  );
}

function Answers({ r, attemptId, from, itself, unread, noAi }: { r: CandidateReport; attemptId: string; from: TestSource; /** Every answer has a key or tests, or nobody has looked yet: it is marked with nobody asking. */ itself: boolean; /** Written answers a person has still to mark. */ unread: number; noAi: boolean }) {
  const { client } = useHire();
  const coded = r.questions.some((q) => q.kind === "code" && q.answer !== null);
  const playback = useQuery({ queryKey: ["hire", "playback", attemptId], queryFn: () => from.playback(), enabled: coded });
  const [playing, setPlaying] = useState<{ readonly playback: CodePlayback; readonly title: string } | null>(null);
  const { can } = useHire();
  const mark = useAct(() => client.request<{ total: number }>(`/attempts/${encodeURIComponent(attemptId)}/grade`, { method: "POST" }), { said: "Marked", quiet: true });
  const going = r.result.state === "in_progress";
  const asked = (id: string) => r.aiUse?.find((u) => u.questionId === id)?.prompts ?? 0;
  return (
    <>
      {r.result.state === "void" ? (
        <Note tone="bad">
          <b>This result was set aside.</b> {r.voidReason}
        </Note>
      ) : null}
      {r.result.state !== "submitted" ? null : itself ? (
        <Note>
          <b>Handed in, and being marked.</b> It is marked by itself about 15 minutes after it is handed in. If the AI has to read an answer, you are asked here first.
        </Note>
      ) : (
        <Note
          tone="warn"
          {...(can("attempt:grade")
            ? {
                action: (
                  <Btn small kind="main" busy={mark.isPending} onClick={() => mark.mutate(undefined)}>
                    Mark it now
                  </Btn>
                ),
              }
            : {})}
        >
          <b>Handed in, and not marked yet.</b> {can("attempt:grade") ? noAi ? "They asked for no AI. Marking it marks the answers that have a key or tests; what they wrote then waits for you to mark by hand." : "It could not be marked by itself. Marking it has the AI read each answer that has no key and no tests, which uses your company's AI limit. Until then it has no score in the list or the comparison." : "Ask someone who marks tests."}
        </Note>
      )}
      {unread === 0 ? null : (
        <Note
          tone="warn"
          {...(can("attempt:grade")
            ? {
                action: (
                  <a className="hr-btn hr-btn-s hr-btn-main" href={markingUrl(r.exam.id)} target="_blank" rel="noreferrer">
                    Mark by hand
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ),
              }
            : {})}
        >
          <b>{plural(unread, "answer")} to mark by hand.</b> They asked for no AI, so a person reads what they wrote. The test has no score until then.{can("attempt:grade") ? "" : " Ask someone who marks tests."}
        </Note>
      )}
      {mark.error === null ? null : <Note tone="bad">{wordsOf(mark.error)}</Note>}
      <Nums
        of={[
          [r.result.percent === null || unread > 0 ? "Not yet" : `${Math.round(r.result.percent)}%`, r.result.total === null || unread > 0 ? "marks" : `${marks(r.result.total)} of ${r.result.maxTotal} marks`],
          [r.result.durationMs === null ? "Not yet" : mins(r.result.durationMs), "taken"],
          unread === 0 && r.standing?.rank != null && [`${count(r.standing.rank)} of ${count(r.standing.graded)}`, "place among those marked"],
          [going ? "In progress" : r.result.submittedAt === null ? "Not yet" : dayTime(new Date(r.result.submittedAt).toISOString()), "handed in"],
        ]}
      />
      <Box
        title="Answers"
        sub={r.exam.title}
        right={
          !can("attempt:review") ? undefined : (
            <a className="hr-btn hr-btn-s" href={`/console/?report=${encodeURIComponent(attemptId)}`} target="_blank" rel="noreferrer">
              <ExternalLink aria-hidden="true" />
              Full report
            </a>
          )
        }
      >
        {r.questions.length === 0 ? <None>Nothing answered yet.</None> : null}
        {r.questions.map((q, i) => {
          const tape = playback.data?.find((p) => p.questionId === q.id && p.ops.length > 0);
          const first = q.stem.split("\n").find((l) => l.trim() !== "") ?? `Question ${i + 1}`;
          return (
            <details key={q.id} className="hd-code">
              <summary>
                <span className="hr-grow">
                  {i + 1}. {first.length > 140 ? `${first.slice(0, 140)}…` : first}
                </span>
                <span className="hr-mut hr-sm num">{q.answer === null ? "Not answered" : q.score === null ? "Not marked yet" : `${marks(q.score)} of ${q.maxScore}`}</span>
              </summary>
              {q.stem === first ? null : <p className="hr-pad hr-sub hd-said">{q.stem}</p>}
              {q.answer === null ? null : q.kind === "code" ? (
                <pre tabIndex={0} role="group" aria-label={`Answer to question ${i + 1}, ${q.language ?? "code"}`}>
                  {q.answer}
                </pre>
              ) : (
                <p className="hr-pad hd-said">{q.answer}</p>
              )}
              {q.answer === null ? null : (
                <div className="hr-pad hr-row hr-wrap hr-mut hr-sm">
                  {q.tests === null ? null : <span>{`${q.tests.passed} of ${plural(q.tests.total, "test")} passed.`}</span>}
                  {asked(q.id) === 0 ? null : <span>{`Asked the AI assistant ${plural(asked(q.id), "time")}.`}</span>}
                  {tape === undefined ? null : (
                    <>
                      <span>{tape.pastes.length === 0 ? "Nothing pasted." : `Pasted ${plural(tape.pastes.length, "time")}.`}</span>
                      <Btn small icon={Play} aria-label={`See how answer ${i + 1} was written`} onClick={() => setPlaying({ playback: tape, title: first })}>
                        See how it was written
                      </Btn>
                    </>
                  )}
                </div>
              )}
            </details>
          );
        })}
      </Box>
      {r.vivas.length === 0 ? null : (
        <Box title="Asked about their own work" sub="The AI's word on each answer is only a reason to look. It changes no mark">
          <ul className="hr-lines">
            {r.vivas.map((v, i) => (
              <li key={i}>
                <div className="hr-grow">
                  <b>{v.prompt}</b>
                  <p>{v.reply === null || v.reply === "" ? "Not answered." : `"${v.reply}"`}</p>
                </div>
                {v.verdict === null ? null : <Tag tone={VERDICT[v.verdict][1]}>{VERDICT[v.verdict][0]}</Tag>}
              </li>
            ))}
          </ul>
        </Box>
      )}
      {r.aiUse === undefined || r.aiUse.length === 0 ? null : <Assistant attemptId={attemptId} from={from} r={r} />}
      {playing === null ? null : (
        <Suspense fallback={null}>
          <PlaybackDrawer playback={playing.playback} title={playing.title} onClose={() => setPlaying(null)} />
        </Suspense>
      )}
    </>
  );
}

/** All they asked the assistant and what it answered, on the questions that allow it. */
function Assistant({ attemptId, from, r }: { attemptId: string; from: TestSource; r: CandidateReport }) {
  const review = useQuery({ queryKey: ["hire", "test-review", attemptId], queryFn: () => from.assists() });
  const nameOf = (id: string) => `Question ${r.questions.findIndex((q) => q.id === id) + 1}`;
  return (
    <Read query={review} what="Loading what they asked the assistant">
      {(assists) =>
        assists.length === 0 ? null : (
          <Box title="How the assistant was used" sub={`${plural(assists.length, "question")} asked, and each answer`}>
            <ul className="hr-talk hr-tall-talk" tabIndex={0} aria-label="What was asked and answered">
              {assists.map((s, i) => (
                <li key={i} className="hr-both">
                  {assists[i - 1]?.questionId === s.questionId ? null : <span className="hr-mut">{nameOf(s.questionId)}</span>}
                  <p className="hr-asked">{s.prompt}</p>
                  <p>{s.reply}</p>
                </li>
              ))}
            </ul>
          </Box>
        )
      }
    </Read>
  );
}

const ID_STATE = { verified: ["A person matched them", "ok"], rejected: ["A person turned them down", "bad"] } as const;

function Watched({ v, from, name }: { v: ProctoringView; from: TestSource; name: string }) {
  const [all, setAll] = useState(false);
  if (v.policy === null) {
    return (
      <Box title="Watching">
        <None>This test was not watched: no camera, and nothing noted from the browser.</None>
      </Box>
    );
  }
  const shots = all ? v.snapshots : v.snapshots.slice(0, SOME);
  const review = v.identity.review;
  const tally = [...new Set(v.events.map((e) => e.kind))].map((kind) => [kind, v.events.filter((e) => e.kind === kind).length] as const).sort((x, y) => y[1] - x[1]);
  return (
    <>
      {v.policy.identity || v.policy.snapshotEverySeconds !== null ? (
        <Box title="Photos from the test" right={review === null ? undefined : <Tag tone={ID_STATE[review.outcome][1]}>{ID_STATE[review.outcome][0]}</Tag>} {...(review === null ? {} : { sub: `${review.decidedBy}${review.reason === "" ? "" : `: "${review.reason}"`}` })}>
          <div className="hr-pad hr-stack">
            <ul className="hd-photos">
              {v.policy.identity ? (
                <>
                  <Photo open={from.photo} id={v.identity.id?.id ?? null} name="Photo ID" when="At the test" of={name} />
                  <Photo open={from.photo} id={v.identity.selfie?.id ?? null} name="Their photo" when="Before it began" of={name} />
                </>
              ) : null}
              {shots.map((s) => (
                <Photo key={s.id} open={from.photo} id={s.id} name="While answering" when={time(s.takenAt)} of={name} />
              ))}
            </ul>
            {v.snapshots.length <= SOME ? null : (
              <div>
                <Btn small onClick={() => setAll(!all)}>
                  {all ? "Show fewer" : `Show all ${v.snapshots.length}`}
                </Btn>
              </div>
            )}
          </div>
        </Box>
      ) : null}
      {v.policy.browserEvents || v.events.length > 0 ? (
        <Box title="What the browser noted" sub="There to be looked at. None of it changes a mark, or is a finding">
          {v.events.length === 0 ? (
            <None>Nothing out of the ordinary.</None>
          ) : (
            <>
              <ul className="hr-lines">
                {tally.map(([kind, n]) => (
                  <li key={kind}>
                    <span className="hr-grow">{eventName(kind)}</span>
                    <b className="num">{count(n)}</b>
                  </li>
                ))}
              </ul>
              <details className="hd-code hd-when">
                <summary>When each happened</summary>
                <ol className="hr-pad">
                  {v.events.map((e, i) => (
                    <li key={i}>
                      <span className="num hr-mut">{time(e.at)}</span> {eventName(e.kind)}
                    </li>
                  ))}
                </ol>
              </details>
            </>
          )}
        </Box>
      ) : null}
    </>
  );
}
