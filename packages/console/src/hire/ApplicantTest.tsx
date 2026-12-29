import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Pause, Play } from "lucide-react";
import { LARGE_PASTE, replay } from "@parikshaa/core/browser";
import type { AttemptReview, CandidateReport, CodePlayback, VivaReview } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import type { Round, RoundResult } from "./hire-api.ts";
import { Box, Btn, cell, count, day, IconBtn, None, Pick, plural, Read, Seg, Table, Tag, useHire, type Column, type TagTone } from "./hire-kit.tsx";

/**
 * The online test of an applicant: each question with its marks, how the code was written, how the assistant was used
 * and what they said of their own code. Signals to read, never a finding.
 */
const AI_RULE = { off: "No AI help", limited: "AI help only where a question says so", allowed: "Any AI help" } as const;

export default function ApplicantTest({ a, job }: PanelProps) {
  const first = a.name.split(" ")[0]!;
  const tests = job.rounds.filter((r) => r.kind === "assessment");
  const taken = tests.flatMap((round) => {
    const result = a.results.find((r) => r.roundId === round.id);
    return result === undefined || result.attemptId === null ? [] : [{ round, result, attemptId: result.attemptId }];
  });
  const [chosen, setChosen] = useState<string | null>(null);
  const shown = taken.find((t) => t.round.id === chosen) ?? taken.at(-1);
  if (shown === undefined) {
    const sent = a.results.find((r) => r.status === "invited" && tests.some((t) => t.id === r.roundId));
    return (
      <Box>
        <None>
          {tests.length === 0
            ? "This job has no online test."
            : sent === undefined
              ? `${first} has not taken the test yet.`
              : `${first} has not started the test${sent.invitedAt === null ? "" : `. It was sent on ${day(sent.invitedAt)}`}.`}
        </None>
      </Box>
    );
  }
  return (
    <>
      {taken.length < 2 ? null : <Seg label="Which test" value={shown.round.id} options={taken.map((t) => [t.round.id, t.round.title] as const)} onPick={setChosen} />}
      <Sat key={shown.attemptId} {...shown} first={first} />
    </>
  );
}

