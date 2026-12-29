import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ConsoleError } from "../api.ts";
import type { Application, RoundResult } from "./hire-api.ts";
import { Ask, Btn, count, Loading, Note, plural, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import type { Person } from "./pipeline-actions.tsx";

/**
 * Marking the tests of those chosen that wait for a person. A test whose answers all have a key or tests is marked by
 * itself (B45); one with an answer the AI has to read is marked when someone asks, because that spends the company's AI
 * limit. What will be read is said first.
 */

/** Written answers that wait for a person to read them: of someone who asked for no AI. */
export const toMark = (r: RoundResult | undefined): number => (typeof r?.detail["toMark"] === "number" ? r.detail["toMark"] : 0);
/** `examId`'s marking page, in the console's own results. */
export const markingUrl = (examId: string): string => `/console/?marking=${encodeURIComponent(examId)}`;

const handedIn = (r: RoundResult): boolean => toMark(r) === 0 && r.attemptId !== null && r.detail["graded"] === false && r.detail["voided"] !== true && !["pending", "invited", "in_progress"].includes(r.status);
/** Handed in, and an answer in it has to be read: it is marked when a person asks. */
export const waitsForPerson = (r: RoundResult): boolean => handedIn(r) && r.detail["marking"] === "person";
export const marksItself = (r: RoundResult): boolean => handedIn(r) && r.detail["marking"] !== "person";

interface Waiting {
  readonly name: string;
  readonly attemptId: string;
}
interface Marked {
  readonly done: readonly Waiting[];
  readonly failed: readonly (Waiting & { readonly why: string })[];
  /** Not tried: the company's AI limit was reached. */
  readonly left: readonly Waiting[];
}
const AT_ONCE = 6;

export function MarkTests({ people, onDone }: { people: readonly Person[]; onDone: (changed: boolean) => void }) {
  const { api, client } = useHire();
  const ids = people.map((p) => p.id);
  const [at, setAt] = useState(0);
  const found = useQuery({
    queryKey: ["hire-to-mark", ids],
    gcTime: 0,
    staleTime: Infinity,
    queryFn: async () => {
      const all: Application[] = [];
      for (let i = 0; i < ids.length; i += AT_ONCE) all.push(...(await Promise.all(ids.slice(i, i + AT_ONCE).map((id) => api.application(id)))));
      const of = (which: (r: RoundResult) => boolean) => all.flatMap((a) => a.results.filter(which).map((r): Waiting => ({ name: a.name, attemptId: r.attemptId! })));
      return { waiting: of(waitsForPerson), noAi: all.filter((a) => a.aiOptOut && a.results.some(waitsForPerson)).length, itself: of(marksItself).length };
    },
  });
  const mark = useAct(
    async (waiting: readonly Waiting[]): Promise<Marked> => {
      const done: Waiting[] = [];
      const failed: (Waiting & { why: string })[] = [];
      for (const [i, w] of waiting.entries()) {
        setAt(i + 1);
        try {
          await client.request(`/attempts/${encodeURIComponent(w.attemptId)}/grade`, { method: "POST" });
          done.push(w);
        } catch (error) {
          failed.push({ ...w, why: wordsOf(error) });
          if (error instanceof ConsoleError && error.code === "spend_cap_reached") return { done, failed, left: waiting.slice(i + 1) };
        }
      }
      return { done, failed, left: [] };
    },
    { quiet: true, said: (out) => (out.failed.length > 0 ? null : `${plural(out.done.length, "test")} marked. The list shows the marks in a moment.`), then: (out) => (out.failed.length === 0 ? onDone(true) : undefined) },
  );
  const who = people.length === 1 ? people[0]!.name : plural(people.length, "candidate");

  if (mark.data !== undefined) {
    const { done, failed, left } = mark.data;
    return (
      <Ask title={`${plural(failed.length + left.length, "test")} not marked`} onClose={() => onDone(done.length > 0)} foot={<><span className="hr-grow" /><Btn onClick={() => onDone(done.length > 0)}>Close</Btn></>}>
        {done.length === 0 ? null : <p className="hr-sub">{plural(done.length, "test")} marked.</p>}
        <ul className="hr-dots">
          {failed.map((f) => (
            <li key={f.attemptId}>
              <b>{f.name}</b>: {f.why}
            </li>
          ))}
        </ul>
        {left.length === 0 ? null : <p className="hr-sub">Not tried after that: {left.map((l) => l.name).join(", ")}.</p>}
      </Ask>
    );
  }
  const waiting = found.data?.waiting ?? [];
  const itself = found.data?.itself ?? 0;
  return (
    <Ask
      title={`Mark the test of ${who}?`}
      onClose={() => (mark.isPending ? undefined : onDone(false))}
      {...(waiting.length === 0 ? {} : { onSubmit: () => mark.mutate(waiting) })}
      foot={
        <>
          <span className="hr-grow" />
          <Btn disabled={mark.isPending} onClick={() => onDone(false)}>
            {found.isSuccess && waiting.length === 0 ? "Close" : "Cancel"}
          </Btn>
          {waiting.length === 0 ? null : (
            <Btn type="submit" kind="main" busy={mark.isPending}>
              {waiting.length === 1 ? "Mark it" : `Mark ${count(waiting.length)} tests`}
            </Btn>
          )}
        </>
      }
    >
      {found.isPending ? <Loading what="Looking at which tests wait" /> : null}
      {found.error === null ? null : <Note tone="bad">{wordsOf(found.error)}</Note>}
      {found.data === undefined ? null : waiting.length === 0 ? (
        <p className="hr-sub">{itself > 0 ? "Nobody has to ask for these. They are marked by themselves, about 15 minutes after they are handed in." : "None of these tests waits to be marked."}</p>
      ) : (
        <>
          <p className="hr-sub">
            The AI reads the answers that have no key and no tests, against the points your question gives marks for. This uses your company's AI limit. Every other answer is marked by its key or its tests.
          </p>
          <ul className="hr-dots" aria-label="Tests to be marked">
            {waiting.map((w) => (
              <li key={w.attemptId}>{w.name}</li>
            ))}
          </ul>
          {(found.data.noAi ?? 0) === 0 ? null : <p className="hr-sub">{found.data.noAi === waiting.length ? "They" : `${plural(found.data.noAi, "candidate")} of these`} asked for no AI: it reads nothing of theirs. What they wrote waits for a person, on the exam's marking page.</p>}
          {itself === 0 ? null : <p className="hr-sub">{plural(itself, "other test is", "other tests are")} marked without you, about 15 minutes after being handed in.</p>}
          <p className="hr-sub">It moves nobody. You can change any mark afterwards, with a reason.</p>
        </>
      )}
      <p role="status" className="hr-sub">{mark.isPending ? `Marking ${count(at)} of ${count(waiting.length)}. Keep this open.` : ""}</p>
    </Ask>
  );
}
