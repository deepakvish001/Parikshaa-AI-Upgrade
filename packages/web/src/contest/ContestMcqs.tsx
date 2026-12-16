import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, CircleCheck, Flag, ListChecks, X } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import type { ContestClient, ContestMcq, McqSheet } from "./client.ts";
import { cx } from "./parts.tsx";
import "./contest-mcqs.css";

/**
 * A contest's MCQs on the attempt's page (lane CB; api contest-mcq.ts): a button at the workspace's foot opens a sheet
 * over the panes, one question at a time with a palette of numbers (answered, marked for review). The question and its
 * options are Markdown: code in fenced blocks, `[[img:N]]` for the N-th picture. An answer is saved as soon as it is
 * chosen, and its marks are never told while the contest runs; once the results are published the right options and
 * the marks are shown. A contest of MCQs alone opens the sheet at once.
 */

const OPTION_LETTERS = "ABCDEFGH";
const reviewKey = (attemptId: string) => `parikshaa.contest.${attemptId}.mcq-review`;

const chosenOf = (answer: string): ReadonlySet<number> => new Set(answer.trim() === "" ? [] : answer.split(",").map(Number));

/** The question's pictures: each `[[img:N]]` where it is written, and (`rest`, the stem) any not named under the text. */
function McqText({ source, images, rest = false }: { readonly source: string; readonly images: ContestMcq["images"]; readonly rest?: boolean }) {
  const named = new Set([...source.matchAll(/\[\[img:(\d+)\]\]/g)].map((m) => Number(m[1])));
  const picture = (n: number, inline: boolean): ReactNode => {
    const image = images[n - 1];
    if (image === undefined) return null;
    const img = <img src={`/api/media/${image.media}`} alt={image.alt} loading="lazy" decoding="async" />;
    return inline ? img : <figure className="ct-mcq-figure">{img}</figure>;
  };
  return (
    <>
      <Markdown source={source} embeds={{ media: (key, inline) => picture(Number(key), inline) }} />
      {rest ? images.map((_, i) => (named.has(i + 1) ? null : <span key={i}>{picture(i + 1, false)}</span>)) : null}
    </>
  );
}

export function McqQuestionView({
  mcq,
  answer,
  disabled,
  onAnswer,
}: {
  readonly mcq: ContestMcq;
  readonly answer: string;
  readonly disabled: boolean;
  readonly onAnswer: (answer: string) => void;
}) {
  const base = useId();
  const chosen = chosenOf(answer);
  const correct = mcq.review === null ? null : new Set(mcq.review.correct);
  const pick = (index: number) => {
    if (disabled) return;
    if (!mcq.multiple) return onAnswer(chosen.has(index) ? "" : String(index));
    const next = new Set(chosen);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    onAnswer([...next].sort((a, b) => a - b).join(","));
  };
  return (
    <fieldset className="ct-mcq-q" aria-describedby={`${base}-rule`}>
      <legend className="ct-mcq-legend">
        Question {mcq.number} <span className="ct-muted">· {mcq.points} mark{mcq.points === 1 ? "" : "s"}{mcq.negativeMarks > 0 ? `, −${mcq.negativeMarks} if wrong` : ""}</span>
      </legend>
      <div className="ct-mcq-stem" data-content>
        <McqText source={mcq.stem} images={mcq.images} rest />
      </div>
      <p id={`${base}-rule`} className="ct-mcq-rule">
        {mcq.multiple ? "Choose every right option." : "Choose one option."}
        {mcq.negativeMarks > 0 ? " A blank answer loses nothing." : ""}
      </p>
      <div className="ct-mcq-opts" role="presentation">
        {mcq.options.map((option, place) => {
          const id = `${base}-o${option.index}`;
          const on = chosen.has(option.index);
          const right = correct?.has(option.index) ?? false;
          return (
            <div key={option.index} className={cx("ct-mcq-opt", on && "ct-on", correct !== null && right && "ct-mcq-right", correct !== null && on && !right && "ct-mcq-wrong")} onClick={() => pick(option.index)}>
              <input
                id={id}
                type={mcq.multiple ? "checkbox" : "radio"}
                name={`${base}-q`}
                checked={on}
                disabled={disabled}
                onChange={() => pick(option.index)}
                onClick={(event) => event.stopPropagation()}
                aria-labelledby={`${id}-t`}
              />
              <span className="ct-mcq-letter" aria-hidden="true">
                {OPTION_LETTERS[place]}
              </span>
              <div id={`${id}-t`} className="ct-mcq-opt-text" data-content>
                <McqText source={option.text} images={mcq.images} />
              </div>
              {correct !== null && right ? <CircleCheck className="ct-mcq-mark" aria-label="Right option" /> : null}
            </div>
          );
        })}
      </div>
      {mcq.review !== null ? (
        <p className="ct-mcq-score">
          You scored {mcq.review.score} of {mcq.points}.
        </p>
      ) : null}
    </fieldset>
  );
}

