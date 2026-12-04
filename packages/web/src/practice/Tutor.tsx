import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Lightbulb, MessageCircleQuestion, MessagesSquare, ScanSearch, Sparkles, Trash2 } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import { usePreferences } from "../i18n.tsx";
import type { PracticeClient, TutorAnswer } from "./client.ts";
import { usePrepText } from "./prep-text.ts";

/**
 * Sahayak, the tutor (ROADMAP §16), beside a problem or under a lesson: the
 * hint ladder a rung at a time, a review of the latest submission, and doubts.
 * Each answer costs credits, shown on its button before it is asked.
 *
 * While the AI is "Coming soon in paid plan" (the API's `GET /plus` says `ai:
 * "soon"`; tracker row 142t), the API refuses every ask of the model with 403
 * coming_soon. Then the tutor shows that, with no credit balance, price or
 * way to buy: what it said before stays to read and delete, and the author's
 * own first hint, which costs nothing, is still given.
 */

const reply = (language: string): "en" | "hi" => (language === "hi" ? "hi" : "en");

/**
 * Whether the AI is coming soon on this site: true only when the API says so. An API from before the field, or a
 * failed read, leaves the tutor as it was (the API's own 403 then says why an ask was refused). null while it is read.
 */
export function useAiSoon(client: PracticeClient, site: string): boolean | null {
  const plus = useQuery({ queryKey: ["practice", site, "prep", "plus", "ai"], queryFn: () => client.plus(), staleTime: 5 * 60_000, retry: false });
  return plus.isPending ? null : plus.data?.ai === "soon";
}

/** In place of the AI's buttons while it comes with the paid plan. */
function Soon() {
  const p = usePrepText();
  return (
    <div className="notice tutor-soon" role="note">
      <p>
        <Sparkles aria-hidden="true" /> <strong>{p("tutor.soon")}</strong>
      </p>
      <p>{p("tutor.soonBody")}</p>
    </div>
  );
}

function Failure({ error, onCredits }: { readonly error: unknown; readonly onCredits: () => void }) {
  const p = usePrepText();
  if (!(error instanceof ApiError)) return <p className="error">{p("common.failed")}</p>;
  const message = typeof error.detail["message"] === "string" ? error.detail["message"] : p("common.failed");
  return (
    <p className="error" role="alert">
      {message}{" "}
      {error.code === "no_credits" ? (
        <button type="button" className="link-button" onClick={onCredits}>
          {p("tutor.buyCredits")}
        </button>
      ) : null}
    </p>
  );
}

const LABELS = { review: "tutor.reviewLabel", notes: "tutor.notesLabel", doubt: "tutor.doubtLabel", followup: "tutor.followupLabel", followup_reply: "tutor.replyLabel" } as const;

/** The interviewer's two follow-up questions, each with a box to answer it in. */
function FollowupQuestions({ questions, onReply, busy }: { readonly questions: readonly string[]; readonly onReply: (index: number, answer: string) => void; readonly busy: boolean }) {
  const p = usePrepText();
  const [drafts, setDrafts] = useState<readonly string[]>(questions.map(() => ""));
  return (
    <ol className="followups">
      {questions.map((q, i) => (
        <li key={i}>
          <p>{q}</p>
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if ((drafts[i] ?? "").trim().length >= 3) onReply(i, drafts[i]!.trim());
            }}
          >
            <label className="visually-hidden" htmlFor={`followup-${i}`}>
              {p("tutor.followupAnswer", { n: i + 1 })}
            </label>
            <textarea id={`followup-${i}`} rows={3} maxLength={4000} value={drafts[i] ?? ""} placeholder={p("tutor.followupPlaceholder")} onChange={(e) => setDrafts(drafts.map((d, j) => (j === i ? e.target.value : d)))} />
            <button type="submit" className="secondary" disabled={busy || (drafts[i] ?? "").trim().length < 3}>
              {p("tutor.followupSend", { n: i + 1 })}
            </button>
          </form>
        </li>
      ))}
    </ol>
  );
}

