import { useEffect, useRef, useState, type ReactNode } from "react";
import { useToast } from "@parikshaa/brand/ui";
import type { BulkOutcome, HireApi, PipelineRound, Recommendation, Refusal, RejectReason, RoundState, TestSendOutcome } from "./hire-api.ts";
import { Area, Ask, Btn, Check, Note, Pick, plural, To, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import { Num } from "./editor-parts.tsx";
import { MarkTests } from "./mark-tests.tsx";
import { refusedWord, REJECT_REASON, ROUND_LOOK, within } from "./hire-words.ts";

/**
 * What is done with applicants, one or many: moved, turned down, sent a test or an AI interview, given more days,
 * reminded, read by the AI. Each asks first where it spends or ends something, and says afterwards who was left as they
 * were and why. The pipeline and the applicant's page both use it.
 */

export interface Person {
  readonly id: string;
  readonly name: string;
  readonly roundId: string | null;
}
export type Doing =
  | { readonly do: "move"; readonly people: readonly Person[]; /** A round's id, or "next"; left out, the page asks which. */ readonly to?: string }
  | { readonly do: "reject"; readonly people: readonly Person[]; /** The list was chosen by the AI's reading: then why is written down (S15). */ readonly recommendation?: Recommendation | undefined }
  | { readonly do: "send_test" | "extend_test" | "nudge_test" | "send_ai" | "extend_ai" | "screen" | "retake" | "ai_again" | "mark"; readonly people: readonly Person[] };

/** The server takes 200 at a time. */
export const BATCH = 200;
export const MIN_REASON = 10;
export async function inBatches<T extends BulkOutcome>(ids: readonly string[], run: (ids: readonly string[]) => Promise<T>): Promise<T> {
  const outs: T[] = [];
  for (let i = 0; i < ids.length; i += BATCH) outs.push(await run(ids.slice(i, i + BATCH)));
  return { ...outs[0]!, done: outs.flatMap((o) => o.done), refused: outs.flatMap((o) => o.refused), ...("before" in outs[0]! ? { before: outs.flatMap((o) => (o as unknown as TestSendOutcome).before) } : {}) };
}
/** Moves each from the round they were seen in, so that a second press moves nobody twice. */
export async function moveFrom(api: Pick<HireApi, "move">, jobId: string, people: readonly Person[], to: string, overrideReason?: string): Promise<BulkOutcome> {
  const done: string[] = [];
  const refused: Refusal[] = [];
  for (const from of new Set(people.map((p) => p.roundId))) {
    const ids = people.filter((p) => p.roundId === from).map((p) => p.id);
    const out = await inBatches(ids, (some) => api.move(jobId, { ids: some, to, ...(from === null ? {} : { from }), ...(overrideReason === undefined ? {} : { overrideReason }) }));
    done.push(...out.done);
    refused.push(...out.refused);
  }
  return { done, refused };
}

export function DoingDialog({ jobId, rounds, doing, onDone }: { jobId: string; rounds: readonly PipelineRound[]; doing: Doing; /** `changed`: something was done, so what was chosen is let go. */ onDone: (changed: boolean) => void }) {
  const { api } = useHire();
  const toast = useToast();
  const [result, setResult] = useState<{ readonly out: BulkOutcome & { readonly before?: TestSendOutcome["before"] }; readonly said: string } | null>(null);
  const { people } = doing;
  const ids = people.map((p) => p.id);
  const who = people.length === 1 ? people[0]!.name : plural(people.length, "candidate");
  const run = useAct((act: () => Promise<{ readonly out: BulkOutcome & { readonly before?: TestSendOutcome["before"] }; readonly said: string }>) => act(), {
    quiet: true,
    then: (r) => {
      if (r.out.refused.length === 0) {
        toast(r.said, "success");
        onDone(true);
      } else setResult(r);
    },
  });
  const bulk = (call: (ids: readonly string[]) => Promise<BulkOutcome>, said: (n: string) => string) => run.mutate(async () => {
    const out = await inBatches(ids, call);
    return { out, said: said(out.done.length === 1 ? (people.find((p) => p.id === out.done[0])?.name ?? "1 candidate") : plural(out.done.length, "candidate")) };
  });
  const move = (to: string, among: readonly Person[] = people, why?: string) =>
    run.mutate(async () => {
      const out = await moveFrom(api, jobId, among, to, why);
      const target = rounds.find((r) => r.id === to);
      const n = out.done.length === 1 ? (among.find((p) => p.id === out.done[0])?.name ?? "1 candidate") : plural(out.done.length, "candidate");
      return { out, said: `${n} moved to ${target === undefined ? "the next round" : within(target.title)}.` };
    });

  if (result !== null) return <Left jobId={jobId} people={people} result={result} busy={run.isPending} error={run.error} onMove={doing.do === "move" ? (some, why) => move(doing.to ?? "next", some, why) : undefined} onClose={() => onDone(result.out.done.length > 0)} />;

  const shared = { who, busy: run.isPending, error: run.error, onClose: () => onDone(false) };
  switch (doing.do) {
    case "mark":
      return <MarkTests people={people} onDone={onDone} />;
    case "move":
      return doing.to === undefined ? <MoveTo {...shared} rounds={rounds} held={rounds.some((r) => HELD.includes(r.kind) && people.some((p) => p.roundId === r.id))} onMove={(to) => move(to)} /> : <AtOnce {...shared} title={`Moving ${who}`} start={() => move(doing.to!)} />;
    case "reject":
      return (
        <Reject
          {...shared}
          onAi={doing.recommendation !== undefined}
          onReject={(rejectReason, mail, reason) =>
            bulk((some) => api.reject(jobId, { ids: some, rejectReason, mail, ...(doing.recommendation === undefined ? {} : { filter: { recommendation: doing.recommendation }, reason }) }), (n) => `${n} will not move on.${mail ? " The mail waits 24 hours." : ""}`)
          }
        />
      );
    case "send_test":
      return <Sure {...shared} title={`Send the test to ${who}?`} word="Send the test" text="Each is told by mail, and opens it signed in from their application. An unopened test costs nothing." onYes={() => bulk((some) => api.sendTest(jobId, some), (n) => `Test sent to ${n}.`)} />;
    case "send_ai":
      return <Sure {...shared} title={`Send the AI interview to ${who}?`} word="Send the interview" text="Each is told by mail, and begins it signed in when they are ready. A person reads the result." onYes={() => bulk((some) => api.sendAiInterview(jobId, some), (n) => `AI interview sent to ${n}.`)} />;
    case "extend_test":
      return <MoreDays {...shared} what="test" onDays={(days) => bulk((some) => api.extendTest(jobId, some, days), (n) => `${n} can take the test for ${plural(days, "more day", "more days")}.`)} />;
    case "extend_ai":
      return <MoreDays {...shared} what="AI interview" onDays={(days) => bulk((some) => api.extendAiInterview(jobId, some, days), (n) => `${n} can begin the interview for ${plural(days, "more day", "more days")}.`)} />;
    case "retake":
      return <Again {...shared} what="sit the test" hint="The marks they have now are replaced." onAgain={(why) => run.mutate(async () => (await api.testAgain(jobId, ids[0]!, "retake", why), { out: { done: ids, refused: [] }, said: `The test was sent to ${who} again.` }))} />;
    case "ai_again":
      return <Again {...shared} what="take the AI interview" hint="The answers they have now are replaced." onAgain={(why) => bulk((some) => api.sendAiInterview(jobId, some, why), (n) => `AI interview sent to ${n} again.`)} />;
    case "nudge_test":
      return <Sure {...shared} title={`Remind ${who}?`} word="Send the reminder" text="A short mail, to those who have not opened the test. At most one an hour each." onYes={() => bulk((some) => api.nudgeTest(jobId, some), (n) => `Reminder sent to ${n}.`)} />;
    case "screen":
      return <Sure {...shared} title={`Have the AI read ${who}?`} word="Read them" text="It looks for the job's skills and quotes the resume for each. Name, college, gender and address are taken out first. It moves nobody." onYes={() => bulk((some) => api.screen(jobId, some), (n) => `The AI is reading ${n}. It takes a few minutes.`)} />;
  }
}

interface Shared {
  readonly who: string;
  readonly busy: boolean;
  readonly error: unknown;
  readonly onClose: () => void;
}
const Failed = ({ error }: { error: unknown }) => (error === null ? null : <Note tone="bad">{wordsOf(error)}</Note>);
function Buttons({ busy, onClose, children }: { busy: boolean; onClose: () => void; children: ReactNode }) {
  return (
    <>
      <span className="hr-grow" />
      <Btn disabled={busy} onClick={onClose}>
        Cancel
      </Btn>
      {children}
    </>
  );
}

/** Done as soon as it is asked for; seen only while it runs or when it fails. */
function AtOnce({ title, start, busy, error, onClose }: Shared & { title: string; start: () => void }) {
  const begun = useRef(false);
  useEffect(() => {
    if (begun.current) return;
    begun.current = true;
    start();
  });
  if (error === null) return null;
  return (
    <Ask title={title} onClose={onClose} foot={<Buttons busy={busy} onClose={onClose}><Btn kind="main" busy={busy} onClick={start}>Try again</Btn></Buttons>}>
      <Failed error={error} />
    </Ask>
  );
}
function Sure({ title, text, word, busy, error, onYes, onClose }: Shared & { title: string; text: string; word: string; onYes: () => void }) {
  return (
    <Ask title={title} onClose={onClose} onSubmit={onYes} foot={<Buttons busy={busy} onClose={onClose}><Btn type="submit" kind="main" busy={busy}>{word}</Btn></Buttons>}>
      <p className="hr-sub">{text}</p>
      <Failed error={error} />
    </Ask>
  );
}
const HELD: readonly string[] = ["interview", "final_check"];
function MoveTo({ who, rounds, held, busy, error, onMove, onClose }: Shared & { rounds: readonly PipelineRound[]; /** Someone stands in a round held with people. */ held: boolean; onMove: (to: string) => void }) {
  const [to, setTo] = useState(rounds[0]?.id ?? "");
  return (
    <Ask title={`Move ${who}`} onClose={onClose} onSubmit={() => onMove(to)} foot={<Buttons busy={busy} onClose={onClose}><Btn type="submit" kind="main" busy={busy}>Move</Btn></Buttons>}>
      <Pick label="To which round" value={to} options={rounds.map((r) => [r.id, r.title] as const)} onPick={setTo} hint="Rounds jumped over are marked as skipped." />
      {held ? <Note tone="warn">An interview booked here and not scored yet is called off. If you have held it, save your scorecard first.</Note> : null}
      <Failed error={error} />
    </Ask>
  );
}
function MoreDays({ who, what, busy, error, onDays, onClose }: Shared & { what: string; onDays: (days: number) => void }) {
  const [days, setDays] = useState<number | null>(3);
  return (
    <Ask title={`More days for ${who}`} onClose={onClose} onSubmit={() => days !== null && onDays(days)} foot={<Buttons busy={busy} onClose={onClose}><Btn type="submit" kind="main" busy={busy} disabled={days === null}>Give the days</Btn></Buttons>}>
      <Num label={`Days from now for the ${what}`} value={days} hint="1 to 14. For those who have not begun, and those whose time ran out. They are told by mail." onNum={setDays} />
      <Failed error={error} />
    </Ask>
  );
}
function Again({ who, what, hint, busy, error, onAgain, onClose }: Shared & { what: string; hint: string; onAgain: (why: string) => void }) {
  const [why, setWhy] = useState("");
  return (
    <Ask title={`Have ${who} ${what} again?`} onClose={onClose} onSubmit={() => onAgain(why.trim())} foot={<Buttons busy={busy} onClose={onClose}><Btn type="submit" kind="main" busy={busy} disabled={why.trim().length < MIN_REASON}>Send it again</Btn></Buttons>}>
      <Area label="Why" rows={3} value={why} onText={setWhy} hint={`${hint} ${MIN_REASON} letters or more, kept in the audit log.`} />
      <Failed error={error} />
    </Ask>
  );
}
function Reject({ who, onAi, busy, error, onReject, onClose }: Shared & { onAi: boolean; onReject: (reason: RejectReason, mail: boolean, why: string) => void }) {
  const [reason, setReason] = useState<RejectReason>("skills");
  const [mail, setMail] = useState(true);
  const [why, setWhy] = useState("");
  return (
    <Ask
      title={`Stop here with ${who}?`}
      onClose={onClose}
      onSubmit={() => onReject(reason, mail, why.trim())}
      foot={<Buttons busy={busy} onClose={onClose}><Btn type="submit" kind="danger" busy={busy} disabled={onAi && why.trim().length < MIN_REASON}>Stop here</Btn></Buttons>}
    >
      <Pick label="Reason, for your team only" value={reason} options={Object.entries(REJECT_REASON) as unknown as readonly (readonly [RejectReason, string])[]} onPick={setReason} />
      {onAi ? <Area label="Why, in your own words" rows={3} required value={why} onText={setWhy} hint={`This list was chosen by the AI's reading, so a person writes the reason: ${MIN_REASON} letters or more. It is kept as a note on each.`} /> : null}
      <Check checked={mail} onCheck={setMail} hint="It goes in 24 hours, and gives no reason. You can change your mind until then.">
        Send a kind mail
      </Check>
      <Failed error={error} />
    </Ask>
  );
}

/** Who was left as they were, why, and what can still be done about it. */
function Left({ jobId, people, result: { out, said }, busy, error, onMove, onClose }: { jobId: string; people: readonly Person[]; result: { readonly out: BulkOutcome & { readonly before?: TestSendOutcome["before"] }; readonly said: string }; busy: boolean; error: unknown; onMove?: ((people: readonly Person[], why: string) => void) | undefined; onClose: () => void }) {
  const { has } = useHire();
  const [why, setWhy] = useState("");
  const named = (id: string) => people.find((p) => p.id === id);
  const signs = onMove === undefined ? [] : out.refused.filter((r) => r.reason === "override_needs_reason").flatMap((r) => named(r.id) ?? []);
  const before = out.before ?? [];
  const rest = out.refused.filter((r) => !signs.some((s) => s.id === r.id) && !before.some((b) => b.id === r.id));
  const one = signs.length === 1 ? signs[0]!.name.split(" ")[0]! : "them";
  const over = () => onMove?.(signs, why.trim());
  return (
    <Ask
      title={signs.length > 0 && signs.length === out.refused.length ? "Nobody has looked at the signs" : `${plural(out.refused.length, "candidate")} stayed`}
      onClose={onClose}
      {...(signs.length > 0 ? { onSubmit: over } : {})}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>{signs.length > 0 ? "Leave it" : "Close"}</Btn>
          {signs.length > 0 ? (
            <Btn type="submit" kind="main" busy={busy} disabled={why.trim().length < MIN_REASON}>
              Move on with this reason
            </Btn>
          ) : null}
        </>
      }
    >
      {out.done.length > 0 ? <p className="hr-sub">{said}</p> : null}
      {signs.length === 0 ? null : (
        <>
          <p className="hr-sub">Look first, or write why you are moving {one} on.</p>
          <ul className="hr-stack hr-tight">
            {signs.map((p) => (
              <li key={p.id}>
                <To className="hr-link" to={has("case") ? { page: "case", jobId, applicationId: p.id } : { page: "applicant", jobId, applicationId: p.id }}>
                  Look at {p.name}
                </To>
              </li>
            ))}
          </ul>
          <Area label="Your reason" rows={3} value={why} onText={setWhy} hint={`${MIN_REASON} letters or more. It is kept, and only your team sees it.`} />
        </>
      )}
      {before.map((b) => (
        <Before key={b.id} jobId={jobId} person={named(b.id)} jobTitle={b.jobTitle} took={b.reason === "took_this_test"} />
      ))}
      {rest.length === 0 ? null : (
        <ul className="hr-dots">
          {rest.map((r) => (
            <li key={r.id}>
              <b>{named(r.id)?.name ?? "Someone"}</b> {refusedWord(r.reason)}.
            </li>
          ))}
        </ul>
      )}
      <Failed error={error} />
    </Ask>
  );
}

