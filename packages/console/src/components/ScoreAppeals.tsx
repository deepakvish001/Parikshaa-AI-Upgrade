import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Scale } from "lucide-react";
import type { ShownCodeQuestion } from "@parikshaa/core/code-questions";
import type { ProofCheckView } from "@parikshaa/core/proof";
import type { ConsoleClient } from "../api.ts";
import { shortDate } from "../learn-badges-api.ts";
import { Gate } from "./content-kit.tsx";
import { Read, ReasonForm, useSave } from "./engage-kit.tsx";
import { EmptyState } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * Appeals of the Pramaan Score's re-checks (`community:moderate`; api learn-proof-routes.ts): the learner's words, the
 * questions as they were asked and what was answered, and a person's answer, which is final. Agreed with, the learner's
 * solve is Verified again and a new row gives its points back; the old row stays.
 */
interface Appeal {
  readonly id: string;
  readonly learner: { readonly id: string; readonly name: string };
  readonly body: string;
  readonly filedAt: string;
  readonly outcome: "upheld" | "declined" | null;
  readonly reason: string | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly row: { readonly change: number; readonly before: number; readonly after: number; readonly at: string; readonly title: string };
}
type Check = ProofCheckView<ShownCodeQuestion>;

const AT = "/practice-admin/proof-appeals";
const list = async (client: ConsoleClient, state: string) => (await client.request<{ appeals: readonly Appeal[] }>(`${AT}?state=${state}`)).appeals;
const points = (change: number) => (change === 0 ? "no points" : `${Math.abs(change)} ${Math.abs(change) === 1 ? "point" : "points"}`);

export function ScoreAppeals({ client, can }: LaneTabProps) {
  const id = useId();
  const moderate = can.desk?.moderate ?? "no";
  const [state, setState] = useState<"waiting" | "answered">("waiting");
  const [open, setOpen] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const query = useQuery({ queryKey: ["engage", "proof-appeals", state], queryFn: () => list(client, state), enabled: moderate === "yes" });
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Score appeals</h2>
      <p className="notice">A learner whose re-check was not passed may ask a person to look. Your answer is final, and they read your reason.</p>
      {moderate !== "yes" ? (
        <Gate allowed={moderate} needs="a moderator or the owner" className="la-fit">
          Open appeals
        </Gate>
      ) : open !== null ? (
        <One
          client={client}
          id={open}
          onClose={(words) => {
            setOpen(null);
            setSaid(words);
          }}
        />
      ) : (
        <div className="la-stack">
          <div className="row" role="group" aria-label="Appeals to show">
            {(["waiting", "answered"] as const).map((s) => (
              <button key={s} type="button" className={s === state ? undefined : "secondary"} aria-pressed={s === state} onClick={() => setState(s)}>
                {s === "waiting" ? "Waiting" : "Answered"}
              </button>
            ))}
          </div>
          <p role="status" className="la-said">
            {said}
          </p>
          <Read query={query} label="appeals">
            {(appeals) =>
              appeals.length === 0 ? (
                <EmptyState icon={Scale} compact>
                  {state === "waiting" ? "No appeal is waiting." : "None has been answered yet."}
                </EmptyState>
              ) : (
                <ul className="la-rows">
                  {appeals.map((a) => (
                    <li key={a.id}>
                      <div className="grow">
                        <strong>{a.row.title}</strong> {a.outcome === null ? null : <span className="pill">{a.outcome === "upheld" ? "Agreed with" : "Not agreed with"}</span>}
                        <p className="notice">
                          {a.learner.name} · lost {points(a.row.change)} · {shortDate(a.filedAt)}
                        </p>
                      </div>
                      <button type="button" className="secondary" aria-label={`Open ${a.learner.name}'s appeal about ${a.row.title}`} onClick={() => setOpen(a.id)}>
                        Open
                      </button>
                    </li>
                  ))}
                </ul>
              )
            }
          </Read>
        </div>
      )}
    </section>
  );
}