function Answer({ entry, onReply, busy = false }: { readonly entry: TutorAnswer & { readonly question?: string }; readonly onReply?: (index: number, answer: string) => void; readonly busy?: boolean }) {
  const p = usePrepText();
  const label = entry.mode === "hint" ? p("tutor.hintLabel", { n: entry.hintLevel ?? 0 }) : p(LABELS[entry.mode]);
  const questions = entry.mode === "followup" && Array.isArray(entry.data?.["questions"]) ? (entry.data["questions"] as string[]) : null;
  return (
    <article className="tutor-answer">
      <h3>
        {entry.mode === "hint" ? <Lightbulb aria-hidden="true" /> : entry.mode === "review" ? <ScanSearch aria-hidden="true" /> : <MessageCircleQuestion aria-hidden="true" />} {label}
      </h3>
      {entry.question === undefined || entry.question === "" ? null : <blockquote>{entry.question}</blockquote>}
      {questions !== null && onReply !== undefined ? <FollowupQuestions questions={questions} onReply={onReply} busy={busy} /> : <Markdown source={entry.answer} />}
    </article>
  );
}

/** The tutor for a problem: its history, the next hint, a review, and a doubt. */
export function TutorPanel({
  client,
  site,
  slug,
  code,
  onCredits,
}: {
  readonly client: PracticeClient;
  readonly site: string;
  readonly slug: string;
  /** The learner's code as it stands, for a hint that can see it. */
  readonly code: { readonly language: string; readonly source: string } | null;
  readonly onCredits: () => void;
}) {
  const p = usePrepText();
  const { language } = usePreferences();
  const queryClient = useQueryClient();
  const key = ["practice", site, "prep", "tutor", slug];
  const history = useQuery({ queryKey: key, queryFn: () => client.tutor(slug) });
  const soon = useAiSoon(client, site);
  const credits = useQuery({ queryKey: ["practice", site, "prep", "credits"], queryFn: () => client.credits(), enabled: soon === false });
  const [question, setQuestion] = useState("");
  const done = () => {
    void queryClient.invalidateQueries({ queryKey: key });
    void queryClient.invalidateQueries({ queryKey: ["practice", site, "prep", "credits"] });
  };
  const hint = useMutation({ mutationFn: () => client.hint(slug, reply(language), code ?? undefined), onSuccess: done });
  const review = useMutation({ mutationFn: () => client.review(slug, reply(language)), onSuccess: done });
  const doubt = useMutation({
    mutationFn: () => client.doubt({ problem: slug }, question.trim(), reply(language)),
    onSuccess: () => {
      setQuestion("");
      done();
    },
  });
  const followups = useMutation({ mutationFn: () => client.followups(slug, reply(language)), onSuccess: done });
  const answerFollowup = useMutation({
    mutationFn: (r: { id: string; index: number; answer: string }) => client.replyToFollowup(slug, r.id, r.index, r.answer, reply(language)),
    onSuccess: done,
  });
  const forget = useMutation({ mutationFn: () => client.forgetTutor(slug), onSuccess: done });
  const busy = hint.isPending || review.isPending || doubt.isPending || followups.isPending || answerFollowup.isPending;
  const error = hint.error ?? review.error ?? doubt.error ?? followups.error ?? answerFollowup.error;

  if (history.isError && history.error instanceof ApiError && history.error.status === 503) return <p className="notice">{p("tutor.off")}</p>;
  const h = history.data;
  const next = h?.nextHint ?? null;
  // The next hint needs the AI: the API says so, or the AI is coming soon and it is not the author's own (free) hint 1.
  const hintSoon = next !== null && (next.soon === true || (soon === true && !(next.level === 1 && next.credits === 0)));
  // Nothing that asks the AI is offered until the site has said whether it is open.
  const asks = h !== undefined && soon === false;

  return (
    <div className="tutor">
      <div className="tutor-head">
        <p className="notice">
          <Sparkles aria-hidden="true" /> {p("tutor.intro")}
        </p>
        {soon !== false || credits.data === undefined ? null : (
          <button type="button" className="link-button" onClick={onCredits}>
            {p("credits.balance", { n: credits.data.balance })}
          </button>
        )}
      </div>
      {(h?.entries ?? []).map((entry) => (
        <Answer key={entry.id} entry={entry} busy={busy} {...(soon === false ? { onReply: (index: number, answer: string) => answerFollowup.mutate({ id: entry.id, index, answer }) } : {})} />
      ))}
      {busy ? (
        <p className="notice" role="status">
          {p("tutor.thinking")}
        </p>
      ) : null}
      {error === null ? null : <Failure error={error} onCredits={onCredits} />}
      {soon === true ? <Soon /> : null}
      <div className="tutor-actions">
        {h === undefined || soon === null ? null : next === null ? (
          <p className="notice">{p("tutor.allHints")}</p>
        ) : hintSoon ? null : next.available ? (
          <button type="button" className="secondary" disabled={busy} onClick={() => hint.mutate()}>
            <Lightbulb aria-hidden="true" /> {next.level === 4 ? p("tutor.solution", { credits: next.credits }) : next.credits === 0 ? p("tutor.hintFree", { n: next.level }) : p("tutor.hint", { n: next.level, credits: next.credits })}
          </button>
        ) : (
          <p className="notice">{p("tutor.solutionLocked", { n: h.failures })}</p>
        )}
        {!asks ? null : (
          <button type="button" className="secondary" disabled={busy} onClick={() => review.mutate()}>
            <ScanSearch aria-hidden="true" /> {p("tutor.review", { credits: h.costs.review })}
          </button>
        )}
        {!asks || h.costs.followup === undefined ? null : (
          <button type="button" className="secondary" disabled={busy} onClick={() => followups.mutate()}>
            <MessagesSquare aria-hidden="true" /> {p("tutor.followups", { credits: h.costs.followup })}
          </button>
        )}
      </div>
      {soon !== false ? null : (
        <form
          className="tutor-ask"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (question.trim().length >= 3) doubt.mutate();
          }}
        >
          <label htmlFor={`doubt-${slug}`}>{p("tutor.ask")}</label>
          <textarea id={`doubt-${slug}`} rows={3} maxLength={2000} value={question} placeholder={p("tutor.askPlaceholder")} onChange={(e) => setQuestion(e.target.value)} />
          <button type="submit" disabled={busy || question.trim().length < 3}>
            {p("tutor.send", { credits: h?.costs.doubt ?? 15 })}
          </button>
        </form>
      )}
      {(h?.entries.length ?? 0) === 0 ? null : (
        <>
          <button type="button" className="quiet small" onClick={() => forget.mutate()} disabled={forget.isPending}>
            <Trash2 aria-hidden="true" /> {p("tutor.forget")}
          </button>
          <p className="notice small">{p("tutor.kept")}</p>
        </>
      )}
    </div>
  );
}

