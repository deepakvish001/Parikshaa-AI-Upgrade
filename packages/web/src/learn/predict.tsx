import { useId, useMemo, useState } from "react";
import type { CandidateQuestion } from "@parikshaa/core/browser";
import type { Problem } from "../practice/client.ts";
import { ChoiceField, letterOf } from "./choice.tsx";
import { Failed, useOnline, usePredict } from "./data.tsx";
import { Target } from "./icons.tsx";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import { RichText } from "./visuals.tsx";

/**
 * "Predict the output" (TP1 L4b, #45): before any code, the learner picks what a correct program prints for one input,
 * out of four. The problem's view carries the input and the options, never the answer: `POST …/predict` checks the
 * choice and only then says which one is right and why (it records nothing). Never during a contest (the API sends
 * none then, and this says nothing either). The options are choice.tsx's radio cards, as a lesson's quick check.
 */

export const PREDICT = {
  title: "Predict the output",
  body: "Before you write code: what does a correct program print for this input?",
  input: "Input",
  choices: "What it prints",
  check: "Check",
  checking: "Checking…",
  right: "Right.",
  wrong: "Not quite.",
  answer: "The answer is {letter}.",
} as const;

type PredictView = NonNullable<Problem["predict"]>;

export function Predict({ problem }: { readonly problem: Problem }) {
  if (problem.predict === undefined || problem.predict === null || problem.contest !== null) return null;
  return <PredictBlock slug={problem.slug} predict={problem.predict} lang={langOf(problem.textLanguage)} />;
}

function PredictBlock({ slug, predict, lang }: { readonly slug: string; readonly predict: PredictView; readonly lang: string }) {
  const id = useId();
  const online = useOnline();
  const check = usePredict(slug);
  const [value, setValue] = useState("");
  // The options as a one-answer choice question, so the radio cards are the ones every other choice uses.
  const question = useMemo(
    () => ({ id: `predict-${slug}`, kind: "mcq", stem: "", options: predict.options, multiple: false, maxScore: 1, translations: {}, images: [], passage: null }) as unknown as CandidateQuestion,
    [slug, predict.options],
  );
  const result = check.data;
  const choose = (next: string) => {
    setValue(next);
    if (check.isError) check.reset();
  };
  return (
    <section className="lw-predict" aria-labelledby={`${id}-h`}>
      <h3 className="lw-part-h" id={`${id}-h`}>
        <Target aria-hidden="true" />
        {PREDICT.title}
      </h3>
      <p className="ln-faint lw-small">{PREDICT.body}</p>
      <div className="lw-block">
        <span className="ln-eyebrow">{PREDICT.input}</span>
        <pre tabIndex={0} aria-label={PREDICT.input} data-content lang={lang}>
          {predict.input}
        </pre>
      </div>
      <div data-content lang={lang}>
        <ChoiceField
          question={question}
          value={value}
          onChange={choose}
          label={PREDICT.choices}
          disabled={result !== undefined}
          checked={result === undefined ? null : { answer: String(check.variables ?? ""), right: result.correct }}
        />
      </div>
      {result === undefined ? (
        <button type="button" className="ln-btn ln-btn-sm lw-predict-go" disabled={value === "" || check.isPending || !online} onClick={() => check.mutate(Number(value))}>
          {check.isPending ? PREDICT.checking : PREDICT.check}
        </button>
      ) : (
        <div className={`lw-predict-out ${result.correct ? "lw-ok" : "lw-bad"}`} role="status">
          <p className="lw-v-title">
            {result.correct ? PREDICT.right : PREDICT.wrong} {fill(PREDICT.answer, { letter: letterOf(result.answer) })}
          </p>
          {result.why.trim() === "" ? null : (
            <div className="ln-md" data-content lang={lang}>
              <RichText source={result.why} />
            </div>
          )}
        </div>
      )}
      {check.isError ? <Failed error={check.error} onRetry={() => check.mutate(Number(value))} headingLevel={3} /> : null}
    </section>
  );
}
