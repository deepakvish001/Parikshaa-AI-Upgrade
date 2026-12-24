import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import type { CandidateQuestion } from "@parikshaa/core/browser";
import { PlannerApi, useSprintQuiz, type SprintQuizResult, type SprintQuizView } from "./api-planner.ts";
import { ChoiceField } from "./choice.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ChevronLeft, plural, saidBy } from "./planner-parts.tsx";
import { screenOn } from "./screen-on.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import { RichText } from "./visuals.tsx";
import "./planner-pages.css";

/**
 * A sprint's quiz (`plan/quiz/<n>`): the sprint's own questions, handed in together, then the score, each right
 * answer and why. Offered on the sprint's closing card and never asked for: the next sprint does not wait for it.
 */
export function SprintQuiz({ n }: { readonly n: number }) {
  const quiz = useSprintQuiz(n);
  const online = useOnline();
  const back = (
    <ScreenLink to={`plan/sprints/${n}`} className="lc-link">
      <ChevronLeft aria-hidden="true" />
      Back to Sprint {n}
    </ScreenLink>
  );
  const body = () => {
    if (waitingForNetwork(quiz)) return <Offline waiting />;
    if (quiz.isPending) return <Loading shape="list" />;
    if (quiz.isError) {
      return isNotFound(quiz.error) ? <Empty title="There is no quiz here" body="This sprint is not in your plan, or sprint quizzes are off." /> : <Failed error={quiz.error} onRetry={() => void quiz.refetch()} retrying={quiz.isFetching} />;
    }
    if (!quiz.data.open) return <Empty title="Not open yet" body="The quiz opens when this sprint's tasks are done, or its days are over." />;
    if (quiz.data.questions.length === 0) return <Empty title="No quiz for this sprint" body="Nothing in this sprint can be checked at once. Go on with your plan." />;
    return <Sitting key={n} n={n} quiz={quiz.data} offline={!online} />;
  };
  return (
    <div className="lc-page">
      {online ? null : <Offline />}
      <header className="lc-head">
        <div className="lc-head-main">
          {back}
          <h1 className="ln-page-h1">Sprint {n} quiz</h1>
          {quiz.data === undefined || !quiz.data.open || quiz.data.questions.length === 0 ? null : (
            <p className="lc-sub">
              {plural(quiz.data.count, "question")} from this sprint. {quiz.data.passPercent}% passes. You can skip it: your plan goes on either way.
            </p>
          )}
        </div>
      </header>
      {body()}
    </div>
  );
}

function Sitting({ n, quiz, offline }: { readonly n: number; readonly quiz: SprintQuizView; readonly offline: boolean }) {
  const { site } = useLearn();
  const { client } = useLearnData();
  const { textLang } = useTextLang();
  const config = useSettings();
  const queryClient = useQueryClient();
  const [answers, setAnswers] = useState<Readonly<Record<string, string>>>({});
  const [result, setResult] = useState<SprintQuizResult | null>(null);
  const score = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLFormElement>(null);
  const hand = useMutation({
    mutationFn: () => new PlannerApi(client).takeSprintQuiz(n, answers, textLang),
    onSuccess: async (answer) => {
      setResult(answer);
      // Coins, what is due for revision and the sprint's card.
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  useEffect(() => {
    if (result !== null) score.current?.focus();
  }, [result]);
  const given = quiz.questions.filter((q) => (answers[q.slug] ?? "").trim() !== "").length;
  const left = quiz.questions.length - given;
  const best = quiz.sittings.reduce<SprintQuizView["sittings"][number] | null>((a, b) => (a === null || b.score * a.total > a.score * b.total ? b : a), null);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (result === null) hand.mutate();
  };
  const again = () => {
    setAnswers({});
    setResult(null);
    hand.reset();
    top.current?.scrollIntoView?.({ block: "start" });
    top.current?.focus({ preventScroll: true });
  };
  return (
    <>
      {result === null ? (
        best === null ? null : (
          <p className="ln-faint">
            Your best so far: {best.score} of {best.total}
            {best.passed ? ", passed." : "."}
          </p>
        )
      ) : (
        <section className="ln-card lc-quiz-score" aria-labelledby="lc-quiz-h">
          <h2 className="ln-h3" id="lc-quiz-h" ref={score} tabIndex={-1}>
            {result.passed ? "Passed" : "Not passed yet"}: {result.score} of {result.total} right
          </h2>
          <p className="ln-faint">
            {result.revise === 0
              ? "Every answer was right."
              : `${result.revise === 1 ? "The question you missed is" : `The ${result.revise} questions you missed are`} due for revision today.`}
            {result.reward.coins > 0 ? ` You earned ${plural(result.reward.coins, "coin")}.` : ""}
          </p>
          <div className="lc-note-acts">
            <ScreenLink to="plan" className="ln-btn ln-btn-pri">
              Go on with your plan
            </ScreenLink>
            {result.revise > 0 && screenOn(config, "revision") ? (
              <ScreenLink to="revision" className="ln-btn">
                Open revision
              </ScreenLink>
            ) : null}
            <button type="button" className="ln-btn" onClick={again}>
              Try again
            </button>
          </div>
        </section>
      )}
      <form className="lc-quiz" onSubmit={submit} ref={top} tabIndex={-1} aria-label={`Sprint ${n} quiz`}>
        <ol className="lc-quiz-list">
          {quiz.questions.map((q, i) => {
            const checked = result?.results.find((r) => r.slug === q.slug);
            const value = answers[q.slug] ?? "";
            return (
              <li key={q.slug} className="ln-card lc-quiz-q">
                <h2 className="ln-eyebrow">
                  Question {i + 1} of {quiz.questions.length}
                </h2>
                <div className="ln-md" data-content lang={langOf(q.textLanguage)}>
                  <RichText source={q.question.stem} />
                </div>
                <ChoiceField
                  question={q.question as CandidateQuestion}
                  value={value}
                  onChange={(next) => setAnswers((was) => ({ ...was, [q.slug]: next }))}
                  label={`Your answer to question ${i + 1}`}
                  checked={checked === undefined ? null : { answer: value, right: checked.right }}
                  disabled={result !== null || hand.isPending}
                />
                {checked === undefined ? null : (
                  <div className={`lc-quiz-out ${checked.right ? "lc-quiz-right" : "lc-quiz-wrong"}`}>
                    <p>
                      <b>{checked.right ? "Right." : value.trim() === "" ? "Not answered." : "Not right."}</b>{" "}
                      {checked.right ? null : (
                        <>
                          The answer is{" "}
                          <span data-content lang={langOf(q.textLanguage)}>
                            {checked.answer}
                          </span>
                          .
                        </>
                      )}
                    </p>
                    {checked.explanation.trim() === "" ? null : (
                      <div className="ln-md" data-content lang={langOf(q.textLanguage)}>
                        <RichText source={checked.explanation} />
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        {result !== null ? null : (
          <div className="lc-quiz-foot">
            {hand.isError ? (
              <p className="ln-notice ln-notice-error" role="alert">
                {saidBy(hand.error)}
              </p>
            ) : null}
            <p className="ln-faint" role="status">
              {hand.isPending ? "Checking your answers…" : left === 0 ? "Every question is answered." : `${plural(left, "question")} not answered yet.`}
            </p>
            <div className="lc-note-acts">
              <button type="submit" className="ln-btn ln-btn-pri" disabled={given === 0 || hand.isPending || offline}>
                Hand in
              </button>
              <ScreenLink to="plan" className="ln-btn">
                Skip the quiz
              </ScreenLink>
            </div>
          </div>
        )}
      </form>
    </>
  );
}