/** A doubt about a lesson; while the AI is coming soon, only that it is. */
export function LessonDoubt({ client, site, lesson, onCredits }: { readonly client: PracticeClient; readonly site: string; readonly lesson: string; readonly onCredits: () => void }) {
  const p = usePrepText();
  const { language } = usePreferences();
  const soon = useAiSoon(client, site);
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState<(TutorAnswer & { question: string })[]>([]);
  const ask = useMutation({
    mutationFn: (q: string) => client.doubt({ lesson }, q, reply(language)),
    onSuccess: (a, q) => {
      setAnswers([...answers, { ...a, question: q }]);
      setQuestion("");
    },
  });
  return (
    <section className="card tutor" aria-labelledby={`lesson-doubt-${lesson}`}>
      <h2 id={`lesson-doubt-${lesson}`}>
        <Sparkles aria-hidden="true" /> {p("tutor.tab")}: {p("tutor.ask")}
      </h2>
      {answers.map((a) => (
        <Answer key={a.id} entry={a} />
      ))}
      {ask.isPending ? <p className="notice">{p("tutor.thinking")}</p> : null}
      {ask.isError ? <Failure error={ask.error} onCredits={onCredits} /> : null}
      {soon === true ? <Soon /> : null}
      {soon !== false ? null : (
        <form
          className="tutor-ask"
          onSubmit={(e) => {
            e.preventDefault();
            if (question.trim().length >= 3) ask.mutate(question.trim());
          }}
        >
          <label htmlFor={`lesson-q-${lesson}`} className="visually-hidden">
            {p("tutor.ask")}
          </label>
          <textarea id={`lesson-q-${lesson}`} rows={2} maxLength={2000} value={question} placeholder={p("tutor.askPlaceholder")} onChange={(e) => setQuestion(e.target.value)} />
          <button type="submit" disabled={ask.isPending || question.trim().length < 3}>
            {p("tutor.send", { credits: 15 })}
          </button>
        </form>
      )}
    </section>
  );
}
