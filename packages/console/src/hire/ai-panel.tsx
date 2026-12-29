import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, ShieldAlert } from "lucide-react";
import type { AiInterviewDetail, Recommendation } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import { Choose, MAX_NOTE, NotYours, RECOMMENDED } from "./decide-kit.tsx";
import { Area, Box, Btn, dayTime, Foot, None, Note, plural, Read, Tag, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import { time } from "./when.ts";

/**
 * The applicant's AI interview (the mock's `ai` tab): what the AI made of it, with the candidate's own words behind each
 * mark, the conversation, and the marks a person gives, which then stand in its place (docs/HIRE-V2.md §10 B28).
 */

/** Marked where the AI named nothing, as in the console's own page of it. */
const CRITERIA = ["Problem solving", "Technical knowledge", "Code quality", "Communication"];
const minutes = (i: AiInterviewDetail): string | null => (i.startedAt === null || i.endedAt === null ? null : plural(Math.max(1, Math.round((Date.parse(i.endedAt) - Date.parse(i.startedAt)) / 60_000)), "minute"));

export default function AiTab({ a, job }: PanelProps) {
  const { client, can, interviews } = useHire();
  // Had again, there is more than one: the round names the latest.
  const id = job.rounds.filter((r) => r.kind === "ai_interview").map((r) => a.results.find((x) => x.roundId === r.id)?.aiInterviewId ?? null).filter((x) => x !== null).at(-1) ?? null;
  const before = Math.max(0, a.timeline.filter((e) => e.kind === "ai_interview_done").length - 1);
  const query = useQuery({
    queryKey: ["hire", "ai-interview", id],
    queryFn: () => client.aiInterview(id!),
    enabled: interviews && id !== null,
    refetchInterval: (q) => (q.state.data?.status === "in_progress" ? 10_000 : false),
  });
  if (!interviews) return <NotYours>Your account may not read interviews. Ask an owner.</NotYours>;
  if (id === null) return <NotYours>{job.rounds.some((r) => r.kind === "ai_interview") ? `${a.name.split(" ")[0]} has not been sent the AI interview yet.` : "This job has no AI interview."}</NotYours>;
  return (
    <Read query={query} what="Loading the AI interview">
      {(i) => {
        if (i.status === "invited") return <NotYours>It is sent. {a.name.split(" ")[0]} has not begun yet.</NotYours>;
        return (
          <div className="hr-stack hr-stack-l">
            {i.transcriptIntact ? null : (
              <Note tone="bad">
                <ShieldAlert aria-hidden="true" className="hd-inline" /> <b>The conversation was changed after it was written.</b> Do not decide on it. Write to Parikshaa's support.
              </Note>
            )}
            <div className="hr-half">
              <div className="hr-stack hr-stack-l">
                <Measured i={i} />
                {i.status === "done" && (i.scorecard !== null || can("hire:decide")) ? <Marks key={i.decidedAt ?? "none"} i={i} /> : null}
              </div>
              <Conversation i={i} />
            </div>
            {before === 0 ? null : <p className="hr-mut hr-sm">They had it before: this is the latest. {before === 1 ? "The earlier one is" : `The ${before} earlier ones are`} kept with your AI interviews.</p>}
          </div>
        );
      }}
    </Read>
  );
}

function Measured({ i }: { i: AiInterviewDetail }) {
  const { client, can } = useHire();
  const again = useAct(() => client.reassessAiInterview(i.id), { said: (u) => (u.assessment === null ? null : "Read") });
  const reading = i.assessment;
  return (
    <Box title="What was measured" sub="By the AI, with the candidate's own words behind each mark" right={<Tag tone="ai">AI, may be wrong</Tag>}>
      {i.status === "in_progress" ? (
        <None>It is going on now. The AI reads it once it is over.</None>
      ) : reading === null ? (
        <None
          action={
            can("hire:decide") ? (
              <Btn icon={RefreshCw} busy={again.isPending} onClick={() => again.mutate(undefined)}>
                Read it now
              </Btn>
            ) : null
          }
        >
          {again.data !== undefined && again.data.assessment === null ? "The AI could not read it this time either. A person can." : "The AI has not read it: it was busy, or this month's limit was reached."}
        </None>
      ) : (
        <>
          <ul className="hr-lines">
            {reading.criteria.map((c) => (
              <li key={c.name} className="hd-measure">
                <div className="hr-grow">
                  <b>{c.name}</b>
                  {c.evidence.length === 0 ? <p>Nothing they said shows it.</p> : c.evidence.map((e) => <p key={e}>"{e}"</p>)}
                </div>
                {c.score === 0 ? <span className="hr-mut hr-sm">No mark</span> : <b className="num">{c.score} of 5</b>}
              </li>
            ))}
          </ul>
          {reading.summary === "" ? null : <p className="hr-pad hr-sub hd-said">{reading.summary}</p>}
          {reading.concerns.length === 0 ? null : (
            <div className="hr-pad hr-stack hd-concerns">
              <h3>To look at</h3>
              <ul>
                {reading.concerns.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="hr-mut hr-sm">Only reasons to look. Read the conversation before you make anything of them.</p>
            </div>
          )}
        </>
      )}
    </Box>
  );
}

/** A person's marks. They begin as the AI's where it gave any, to agree with or change. */
function Marks({ i }: { i: AiInterviewDetail }) {
  const { client, can } = useHire();
  const cache = useQueryClient();
  const [changing, setChanging] = useState(false);
  const given = i.scorecard?.criteria ?? i.assessment?.criteria ?? [];
  const names = given.length > 0 ? given.map((c) => c.name) : CRITERIA;
  const [marks, setMarks] = useState<Readonly<Record<string, number>>>(() => Object.fromEntries(given.filter((c) => c.score >= 1).map((c) => [c.name, Math.round(c.score)])));
  const [recommendation, setRecommendation] = useState<Recommendation | null>(i.scorecard?.recommendation ?? null);
  const [summary, setSummary] = useState(i.scorecard?.summary ?? "");
  const save = useAct(
    () => client.decideAiInterview(i.id, { criteria: names.filter((n) => marks[n] !== undefined).map((name) => ({ name, score: marks[name]! })), recommendation: recommendation!, summary: summary.trim() }),
    { said: "Saved. Your marks stand now.", quiet: true, then: () => void cache.invalidateQueries({ queryKey: ["ai-interviews"] }) },
  );
  if (i.scorecard !== null && !changing) {
    return (
      <Box title="Your team's marks" sub={`${i.decidedBy ?? "Someone on your team"}${i.decidedAt === null ? "" : `, ${dayTime(i.decidedAt)}`}. They count, not the AI's`}>
        <ul className="hr-lines">
          {i.scorecard.criteria.map((c) => (
            <li key={c.name}>
              <b className="hr-grow">{c.name}</b>
              <b className="num">{c.score} of 5</b>
            </li>
          ))}
          <li>
            <b className="hr-grow">Would take them on</b>
            {RECOMMENDED[i.scorecard.recommendation]}
          </li>
        </ul>
        {i.scorecard.summary === "" ? null : <p className="hr-pad hr-sub hd-said">"{i.scorecard.summary}"</p>}
        <Foot>
          <span className="hr-grow" />
          {can("hire:decide") ? (
            <Btn small onClick={() => setChanging(true)}>
              Change
            </Btn>
          ) : null}
        </Foot>
      </Box>
    );
  }
  /** Nothing changed of what the AI gave. */
  const asRead = i.scorecard === null && i.assessment !== null && i.assessment.criteria.every((c) => marks[c.name] === (c.score >= 1 ? Math.round(c.score) : undefined));
  const ready = recommendation !== null && Object.keys(marks).length > 0;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) save.mutate(undefined);
      }}
    >
      <Box title="Your marks" sub={i.assessment === null ? "They count as this round's score" : "They begin as the AI's draft. Read the conversation, then agree, or change what you see otherwise"}>
        <div className="hr-pad hr-stack">
          {names.map((n) => (
            <Choose key={n} label={n} options={[1, 2, 3, 4, 5].map((v) => [v, String(v)] as const)} value={marks[n]} onPick={(v) => setMarks({ ...marks, [n]: v })} says={(v) => `${v} of 5`} />
          ))}
          <Choose label="Would you take them on?" options={Object.entries(RECOMMENDED) as [Recommendation, string][]} value={recommendation ?? undefined} onPick={setRecommendation} />
          <Area label="What you saw" rows={3} maxLength={MAX_NOTE} value={summary} onText={setSummary} />
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        <Foot>
          <span className="hr-grow hr-mut hr-sm">{i.assessment === null || i.scorecard !== null ? "" : "Draft by AI. Marks count once a person agrees."}</span>
          <Btn type="submit" kind="main" disabled={!ready} busy={save.isPending}>
            {asRead ? "I agree" : "Save"}
          </Btn>
        </Foot>
      </Box>
    </form>
  );
}

function Conversation({ i }: { i: AiInterviewDetail }) {
  const took = minutes(i);
  return (
    <Box title="The conversation" {...(i.startedAt === null ? {} : { sub: `Began ${dayTime(i.startedAt)}` })} right={took === null ? undefined : <span className="hr-mut hr-sm num">{took}</span>}>
      {i.turns.length === 0 ? (
        <None>Nothing has been said yet.</None>
      ) : (
        <ol className="hd-talk">
          {i.turns.map((t) => (
            <li key={t.seq} className={t.speaker === "candidate" ? "hd-me" : undefined}>
              <span className="hr-mut hr-sm">
                {t.speaker === "candidate" ? "Candidate" : t.kind === "follow_up" ? "AI, following up" : "AI"}, {time(t.at)}
              </span>
              <p>{t.body}</p>
              {t.code === null || t.code === "" ? null : (
                <pre tabIndex={0} role="group" aria-label={`The candidate's code, ${t.language ?? "text"}`}>
                  {t.code}
                </pre>
              )}
            </li>
          ))}
        </ol>
      )}
    </Box>
  );
}