/** Someone who had this very test for another job (P5): their result is taken, or they sit it again. */
function Before({ jobId, person, jobTitle, took }: { jobId: string; person: Person | undefined; jobTitle: string | null; took: boolean }) {
  const { api } = useHire();
  const [why, setWhy] = useState("");
  const act = useAct((how: "reuse" | "retake") => api.testAgain(jobId, person!.id, how, how === "retake" ? why.trim() : null), { quiet: true });
  if (person === undefined) return null;
  if (act.isSuccess) return <Note tone="ok">{act.variables === "reuse" ? `${person.name}'s earlier result counts here.` : `The test was sent to ${person.name} again.`}</Note>;
  return (
    <div className="hr-stack hr-tight" role="group" aria-label={person.name}>
      <p>
        <b>{person.name}</b> {took ? "took" : "has"} this test{jobTitle === null ? " already" : ` for ${jobTitle}`}.
      </p>
      {took ? (
        <div>
          <Btn small busy={act.isPending} onClick={() => act.mutate("reuse")}>
            Use that result
          </Btn>
        </div>
      ) : null}
      <Area label="Or why they sit it again" rows={2} value={why} onText={setWhy} />
      <div>
        <Btn small busy={act.isPending} disabled={why.trim().length < MIN_REASON} onClick={() => act.mutate("retake")}>
          Send it again
        </Btn>
      </div>
      <Failed error={act.error} />
    </div>
  );
}

