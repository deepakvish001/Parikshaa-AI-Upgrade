import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import type { ConsoleClient, InterviewProblem } from "../api.ts";
import { failure } from "./Interviews.tsx";

/**
 * An applicant's interview, problem by problem, for its panel (docs/HIRE-V2.md §10 B25): the tests that go with each, the
 * problems after the first, and the code written to them. The first one's words and code are the room's own, above.
 */

type Test = InterviewProblem["tests"][number];
const MOST = 5;
const MOST_TESTS = 10;

export default function InterviewProblems({ client, id, live, n, onPick }: { readonly client: ConsoleClient; readonly id: string; readonly live: boolean; readonly n: number; readonly onPick: (n: number) => void }) {
  const key = ["interview", id, "problems"];
  const queries = useQueryClient();
  const all = useQuery({ queryKey: key, queryFn: () => client.interviewProblems(id), refetchInterval: live ? 3000 : false });
  const problems = all.data ?? [];
  const take = useMutation({ mutationFn: () => client.dropInterviewProblem(id, problems.length), onSuccess: (now) => (queries.setQueryData(key, now), onPick(1)) });
  if (all.data === undefined) return <p className="notice">{all.isError ? failure(all.error) : "Loading…"}</p>;
  const at = problems.find((p) => p.n === n);
  const adding = at === undefined;
  if (!live && problems.length === 1 && problems[0]!.tests.length === 0) return null;
  return (
    <section aria-label="Problems and tests">
      <h3>Problems and tests</h3>
      <div className="row" role="group" aria-label="Problem">
        {problems.map((p) => (
          <button key={p.n} type="button" className="quiet" aria-pressed={p.n === n} onClick={() => onPick(p.n)}>
            Problem {p.n}
          </button>
        ))}
        {live && problems.length < MOST ? (
          <button type="button" className="quiet" aria-pressed={adding} onClick={() => onPick(problems.length + 1)}>
            <Plus aria-hidden="true" />
            Add a problem
          </button>
        ) : null}
        {live && !adding && n > 1 && n === problems.length && at.codeUpdatedAt === null ? (
          <button type="button" className="quiet danger" disabled={take.isPending} onClick={() => take.mutate()}>
            Take problem {n} back
          </button>
        ) : null}
      </div>
      {take.error === null ? null : (
        <p className="error" role="alert">
          {failure(take.error)}
        </p>
      )}
      <Edit key={n} client={client} id={id} n={n} from={at ?? null} live={live} onSaved={(now) => queries.setQueryData(key, now)} />
      {n > 1 && at !== undefined ? (
        <>
          <p className="notice">
            Candidate's code · <span className="mono">{at.language}</span>
          </p>
          <pre className="live-code" aria-label={`Candidate's code, problem ${n}`}>
            {at.code === "" ? "—" : at.code}
          </pre>
        </>
      ) : null}
    </section>
  );
}

function Edit({ client, id, n, from, live, onSaved }: { readonly client: ConsoleClient; readonly id: string; readonly n: number; readonly from: InterviewProblem | null; readonly live: boolean; readonly onSaved: (now: readonly InterviewProblem[]) => void }) {
  const [problem, setProblem] = useState(from?.problem ?? "");
  const [tests, setTests] = useState<readonly Test[]>(from?.tests ?? []);
  const same = from !== null && (n === 1 || problem === from.problem) && JSON.stringify(tests) === JSON.stringify(from.tests);
  const save = useMutation({ mutationFn: () => client.putInterviewProblem(id, n, { problem: n === 1 ? "" : problem, tests }), onSuccess: onSaved });
  const change = (i: number, part: Partial<Test>) => setTests(tests.map((t, x) => (x === i ? { ...t, ...part } : t)));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate();
      }}
    >
      {n === 1 ? null : (
        <label className="field">
          Problem {n}
          <textarea rows={5} maxLength={20_000} readOnly={!live} value={problem} onChange={(e) => setProblem(e.target.value)} />
        </label>
      )}
      <p className="notice">{tests.length === 0 ? `No tests with problem ${n}: running the code shows what it prints.` : "Each test is an input and what the program should print. The candidate sees them when their code runs."}</p>
      {tests.map((t, i) => (
        <div key={i} className="test-row">
          <label className="field">
            Test {i + 1}: input
            <textarea className="mono" rows={2} maxLength={4000} readOnly={!live} value={t.input} onChange={(e) => change(i, { input: e.target.value })} />
          </label>
          <label className="field">
            Test {i + 1}: should print
            <textarea className="mono" rows={2} maxLength={4000} readOnly={!live} value={t.expected} onChange={(e) => change(i, { expected: e.target.value })} />
          </label>
          {live ? (
            <button type="button" className="quiet" aria-label={`Remove test ${i + 1}`} onClick={() => setTests(tests.filter((_, x) => x !== i))}>
              <Trash2 aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ))}
      {save.error === null ? null : (
        <p className="error" role="alert">
          {failure(save.error)}
        </p>
      )}
      {live ? (
        <div className="row">
          {tests.length < MOST_TESTS ? (
            <button type="button" className="quiet" onClick={() => setTests([...tests, { input: "", expected: "" }])}>
              <Plus aria-hidden="true" />
              Add a test
            </button>
          ) : null}
          <button type="submit" disabled={same || save.isPending || (n > 1 && problem.trim() === "")}>
            {from === null ? "Show the candidate this problem" : n === 1 ? "Save the tests" : "Save the problem"}
          </button>
        </div>
      ) : null}
    </form>
  );
}