type SaveState = "saving" | "saved" | "failed";

/** The sheet: one question at a time, a palette, Previous and Next, and Mark for review (kept on this device). */
export function McqSheetView({ sheet, attemptId, disabled, onAnswer, saving, onClose }: {
  readonly sheet: McqSheet;
  readonly attemptId: string;
  readonly disabled: boolean;
  readonly onAnswer: (mcq: ContestMcq, answer: string) => void;
  readonly saving: Readonly<Record<string, SaveState>>;
  readonly onClose?: (() => void) | undefined;
}) {
  const [at, setAt] = useState(0);
  const [marked, setMarked] = useState<ReadonlySet<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(reviewKey(attemptId)) ?? "[]") as string[]);
    } catch {
      return new Set();
    }
  });
  const mark = (id: string) => {
    const next = new Set(marked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setMarked(next);
    try {
      localStorage.setItem(reviewKey(attemptId), JSON.stringify([...next]));
    } catch {
      // A private window: marks last as long as the page.
    }
  };
  const mcqs = sheet.mcqs;
  const mcq = mcqs[Math.min(at, mcqs.length - 1)];
  const answered = mcqs.filter((m) => m.answer !== "").length;
  if (mcq === undefined) return <p className="ct-pad ct-muted">No MCQs in this contest.</p>;
  const state = saving[mcq.id];
  return (
    <section className="ct-mcq-sheet" aria-label="MCQs">
      <header className="ct-mcq-head">
        <h2 className="ct-pane-title">MCQs</h2>
        <span className="ct-muted">
          {answered} of {mcqs.length} answered{sheet.score !== null ? ` · ${sheet.score} of ${sheet.maxScore} marks` : ` · ${sheet.maxScore} marks in all`}
        </span>
        {onClose === undefined ? null : (
          <button type="button" className="ct-icon-btn" aria-label="Back to the problems" title="Back to the problems" onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        )}
      </header>
      <nav className="ct-mcq-palette" aria-label="Questions">
        {mcqs.map((m, i) => (
          <button
            key={m.id}
            type="button"
            className={cx("ct-mcq-num", i === at && "ct-on", m.answer !== "" && "ct-mcq-done", marked.has(m.id) && "ct-mcq-flag")}
            aria-current={i === at ? "true" : undefined}
            aria-label={`Question ${m.number}${m.answer !== "" ? ", answered" : ""}${marked.has(m.id) ? ", marked for review" : ""}`}
            onClick={() => setAt(i)}
          >
            {m.number}
          </button>
        ))}
      </nav>
      <div className="ct-mcq-body">
        <McqQuestionView mcq={mcq} answer={mcq.answer} disabled={disabled || mcq.review !== null} onAnswer={(answer) => onAnswer(mcq, answer)} />
      </div>
      <footer className="ct-mcq-foot">
        <button type="button" className="ct-btn ct-btn-sm" disabled={at === 0} onClick={() => setAt(at - 1)}>
          <ChevronLeft aria-hidden="true" /> Previous
        </button>
        <button type="button" className={cx("ct-btn ct-btn-sm", marked.has(mcq.id) && "ct-on")} aria-pressed={marked.has(mcq.id)} onClick={() => mark(mcq.id)}>
          <Flag aria-hidden="true" /> Mark for review
        </button>
        <span className="ct-mcq-save" role="status">
          {state === "saving" ? "Saving…" : state === "saved" ? "Saved" : state === "failed" ? "Not saved: choose again" : ""}
        </span>
        <button type="button" className="ct-btn ct-btn-sm ct-btn-pri" disabled={at >= mcqs.length - 1} onClick={() => setAt(at + 1)}>
          Next <ChevronRight aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}

/**
 * Answers sent one at a time per question (review fix): while one is in flight only the newest choice waits, and it is
 * sent when that one ends. So a quick "0" then "0,1" can never land in the wrong order and leave a stale answer on the
 * ledger while the page shows the newer one. `done` is told each question's last outcome.
 */
export function answerSender(send: (id: string, answer: string) => Promise<void>, done: (id: string, ok: boolean) => void) {
  const slots = new Map<string, { busy: boolean; next: string | null }>();
  return async (id: string, answer: string): Promise<void> => {
    const slot = slots.get(id) ?? { busy: false, next: null };
    slots.set(id, slot);
    if (slot.busy) {
      slot.next = answer;
      return;
    }
    slot.busy = true;
    let current: string | null = answer;
    let ok = true;
    try {
      while (current !== null) {
        slot.next = null;
        try {
          await send(id, current);
          ok = true;
        } catch (error) {
          ok = false;
          if (!(error instanceof ApiError)) throw error;
        }
        current = slot.next;
      }
    } finally {
      slot.busy = false;
    }
    done(id, ok);
  };
}

/**
 * The workspace's hook (ContestWorkspace.tsx): the button, and the sheet over the panes while it is open. `hidden`:
 * out of full screen, the questions are not shown. `alone`: the contest has no coding problems, so it opens at once.
 */
export function McqDock({ client, attemptId, hidden, alone }: { readonly client: ContestClient; readonly attemptId: string; readonly hidden: boolean; readonly alone: boolean }) {
  const queryClient = useQueryClient();
  const key = ["contest-mcqs", attemptId] as const;
  const query = useQuery({ queryKey: key, queryFn: () => client.mcqs(), refetchInterval: (q) => (q.state.data?.started === false ? 15_000 : false) });
  const [open, setOpen] = useState(alone);
  const [saving, setSaving] = useState<Record<string, SaveState>>({});
  const sender = useRef<ReturnType<typeof answerSender> | null>(null);
  sender.current ??= answerSender(
    async (id, value) => {
      await client.answerMcq(id, value);
    },
    (id, ok) => setSaving((was) => ({ ...was, [id]: ok ? "saved" : "failed" })),
  );
  useEffect(() => {
    if (alone) setOpen(true);
  }, [alone]);
  const sheet = query.data;
  if (sheet === undefined || sheet.maxScore === 0) return null;
  const answer = async (mcq: ContestMcq, next: string) => {
    queryClient.setQueryData<McqSheet>(key, (was) => (was === undefined ? was : { ...was, mcqs: was.mcqs.map((m) => (m.id === mcq.id ? { ...m, answer: next } : m)) }));
    setSaving((was) => ({ ...was, [mcq.id]: "saving" }));
    await sender.current?.(mcq.id, next);
  };
  const answered = sheet.mcqs.filter((m) => m.answer !== "").length;
  return (
    <>
      {open ? null : (
        <button type="button" className="ct-btn ct-btn-sm ct-mcq-launch" onClick={() => setOpen(true)} disabled={!sheet.started}>
          <ListChecks aria-hidden="true" /> MCQs {sheet.started ? `${answered}/${sheet.mcqs.length}` : "open at the start"}
        </button>
      )}
      {open && sheet.started ? (
        <div className="ct-mcq-layer">
          {hidden ? (
            <p className="ct-pad ct-muted">The questions are hidden while you are out of full screen.</p>
          ) : (
            <McqSheetView sheet={sheet} attemptId={attemptId} disabled={false} saving={saving} onAnswer={(m, a) => void answer(m, a)} onClose={alone ? undefined : () => setOpen(false)} />
          )}
        </div>
      ) : null}
    </>
  );
}