function One({ client, id, onClose }: { readonly client: ConsoleClient; readonly id: string; readonly onClose: (said: string) => void }) {
  const query = useQuery({ queryKey: ["engage", "proof-appeal", id], queryFn: () => client.request<{ appeal: Appeal; check: Check | null }>(`${AT}/${encodeURIComponent(id)}`) });
  const [answering, setAnswering] = useState<boolean | null>(null);
  const { save, problems } = useSave((v: { upheld: boolean; reason: string }) => client.request<null>(`${AT}/${encodeURIComponent(id)}`, { method: "POST", body: JSON.stringify(v) }).then(() => (v.upheld ? "The points are back, and the learner reads why." : "The learner reads why.")), onClose);
  return (
    <div className="la-stack">
      <button type="button" className="quiet la-fit" onClick={() => onClose("")}>
        ← All appeals
      </button>
      <Read query={query} label="appeal">
        {({ appeal: a, check }) => (
          <>
            <h3>
              {a.learner.name}: {a.row.title}
            </h3>
            <dl className="la-facts">
              <dt>What it did</dt>
              <dd>
                {`${a.row.before} → ${a.row.after}`}, {shortDate(a.row.at)}
              </dd>
              <dt>They say</dt>
              <dd>{a.body}</dd>
              {a.outcome === null ? null : (
                <>
                  <dt>Answered</dt>
                  <dd>{`${a.outcome === "upheld" ? "Agreed with" : "Not agreed with"} by ${a.decidedBy ?? ""}: ${a.reason ?? ""}`}</dd>
                </>
              )}
            </dl>
            {check === null ? null : <Questions check={check} />}
            {a.outcome !== null ? null : answering === null ? (
              <div className="row">
                <button type="button" onClick={() => setAnswering(true)}>
                  Agree and give it back
                </button>
                <button type="button" className="secondary" onClick={() => setAnswering(false)}>
                  Do not agree
                </button>
              </div>
            ) : (
              <ReasonForm
                title={answering ? "Give the points back" : "Leave it as it is"}
                action={answering ? "Give them back" : "Send the answer"}
                busy={save.isPending}
                problems={problems}
                onCancel={() => setAnswering(null)}
                onSubmit={(reason) => save.mutate({ upheld: answering, reason })}
              />
            )}
          </>
        )}
      </Read>
    </div>
  );
}

const ASKS: Readonly<Record<ShownCodeQuestion["kind"], (q: ShownCodeQuestion) => string>> = {
  output: () => "What does the code give on this input?",
  change: (q) => `Line ${q.line} changed from "${q.change?.from ?? ""}" to "${q.change?.to ?? ""}": on which input does the answer change?`,
  value: (q) => `What is "${q.variable ?? ""}" once the loop on line ${q.line} has ended?`,
};
function Questions({ check }: { readonly check: Check }) {
  const word = (q: ShownCodeQuestion, values: readonly string[] | null) => (values === null || values.every((v) => v.trim() === "") ? "No answer" : (q.kind === "change" ? values.map((v) => q.inputs[Number(v)] ?? v) : values).join("\n"));
  return (
    <>
      {check.questions.map((q, i) => (
        <dl key={i} className="la-facts">
          <dt>Question</dt>
          <dd>{ASKS[q.kind](q)}</dd>
          <dt>{q.inputs.length === 1 ? "Input" : "Inputs"}</dt>
          <dd>
            <pre tabIndex={0}>{q.inputs.join("\n\n")}</pre>
          </dd>
          <dt>They answered</dt>
          <dd>
            <pre tabIndex={0}>{check.result?.late === true ? "The time ran out" : word(q, check.result?.answers[i]?.given ?? null)}</pre>
          </dd>
          <dt>The code gives</dt>
          <dd>
            <pre tabIndex={0}>{word(q, check.result?.answers[i]?.answer ?? null)}</pre>
          </dd>
        </dl>
      ))}
      {check.code === null ? null : (
        <details>
          <summary>The code it is about</summary>
          <pre tabIndex={0}>{check.code.source}</pre>
        </details>
      )}
    </>
  );
}
