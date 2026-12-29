import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import type { AiInterviewDetail, Recommendation } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import { Choose, MAX_NOTE, RECOMMENDED } from "./decide-kit.tsx";
import { Area, Ask, Box, Btn, day, None, Note, plural, Read, Tag, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** The interview the AI held: what it measured with the candidate's own words, a person's marks over it, and all of what was said. */
export default function ApplicantAi({ a, job }: PanelProps) {
  const { client, can } = useHire();
  const allowed = can("attempt:review");
  const first = a.name.split(" ")[0]!;
  const rounds = job.rounds.filter((r) => r.kind === "ai_interview");
  const all = useQuery({ queryKey: ["ai-interviews"], queryFn: () => client.aiInterviews(), enabled: allowed && rounds.length > 0 });
  if (rounds.length === 0)
    return (
      <Box>
        <None>This job has no AI interview.</None>
      </Box>
    );
  if (!allowed) {
    const rating = a.results.find((r) => rounds.some((x) => x.id === r.roundId))?.detail["rating"];
    return (
      <Box>
        <None>{typeof rating === "number" ? `Rated ${rating} of 5. ` : ""}What was said opens for a recruiter or a reviewer.</None>
      </Box>
    );
  }
  return (
    <Read query={all} what="Looking for the interview">
      {(list) => {
        const theirs = list.filter((i) => i.hireApplication === a.id && i.status !== "cancelled").sort((x, y) => y.createdAt.localeCompare(x.createdAt));
        const held = theirs[0];
        if (held === undefined)
          return (
            <Box>
              <None>{first} has not had the AI interview yet.</None>
            </Box>
          );
        return <Held key={held.id} id={held.id} first={first} />;
      }}
    </Read>
  );
}

function Held({ id, first }: { id: string; first: string }) {
  const { client } = useHire();
  // While it is on, the conversation grows.
  const query = useQuery({ queryKey: ["ai-interview", id], queryFn: () => client.aiInterview(id), refetchInterval: (q) => (q.state.data?.status === "in_progress" ? 5000 : false) });
  return (
    <Read query={query} what="Loading the interview">
      {(i) =>
        i.status === "invited" ? (
          <Box>
            <None>{`${first} has not started the AI interview. It was sent on ${day(i.createdAt)}.`}</None>
          </Box>
        ) : (
          <div className="hr-half">
            <Measured i={i} first={first} />
            <Conversation i={i} first={first} />
          </div>
        )
      }
    </Read>
  );
}

function Measured({ i, first }: { i: AiInterviewDetail; first: string }) {
  const { client, can } = useHire();
  const cache = useQueryClient();
  const [giving, setGiving] = useState<"agree" | "own" | null>(null);
  const saved = (u: AiInterviewDetail) => {
    cache.setQueryData(["ai-interview", i.id], u);
    void cache.invalidateQueries({ queryKey: ["ai-interviews"] });
  };
  const again = useAct(() => client.reassessAiInterview(i.id), { said: (u) => (u.assessment === null ? "The AI could not read it. Try again later." : "Read again."), then: saved });
  if (i.status !== "done")
    return (
      <Box title="What was measured">
        <None>{first} is in the interview now. The AI reads it when it ends.</None>
      </Box>
    );
  const read = i.assessment;
  const card = i.scorecard;
  const mayScore = card === null && can("hire:decide");
  const own = card === null ? null : new Map(card.criteria.map((c) => [c.name, c.score]));
  return (
    <Box title="What was measured" sub={card === null ? "Draft by AI, from 1 to 5" : `Scored by ${i.decidedBy ?? "a person"}${i.decidedAt === null ? "" : ` on ${day(i.decidedAt)}`}`} right={card === null ? null : <Tag tone={card.recommendation.endsWith("yes") ? "ok" : "bad"}>{RECOMMENDED[card.recommendation]}</Tag>}>
      {read === null && card === null ? (
        <None
          action={
            can("hire:decide") ? (
              <Btn icon={RefreshCw} busy={again.isPending} onClick={() => again.mutate(undefined)}>
                Have the AI read it
              </Btn>
            ) : null
          }
        >
          The AI has not read this interview. Read it beside this and give your own marks.
        </None>
      ) : (
        <ul className="hr-lines">
          {[...new Set([...(read?.criteria.map((c) => c.name) ?? []), ...(own?.keys() ?? [])])].map((name) => {
            const found = read?.criteria.find((c) => c.name === name);
            const draft = found === undefined || found.score === 0 ? null : found.score;
            const mine = own?.get(name);
            return (
              <li key={name} className="hr-top">
                <div className="hr-grow">
                  <b>{name}</b>
                  {found?.evidence.map((e) => <p key={e}>"{e}"</p>)}
                  {found !== undefined && found.evidence.length === 0 ? <p>Nothing said that shows it.</p> : null}
                  {own === null || draft === null || mine === draft ? null : <p className="hr-sm">{`The AI's draft was ${draft} of 5.`}</p>}
                </div>
                <b className="num">{(own === null ? draft : mine) == null ? "-" : `${own === null ? draft : mine} of 5`}</b>
              </li>
            );
          })}
        </ul>
      )}
      {read === null ? null : (
        <div className="hr-pad hr-stack hr-ai hr-line-top">
          <p>{read.summary}</p>
          {read.concerns.length === 0 ? null : (
            <div>
              <h3>Worth asking about</h3>
              <ul className="hr-dots hr-sub">
                {read.concerns.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="hr-mut hr-sm">AI summary: it may be wrong.</p>
        </div>
      )}
      {card === null || card.summary === "" ? null : (
        <div className="hr-pad hr-line-top">
          <p className="hr-wrote">{card.summary}</p>
        </div>
      )}
      {!mayScore ? null : (
        <div className="hr-foot hr-give">
          <span className="hr-mut hr-sm hr-grow">{read === null ? "It has no marks until you give them." : "The AI's marks stand until a person gives theirs."}</span>
          <Btn small onClick={() => setGiving("own")}>
            Give my own marks
          </Btn>
          {read === null ? null : (
            <Btn small kind="main" onClick={() => setGiving("agree")}>
              I agree
            </Btn>
          )}
        </div>
      )}
      {giving === null ? null : <Card i={i} agree={giving === "agree"} onClose={() => setGiving(null)} onSaved={saved} />}
    </Box>
  );
}

const CRITERIA = ["Problem solving", "Technical knowledge", "Code quality", "Communication"];
/** A person's marks. Agreeing starts from the AI's; one's own starts empty. Either way they say what they would do. */
function Card({ i, agree, onClose, onSaved }: { i: AiInterviewDetail; agree: boolean; onClose: () => void; onSaved: (i: AiInterviewDetail) => void }) {
  const { client } = useHire();
  const names = i.assessment?.criteria.map((c) => c.name) ?? CRITERIA;
  const [marks, setMarks] = useState<Readonly<Record<string, number>>>(() => (agree ? Object.fromEntries((i.assessment?.criteria ?? []).filter((c) => c.score > 0).map((c) => [c.name, c.score])) : {}));
  const [recommendation, setRecommendation] = useState<Recommendation>();
  const [summary, setSummary] = useState("");
  const save = useAct(
    () => client.decideAiInterview(i.id, { criteria: names.filter((n) => marks[n] !== undefined).map((name) => ({ name, score: marks[name]! })), recommendation: recommendation!, summary: summary.trim() }),
    { said: "Saved. These marks count now.", quiet: true, then: (u) => (onSaved(u), onClose()) },
  );
  const ready = recommendation !== undefined && Object.keys(marks).length > 0;
  return (
    <Ask
      title={agree ? "Agree with these marks" : "Your marks"}
      onClose={onClose}
      onSubmit={() => ready && save.mutate(undefined)}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn type="submit" kind="main" disabled={!ready} busy={save.isPending}>
            Save
          </Btn>
        </>
      }
    >
      <p className="hr-mut hr-sm">{agree ? "They are the AI's. Change any that are not yours before you save." : "Leave out what the interview did not show."}</p>
      {names.map((n) => (
        <Choose key={n} label={n} options={[1, 2, 3, 4, 5].map((x) => [x, String(x)] as const)} value={marks[n]} onPick={(x) => setMarks({ ...marks, [n]: x })} says={(x) => `${x} of 5`} />
      ))}
      <Choose label="Would you take them on?" options={Object.entries(RECOMMENDED) as [Recommendation, string][]} value={recommendation} onPick={setRecommendation} />
      <Area label="What you saw" rows={3} maxLength={MAX_NOTE} value={summary} onText={setSummary} />
      {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
    </Ask>
  );
}

function Conversation({ i, first }: { i: AiInterviewDetail; first: string }) {
  const took = i.startedAt === null || i.endedAt === null ? null : Math.round((Date.parse(i.endedAt) - Date.parse(i.startedAt)) / 60_000);
  return (
    <Box title="The conversation" right={took === null ? null : <span className="hr-mut hr-sm num">{`${took} min`}</span>}>
      {i.transcriptIntact ? null : (
        <div className="hr-pad">
          <Note tone="bad">This was changed after it was written. Do not decide by it.</Note>
        </div>
      )}
      {i.turns.length === 0 ? (
        <None>Nothing was said.</None>
      ) : (
        <ul className="hr-talk hr-tall-talk" tabIndex={0} aria-label={`What was said, ${plural(i.turns.length, "turn")}`}>
          {i.turns.map((t) => (
            <li key={t.seq} className={t.speaker === "candidate" ? "hr-ours" : undefined}>
              <span className="visually-hidden">{t.speaker === "candidate" ? first : "The AI"}</span>
              {t.body === "" ? null : <p>{t.body}</p>}
              {t.code === null ? null : (
                <pre className="hr-code" tabIndex={0} role="group" aria-label={`Code ${first} wrote`}>
                  {t.code}
                </pre>
              )}
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
}