const clock = (ms: number): string => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const oneLine = (text: string, most = 120): string => {
  const line = text.replace(/[#*`_>]+/g, "").split("\n").map((l) => l.trim()).find((l) => l !== "") ?? "";
  return line.length > most ? `${line.slice(0, most).trimEnd()}…` : line;
};
const marks = (n: number): string => String(Math.round(n * 100) / 100);

function Sat({ round, result, attemptId, first }: { round: Round; result: RoundResult; attemptId: string; first: string }) {
  const { client, can } = useHire();
  const allowed = can("attempt:review");
  const report = useQuery({ queryKey: ["report", attemptId], queryFn: () => client.report(attemptId), enabled: allowed });
  if (!allowed) {
    const sections = Array.isArray(result.detail["sections"]) ? (result.detail["sections"] as { title: string; percent: number | null }[]) : [];
    return (
      <Box title={round.title} sub="Your role sees the marks. Their answers open for a recruiter or a reviewer">
        {sections.length === 0 ? <None>{result.score === null ? "It has no marks yet." : `${marks(result.score)} of 100.`}</None> : (
          <ul className="hr-lines">
            {sections.map((s, i) => (
              <li key={i}>
                <b className="hr-grow">{s.title}</b>
                <b className="num">{s.percent === null ? "-" : `${Math.round(s.percent)}%`}</b>
              </li>
            ))}
          </ul>
        )}
      </Box>
    );
  }
  return (
    <Read query={report} what="Loading the test">
      {(r) => (
        <>
          <Questions round={round} result={result} report={r} attemptId={attemptId} />
          <Evidence report={r} attemptId={attemptId} first={first} />
        </>
      )}
    </Read>
  );
}

const COLUMNS: readonly Column[] = [
  { name: "Question" },
  { name: "Answer saved", end: true, drop: 2 },
  { name: "Marks", end: true },
];
function Questions({ round, result, report, attemptId }: { round: Round; result: RoundResult; report: CandidateReport; attemptId: string }) {
  const rule = AI_RULE[round.config["aiRule"] as keyof typeof AI_RULE] as string | undefined;
  const took = result.detail["durationMs"];
  const standing = report.standing;
  const said = [
    typeof took === "number" ? `${Math.round(took / 60_000)} min` : null,
    standing === undefined || standing.percentile === null || standing.graded < 2 ? null : `ahead of ${Math.round(standing.percentile)}% of the ${count(standing.graded)} marked so far`,
    rule === undefined ? null : rule.replace(/^No AI/, "no AI").replace(/^Any/, "any"),
  ].filter((x) => x !== null);
  return (
    <Box
      title={round.title}
      sub={said.length === 0 ? undefined : `${said.join(", ").replace(/^./, (c) => c.toUpperCase())}`}
      right={
        <a className="hr-btn hr-btn-s" href={`?report=${encodeURIComponent(attemptId)}`}>
          <ExternalLink aria-hidden="true" />
          Full report
        </a>
      }
    >
      {report.voidReason === null ? null : <None>This test was set aside: {report.voidReason}</None>}
      <Table label={`The questions of ${round.title}`} columns={COLUMNS} tall>
        {report.questions.map((q, i) => (
          <tr key={q.id}>
            <td>
              <details className="hr-answer">
                <summary>
                  <b>{oneLine(q.stem) || `Question ${i + 1}`}</b>
                </summary>
                {q.answer === null || q.answer === "" ? <p>Not answered.</p> : q.kind === "code" ? <pre tabIndex={0} role="group" aria-label={`Their answer to question ${i + 1}`}>{q.answer}</pre> : <p>{q.answer}</p>}
              </details>
            </td>
            <td className={`num ${cell(COLUMNS[1]!)}`}>{q.firstSavedMs == null || q.lastSavedMs == null ? "-" : q.saves === 1 || clock(q.firstSavedMs) === clock(q.lastSavedMs) ? `at ${clock(q.firstSavedMs)}` : `${clock(q.firstSavedMs)} to ${clock(q.lastSavedMs)}`}</td>
            <td className={`num ${cell(COLUMNS[2]!)}`}>
              {q.score === null ? "Not marked" : `${marks(q.score)} of ${marks(q.maxScore)}`}
              {q.tests === null ? null : <small>{`${q.tests.passed} of ${plural(q.tests.total, "test")} pass`}</small>}
            </td>
          </tr>
        ))}
      </Table>
    </Box>
  );
}

function Evidence({ report, attemptId, first }: { report: CandidateReport; attemptId: string; first: string }) {
  const { client } = useHire();
  const code = report.questions.filter((q) => q.kind === "code");
  const playback = useQuery({ queryKey: ["playback", attemptId], queryFn: () => client.playback(attemptId), enabled: code.length > 0 });
  const review = useQuery({ queryKey: ["review", attemptId], queryFn: () => client.review(attemptId) });
  const nameOf = (id: string) => oneLine(report.questions.find((q) => q.id === id)?.stem ?? "A question", 70);
  return (
    <div className="hr-half">
      {code.length === 0 ? null : (
        <Read query={playback} what="Loading how the code was written">
          {(all) => <Written all={all.filter((p) => p.ops.length > 0)} nameOf={nameOf} />}
        </Read>
      )}
      <Read query={review} what="Loading what they asked and answered">
        {(r) => (
          <>
            <Assistant assists={r.assists ?? []} nameOf={nameOf} first={first} />
            {r.vivas.length === 0 ? null : <OwnWords vivas={r.vivas} nameOf={nameOf} />}
          </>
        )}
      </Read>
    </div>
  );
}

function Written({ all, nameOf }: { all: readonly CodePlayback[]; nameOf: (id: string) => string }) {
  const [chosen, setChosen] = useState(all[0]?.questionId ?? "");
  const shown = all.find((p) => p.questionId === chosen) ?? all[0];
  if (shown === undefined)
    return (
      <Box title="How the code was written">
        <None>No steps were kept: no code was typed.</None>
      </Box>
    );
  const pause = shown.ops.reduce((most, op, i) => Math.max(most, i === 0 ? 0 : op.t - shown.ops[i - 1]!.t), 0);
  return (
    <Box
      title="How the code was written"
      sub={`${plural(shown.ops.length, "edit")}, longest pause ${pause < 60_000 ? `${Math.round(pause / 1000)} seconds` : plural(Math.round(pause / 60_000), "minute")}, ${shown.pastes.length === 0 ? "nothing pasted" : `${plural(shown.pastes.length, "paste")}${shown.largePastes === 0 ? "" : `, ${shown.largePastes} of ${LARGE_PASTE} characters or more`}`}`}
    >
      {all.length < 2 ? null : (
        <div className="hr-pad hr-line-under">
          <Pick label="Question" value={shown.questionId} options={all.map((p) => [p.questionId, nameOf(p.questionId)] as const)} onPick={setChosen} />
        </div>
      )}
      <Steps key={shown.questionId} of={shown} />
    </Box>
  );
}

/** The code at any moment: dragged, or played from its start in about twenty seconds however long it took. */
function Steps({ of: { ops, pastes } }: { of: CodePlayback }) {
  const [step, setStep] = useState(ops.length);
  const [playing, setPlaying] = useState(false);
  const start = ops[0]!.t;
  useEffect(() => {
    if (!playing) return undefined;
    const by = Math.max(1, Math.ceil(ops.length / 200));
    const id = setInterval(() => setStep((s) => Math.min(ops.length, s + by)), 100);
    return () => clearInterval(id);
  }, [playing, ops.length]);
  if (playing && step >= ops.length) setPlaying(false);
  const at = clock((ops[Math.max(0, step - 1)]?.t ?? start) - start);
  return (
    <>
      <pre className="hr-code" tabIndex={0} role="group" aria-label="The code at this moment">
        {replay(ops, step)}
      </pre>
      <div className="hr-foot hr-play">
        <IconBtn
          label={playing ? "Pause" : "Play"}
          icon={playing ? Pause : Play}
          onClick={() => {
            if (!playing && step >= ops.length) setStep(0);
            setPlaying(!playing);
          }}
        />
        <input type="range" min={0} max={ops.length} value={step} aria-label="Moment in the writing" aria-valuetext={`${at}, edit ${step} of ${ops.length}`} onChange={(e) => (setPlaying(false), setStep(Number(e.target.value)))} />
        <span className="num hr-mut hr-sm">{at}</span>
      </div>
      {pastes.length === 0 ? null : (
        <div className="hr-pad hr-pills hr-line-top" role="group" aria-label="Pastes">
          {pastes.map((p, i) => (
            <Btn key={i} small onClick={() => (setPlaying(false), setStep(ops.findIndex((o) => o.paste === true && o.t === p.t) + 1))}>
              {`Paste at ${clock(p.t - start)}, ${plural(p.chars, "character")}`}
            </Btn>
          ))}
        </div>
      )}
    </>
  );
}

function Assistant({ assists, nameOf, first }: { assists: NonNullable<AttemptReview["assists"]>; nameOf: (id: string) => string; first: string }) {
  if (assists.length === 0)
    return (
      <Box title="How the assistant was used">
        <None>{first} asked it nothing, or this test has no question with an assistant.</None>
      </Box>
    );
  return (
    <Box title="How the assistant was used" sub={`${plural(assists.length, "question")} asked. All of it is here`}>
      <ul className="hr-talk hr-tall-talk" tabIndex={0} aria-label="What was asked and answered">
        {assists.map((s, i) => (
          <li key={i} className="hr-both">
            {assists[i - 1]?.questionId === s.questionId ? null : <span className="hr-mut">{nameOf(s.questionId)}</span>}
            <p className="hr-asked">{s.prompt}</p>
            <p>{s.reply}</p>
            {s.code === null || s.code === "" ? null : <pre className="hr-code">{s.code}</pre>}
          </li>
        ))}
      </ul>
    </Box>
  );
}

const VERDICT: Readonly<Record<NonNullable<VivaReview["verdict"]>, readonly [string, TagTone]>> = {
  consistent: ["Fits their code", "ok"],
  shallow: ["Little said", "warn"],
  inconsistent: ["Does not fit their code", "bad"],
  inconclusive: ["Cannot tell", "plain"],
};
function OwnWords({ vivas, nameOf }: { vivas: readonly VivaReview[]; nameOf: (id: string) => string }) {
  return (
    <Box title="Their own code, in their words" sub="Asked in the test about what they wrote. The marks beside are the AI's reading: it may be wrong">
      <ul className="hr-lines">
        {vivas.map((v) => (
          <li key={v.probeId} className="hr-top">
            <div className="hr-grow">
              <b>{v.prompt}</b>
              <p>{v.reply === null || v.reply === "" ? "Not answered." : `"${v.reply}"`}</p>
              <p className="hr-sm">{v.reasoning === null ? nameOf(v.questionId) : `${nameOf(v.questionId)}. ${v.reasoning}`}</p>
            </div>
            {v.verdict === null ? null : <Tag tone={VERDICT[v.verdict][1]}>{VERDICT[v.verdict][0]}</Tag>}
          </li>
        ))}
      </ul>
    </Box>
  );
}