/** Someone in it handed in a test that has no mark yet. */
export const unmarked = (rounds: readonly PipelineRound[], states: (roundId: string) => RoundState | undefined): boolean =>
  rounds.some((r) => {
    const s = r.kind === "assessment" ? states(r.id) : undefined;
    return s !== undefined && s.score === null && (s.status === "done" || s.status === "passed");
  });
/** What can be done with these people now, beside moving them and stopping: by the rounds they stand in, and what this person may do. */
export function useOptions(rounds: readonly PipelineRound[]): (people: readonly (Person & { readonly state: string | undefined; readonly active: boolean; /** Handed in a test that has no mark yet. */ readonly unmarked?: boolean })[]) => readonly { readonly label: string; readonly kind: PipelineRound["kind"]; readonly doing: Doing }[] {
  const { can } = useHire();
  return (people) => {
    const at = (kind: PipelineRound["kind"], states?: readonly string[]) => people.filter((p) => p.active && rounds.find((r) => r.id === p.roundId)?.kind === kind && (states === undefined || states.includes(p.state ?? "pending")));
    const all = [
      { label: "Send the test", kind: "assessment", of: at("assessment", ["pending"]), do: "send_test", may: can("attempt:start") },
      { label: "Remind of the test", kind: "assessment", of: at("assessment", ["invited"]), do: "nudge_test", may: can("attempt:start") },
      { label: "Give more days for the test", kind: "assessment", of: at("assessment", ["invited", "expired"]), do: "extend_test", may: can("attempt:start") },
      { label: "Mark the test", kind: "assessment", of: people.filter((p) => p.active && p.unmarked === true), do: "mark", may: can("attempt:grade") },
      { label: "Send the AI interview", kind: "ai_interview", of: at("ai_interview", ["pending", "expired"]), do: "send_ai", may: can("exam:write") },
      // Having it once more needs a reason of its own for each: one person at a time.
      { label: "Have them sit the test again", kind: "assessment", of: people.length === 1 ? at("assessment", ["done", "abandoned"]) : [], do: "retake", may: can("attempt:start") },
      { label: "Have them take the AI interview again", kind: "ai_interview", of: people.length === 1 ? at("ai_interview", ["done", "abandoned"]) : [], do: "ai_again", may: can("exam:write") },
      { label: "Give more days for the AI interview", kind: "ai_interview", of: at("ai_interview", ["invited"]), do: "extend_ai", may: can("exam:write") },
      { label: "Have the AI read the resume", kind: "screen", of: people.filter((p) => p.active), do: "screen", may: true },
    ] as const;
    return can("hire:decide") ? all.filter((o) => o.may && o.of.length > 0).map((o) => ({ label: people.length === 1 ? o.label : `${o.label} (${o.of.length})`, kind: o.kind, doing: { do: o.do, people: o.of } })) : [];
  };
}
export const optionIcon = (kind: PipelineRound["kind"]) => ROUND_LOOK[kind].icon;
