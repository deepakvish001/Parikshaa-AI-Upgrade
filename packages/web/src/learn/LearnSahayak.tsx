import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import type { LessonTutorHistory, Problem, TutorAnswer, TutorCosts, TutorHistory } from "../practice/client.ts";
import { ScreenLink, useLearn, type SahayakAbout } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useAiSoon, useCredits, useLearnData, useLearnQuery, useLessonTutor, useOnline, usePlus, useSubmissions, useTutor } from "./data.tsx";
import { ArrowRight, ArrowUp, BookOpen, CodeXml, Lightbulb, Lock, MessagesSquare, ScanSearch, Sparkles } from "./icons.tsx";
import { art } from "./page-head.tsx";
import { screenOn, useShownConfig } from "./screen-on.ts";
import type { Tri } from "./screens.ts";
import { A, AI, fill } from "./text.ts";
import "./learn-sahayak.css";

/**
 * Sahayak's panel (tracker row 140, K2-6; the mock's `SahayakPanel`,
 * docs/learn/mock-v3/app/src/ui/sahayak.tsx), in the shell's pane (a sheet
 * on a phone) and in the workspace's third pane, on the tutor the practice
 * site's API already has:
 *
 * - about a problem: what Sahayak said (`GET …/problems/<p>/tutor`), the next
 *   hint with its cost, a review of the learner's last submission (the
 *   server reads it; which hidden test failed is never said), a doubt, and
 *   once it is solved an interviewer's two follow-up questions (each answered
 *   here) and a draft of the learner's note;
 * - about a lesson: what Sahayak said (`GET …/lessons/<l>/tutor`), a doubt
 *   and a note draft; a lesson behind Plus is not read to Sahayak without it;
 * - the learner's credits (`GET /credits`), each ask's cost on its button,
 *   and the refusals the API makes: credits short, Plus, a contest running,
 *   too many questions in one sitting, Sahayak off on the site or out of reach.
 *
 * While AI comes with the paid plan (owner, 3 Dec 2026; tracker row 142t;
 * `useAiSoon`), the panel is one card, signed in or out: "Coming soon in paid
 * plan", what Sahayak will do, and that every course, lesson, problem and
 * editorial is free now. It reads nothing and asks nothing of the tutor, and
 * shows no credits and no way to buy them. All below is for when the API says
 * AI is on.
 *
 * The API answers in one piece (no streaming); Learn asks for English. Every
 * answer is drawn by the brand's Markdown renderer as elements (never HTML;
 * code as text; links only http(s)). A draft note is the learner's to add to
 * their note: Sahayak saves nothing itself. Not here (no backend yet, Kadam
 * 3/5): a chat about nothing in particular, Build mode's diffs, answers that
 * arrive as they are written, thumbs up/down, a Hinglish answer.
 */

export const LS = {
  credits: ["{n} credits left"],
  getCredits: ["Get credits"],
  aboutProblem: ["On: {title}"],
  aboutLesson: ["On: {title}"],
  talk: ["Conversation with Sahayak"],
  learnMode: ["Hints and questions, not the full solution. The last hint, the worked solution, opens after 3 wrong submissions."],
  lessonMode: ["Ask anything about this lesson: Sahayak reads it with your question."],
  wrong: ["Sahayak can be wrong. Run your code to check."],
  lessonWrong: ["Sahayak can be wrong. Check it against the lesson."],
  ask: ["Ask Sahayak"],
  askProblem: ["Ask about this problem…"],
  askLesson: ["Ask about this lesson…"],
  send: ["Ask · {n} credits"],
  thinking: ["Sahayak is thinking…"],
  you: ["You"],
  hey: ["What are you stuck on?"],
  empty: ["Nothing asked here yet. Every ask shows its cost before you spend."],
  hintN: ["Hint {n}"],
  review: ["Review of your last submission"],
  doubt: ["Answer"],
  notes: ["A draft of your note"],
  followup: ["An interviewer's next questions"],
  followupReply: ["How an interviewer takes your answer"],
  cost: ["{n} credits"],
  free: ["free"],
  actions: ["Ask for"],
  actHint: ["Hint {n} · {cost}"],
  actSolution: ["Worked solution · {cost}"],
  actReview: ["Review my last submission · {cost}"],
  actFollowups: ["Interview follow-ups · {cost}"],
  actNotes: ["Draft my note · {cost}"],
  hintsDone: ["Every hint is open."],
  solutionLater: ["The worked solution opens after {n} wrong submissions ({done} so far)."],
  needSubmit: ["A review reads your last submission: submit once first."],
  needSolve: ["Once you solve it: an interviewer's follow-ups and a draft of your note."],
  accepted: ["Accepted"],
  whyTitle: ["Why did it fail?"],
  whyLast: ["Your last submission: {verdict} · {passed} of {total} tests"],
  whyBody: ["Sahayak reads your last submission and says what holds and what is missing. Which hidden test failed, it never says."],
  whyNoCode: ["This question is not code, so there is no review of it: ask Sahayak below why your answer is not right."],
  whyNone: ["Nothing submitted yet: ask a doubt or open a hint."],
  replyTo: ["Your answer to question {n}"],
  replySend: ["Send · {n} credits"],
  toNote: ["Add to my note"],
  toNoteDone: ["Added to your note."],
  forget: ["Delete this conversation"],
  forgetSure: ["Delete it for good"],
  keep: ["Keep it"],
  kept: ["Sahayak's answers are deleted on their own after 180 days."],
  signIn: ["Sign in to ask Sahayak"],
  offTitle: ["Sahayak is off on this site"],
  offBody: ["The site's staff have turned it off."],
  contestTitle: ["Sahayak is off during the contest"],
  inSet: ["Sahayak is closed while your timed set runs. Hand it in first, or wait for its time to end."],
  contestBody: ["So every score is your own. It opens again when the contest ends."],
  plusTitle: ["This lesson comes with Plus"],
  plusBody: ["Sahayak reads it for learners with Plus."],
  plusSee: ["See Plus on the current site"],
  notFound: ["Not on this site"],
  notFoundBody: ["Sahayak has nothing to read here: this problem or lesson is not on the site."],
  generalTitle: ["Sahayak answers on a problem or a lesson"],
  generalBody: ["Open one and ask here: Sahayak reads it with your question. Hints, a review of your code and doubts each show their cost first."],
  toPractice: ["Pick a problem"],
  toCourses: ["Pick a lesson"],
  waysOn: ["Where Sahayak can help"],
  broke: ["{n} credits left: not enough to ask. {m} free credits come each month."],
  noCredits: ["Not enough credits for that. This month's free credits come back next month, or get more."],
  tooMany: ["That is a lot of questions for one sitting. Try again in a little while."],
  unavailable: ["Sahayak could not answer just now. Your credits are back; try again in a minute."],
  refused: ["Sahayak could not take that: {why}"],
  retry: ["Try again"],
} as const satisfies Record<string, Tri>;

const VERDICT: Readonly<Record<string, Tri>> = {
  wrong_answer: A.stWrong,
  time_limit: A.stTime,
  memory_limit: A.stMemory,
  runtime_error: A.stRuntime,
  compile_error: A.stCompile,
};

/** The learner's code as it stands, for a hint that can read it (the workspace's editor). */
export type CodeOf = () => { readonly language: string; readonly source: string } | undefined;

type Ask =
  | { readonly kind: "doubt"; readonly question: string }
  | { readonly kind: "hint" }
  | { readonly kind: "review" }
  | { readonly kind: "followups" }
  | { readonly kind: "reply"; readonly id: string; readonly index: number; readonly answer: string }
  | { readonly kind: "notes" };

type Entry = TutorAnswer & { readonly question: string };

const buyHref = (site: string) => `/practice/${encodeURIComponent(site)}/plus?learn_v2=0`;

/** What a refusal of the API means here; null for anything to show as a plain failure. */
function trouble(error: unknown): { readonly tri: Tri; readonly why?: string; readonly buy?: boolean; readonly plus?: boolean; readonly retry?: boolean } | null {
  if (!(error instanceof ApiError)) return null;
  if (error.code === "no_credits") return { tri: LS.noCredits, buy: true };
  if (error.code === "plus_required") return { tri: LS.plusTitle, plus: true };
  if (error.code === "tutor_closed") return { tri: LS.contestTitle };
  if (error.code === "in_timed_set") return { tri: LS.inSet };
  if (error.code === "too_many_runs" || error.status === 429) return { tri: LS.tooMany };
  if (error.code === "unavailable" || error.status === 503) return { tri: LS.unavailable, retry: true };
  const message = error.detail["message"];
  if (typeof message === "string" && message !== "" && [400, 404, 409, 422].includes(error.status)) return { tri: LS.refused, why: message };
  return null;
}

/** Sahayak, about what it was opened on (`about`), or about nothing in particular. */
export function SahayakPanel({ about, code }: { readonly about: SahayakAbout | null; readonly code?: CodeOf }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const plus = usePlus();
  const soon = useAiSoon();
  if (soon === null) {
    return (
      <div className="ls ls-state">
        <Loading shape="list" />
      </div>
    );
  }
  if (soon) return <Soon />;
  if (!signedIn) {
    return (
      <div className="ls ls-state">
        <SignedOut title={t(LS.signIn)} headingLevel={3} />
      </div>
    );
  }
  if (plus.data?.tutor === false || plus.data?.ai === "off") return <Locked title={t(LS.offTitle)} body={t(LS.offBody)} />;
  if (about === null) return <General />;
  return <Talk key={`${about.kind}:${about.slug}`} about={about} {...(code === undefined ? {} : { code })} />;
}

/** The robot, drawn by us as every picture of Learn. */
export const SahayakPicture = ({ size }: { readonly size: number }) => <img className="ls-robot" src={art("sahayak")} alt="" width={size} height={size} />;

/** While AI comes with the paid plan: what Sahayak will do, and that the rest is free. */
function Soon() {
  const { t } = useLearn();
  return (
    <div className="ls">
      <div className="ls-body" tabIndex={0} role="group" aria-label={t(AI.title)}>
        <div className="ls-hey">
          <SahayakPicture size={112} />
          <h3>{t(AI.title)}</h3>
          <p>{t(AI.what)}</p>
          <p className="ls-free">{t(AI.free)}</p>
        </div>
      </div>
    </div>
  );
}

function Locked({ title, body, action }: { readonly title: string; readonly body: string; readonly action?: ReactNode }) {
  return (
    <div className="ls ls-state">
      <div className="ls-locked">
        <span className="ls-mark" aria-hidden="true">
          <Lock />
        </span>
        <h3 className="ln-h3">{title}</h3>
        <p className="ln-faint">{body}</p>
        {action}
      </div>
    </div>
  );
}

/** The credits line: the balance (the month's free credits arrive when it is first read) and where to get more. */
function Bar({ label, icon }: { readonly label: string | null; readonly icon?: ReactNode }) {
  const { t, site } = useLearn();
  const credits = useCredits();
  return (
    <div className="ls-bar">
      {label === null ? null : (
        <span className="ls-ctx" title={label}>
          {icon}
          <span className="ls-ellipsis">{label}</span>
        </span>
      )}
      <span className="ls-credits">{credits.data === undefined ? null : fill(t(LS.credits), { n: credits.data.balance })}</span>
      <a className="ls-buy" href={buyHref(site)}>
        {t(LS.getCredits)}
      </a>
    </div>
  );
}

/** On a page with nothing Sahayak can read (the API answers about a problem or a lesson only): that, said plainly, and the way to each. */
function General() {
  const { t } = useLearn();
  const config = useShownConfig();
  return (
    <div className="ls">
      <Bar label={null} />
      <div className="ls-body">
        <div className="ls-hey">
          <SahayakPicture size={112} />
          <h3>{t(LS.generalTitle)}</h3>
          <p>{t(LS.generalBody)}</p>
          <nav className="ls-sug" aria-label={t(LS.waysOn)}>
            {screenOn(config, "practice") ? (
              <ScreenLink to="practice">
                <CodeXml aria-hidden="true" />
                <span className="ln-grow">{t(LS.toPractice)}</span>
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            ) : null}
            <ScreenLink to="courses">
              <BookOpen aria-hidden="true" />
              <span className="ln-grow">{t(LS.toCourses)}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          </nav>
        </div>
      </div>
    </div>
  );
}

function Talk({ about, code }: { readonly about: SahayakAbout; readonly code?: CodeOf }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const isProblem = about.kind === "problem";
  // Sahayak answers in English: Learn's chrome is English only (text.ts).
  const reply = "en";
  // The problem itself (shared with the workspace): a contest running on it, and whether it is solved.
  const problem: UseQueryResult<Problem> = useLearnQuery(["problem", about.slug], (c) => c.problem(about.slug), { session: false, enabled: isProblem });
  const closed = isProblem && (problem.data?.contest ?? null) !== null;
  const tutor = useTutor(about.slug, isProblem && !closed);
  const lessonTutor = useLessonTutor(about.slug, !isProblem);
  const history: UseQueryResult<TutorHistory | LessonTutorHistory> = isProblem ? tutor : lessonTutor;
  const submissions = useSubmissions(isProblem ? about.slug : null);
  const credits = useCredits();
  const plus = usePlus();
  const [question, setQuestion] = useState("");
  const [sure, setSure] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  const settle = () => queryClient.invalidateQueries({ queryKey: ["practice", site, "prep"] });
  const ask = useMutation({
    mutationFn: (a: Ask): Promise<TutorAnswer> => {
      const subject = isProblem ? { problem: about.slug } : { lesson: about.slug };
      switch (a.kind) {
        case "doubt":
          return client.doubt(subject, a.question, reply);
        case "hint":
          return client.hint(about.slug, reply, code?.());
        case "review":
          return client.review(about.slug, reply);
        case "followups":
          return client.followups(about.slug, reply);
        case "reply":
          return client.replyToFollowup(about.slug, a.id, a.index, a.answer, reply);
        case "notes":
          return client.notesDraft(subject, reply);
      }
    },
    // The answer is in the history before "thinking" goes; credits are read again either way (a failure gives them back).
    onSuccess: async (_answer, a) => {
      if (a.kind === "doubt") setQuestion("");
      await settle();
    },
    onError: () => void settle(),
  });
  const forget = useMutation({ mutationFn: () => client.forgetTutor(about.slug), onSuccess: () => settle().then(() => setSure(false)) });
  const toNote = useMutation({
    mutationFn: async (draft: string) => {
      let mine = "";
      try {
        mine = (await client.note(about.kind, about.slug)).body;
      } catch (error) {
        if (!(error instanceof ApiError && error.status === 404)) throw error;
      }
      return client.saveNote(about.kind, about.slug, mine.trim() === "" ? draft : `${mine.trimEnd()}\n\n${draft}`);
    },
    onSuccess: async () => {
      notify({ tone: "ok", text: t(LS.toNoteDone) });
      await queryClient.invalidateQueries({ queryKey: ["practice", site, "note"] });
      await queryClient.invalidateQueries({ queryKey: ["practice", site, "notes"] });
    },
  });

  const entries: readonly Entry[] = history.data?.entries ?? [];
  // A new answer, or Sahayak starting on one, scrolls the conversation to its end.
  useEffect(() => {
    const el = body.current;
    if (el !== null) el.scrollTop = el.scrollHeight;
  }, [entries.length, ask.isPending]);

  const label = fill(t(isProblem ? LS.aboutProblem : LS.aboutLesson), { title: about.title });
  const bar = <Bar label={label} icon={isProblem ? <CodeXml aria-hidden="true" /> : <BookOpen aria-hidden="true" />} />;

  // Refusals that close the whole panel: a contest on the problem, a lesson behind Plus, nothing to read.
  const refusedAll = history.error instanceof ApiError ? history.error : null;
  if (closed || refusedAll?.code === "tutor_closed") return <Locked title={t(LS.contestTitle)} body={t(LS.contestBody)} />;
  if (refusedAll?.code === "plus_required") {
    return (
      <Locked
        title={t(LS.plusTitle)}
        body={t(LS.plusBody)}
        action={
          <a className="ln-btn ln-btn-pri" href={buyHref(site)}>
            {t(LS.plusSee)}
          </a>
        }
      />
    );
  }
  if (refusedAll?.status === 404) return <Locked title={t(LS.notFound)} body={t(LS.notFoundBody)} />;
  if (history.data === undefined) {
    return (
      <div className="ls">
        {bar}
        <div className="ls-state">{history.isError ? <Failed error={history.error} onRetry={() => void history.refetch()} retrying={history.isFetching} headingLevel={3} /> : <Loading shape="list" />}</div>
      </div>
    );
  }

  const costs: TutorCosts = history.data.costs;
  const balance = credits.data?.balance ?? null;
  const afford = (n: number) => balance === null || balance >= n;
  const busy = ask.isPending;
  const can = (n: number) => online && !busy && afford(n);
  const costWord = (n: number) => (n === 0 ? t(LS.free) : fill(t(LS.cost), { n }));
  const next = isProblem ? (tutor.data?.nextHint ?? null) : null;
  const failures = isProblem ? (tutor.data?.failures ?? 0) : 0;
  const solved = problem.data?.status === "solved";
  // A review reads the last submission's code: none for a choice or number question.
  const codeQuestion = problem.data?.question.kind === "code";
  const submitted = (submissions.data ?? []).some((s) => s.language !== null);
  const last = submissions.data?.[0];
  const cheapest = Math.min(costs.doubt, ...(next !== null && next.available ? [next.credits] : []));
  const broke = balance !== null && balance < cheapest;
  const failure = ask.isError ? trouble(ask.error) : null;
  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const q = question.trim();
    if (q.length >= 3 && can(costs.doubt)) ask.mutate({ kind: "doubt", question: q });
  };
  const sendOnKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) send(event);
  };

  // Until something is said here, the panel opens on what may be asked; after that the same asks stand over the box.
  const begun = entries.length > 0 || busy || (isProblem && about.kind === "problem" && about.why === true);
  const acts = (
    <div className={begun ? "ls-acts" : "ls-sug"} role="group" aria-label={t(LS.actions)}>
      {isProblem ? (
        next === null ? (
          <span className="ln-faint ls-small">{t(LS.hintsDone)}</span>
        ) : next.available ? (
          <button type="button" className={begun ? "ls-chip" : undefined} disabled={!can(next.credits)} onClick={() => ask.mutate({ kind: "hint" })}>
            <Lightbulb aria-hidden="true" />
            {fill(t(next.level === 4 ? LS.actSolution : LS.actHint), { n: next.level, cost: costWord(next.credits) })}
          </button>
        ) : (
          <span className="ln-faint ls-small">
            <Lock aria-hidden="true" /> {fill(t(LS.solutionLater), { n: 3, done: failures })}
          </span>
        )
      ) : null}
      {isProblem && submitted && about.why !== true ? (
        <button type="button" className={begun ? "ls-chip" : undefined} disabled={!can(costs.review)} onClick={() => ask.mutate({ kind: "review" })}>
          <ScanSearch aria-hidden="true" />
          {fill(t(LS.actReview), { cost: costWord(costs.review) })}
        </button>
      ) : null}
      {isProblem && solved && costs.followup !== undefined ? (
        <button type="button" className={begun ? "ls-chip" : undefined} disabled={!can(costs.followup)} onClick={() => ask.mutate({ kind: "followups" })}>
          <MessagesSquare aria-hidden="true" />
          {fill(t(LS.actFollowups), { cost: costWord(costs.followup) })}
        </button>
      ) : null}
      {(!isProblem || solved) && costs.notes !== undefined ? (
        <button type="button" className={begun ? "ls-chip" : undefined} disabled={!can(costs.notes)} onClick={() => ask.mutate({ kind: "notes" })}>
          <BookOpen aria-hidden="true" />
          {fill(t(LS.actNotes), { cost: costWord(costs.notes) })}
        </button>
      ) : null}
      {isProblem && codeQuestion && !submitted && submissions.data !== undefined ? <span className="ln-faint ls-small">{t(LS.needSubmit)}</span> : null}
      {isProblem && !solved && problem.data !== undefined ? <span className="ln-faint ls-small">{t(LS.needSolve)}</span> : null}
    </div>
  );
  return (
    <div className="ls">
      {bar}
      <div className="ls-body" ref={body} role="log" aria-label={t(LS.talk)} tabIndex={0}>
        {begun ? (
          <p className="ls-note">{t(isProblem ? LS.learnMode : LS.lessonMode)}</p>
        ) : (
          <div className="ls-hey">
            <SahayakPicture size={112} />
            <h3>{t(LS.hey)}</h3>
            <p>{t(isProblem ? LS.learnMode : LS.lessonMode)}</p>
            <p className="ln-faint ls-small">{t(LS.empty)}</p>
            {acts}
          </div>
        )}

        {isProblem && about.kind === "problem" && about.why === true ? (
          <section className="ls-why" aria-labelledby={`${id}-why`}>
            <h3 className="ls-why-h" id={`${id}-why`}>
              <ScanSearch aria-hidden="true" />
              {t(LS.whyTitle)}
            </h3>
            {submissions.data === undefined ? null : last === undefined ? (
              <p>{t(LS.whyNone)}</p>
            ) : (
              <>
                <p className="ls-why-last">{fill(t(LS.whyLast), { verdict: t(last.status === "passed" ? LS.accepted : (VERDICT[last.status] ?? A.stOther)), passed: last.passed, total: last.total })}</p>
                {last.language === null ? (
                  <p className="ln-faint ls-small">{t(LS.whyNoCode)}</p>
                ) : (
                  <>
                    <p className="ln-faint ls-small">{t(LS.whyBody)}</p>
                    <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" disabled={!can(costs.review)} onClick={() => ask.mutate({ kind: "review" })}>
                      <ScanSearch aria-hidden="true" />
                      {fill(t(LS.actReview), { cost: costWord(costs.review) })}
                    </button>
                  </>
                )}
              </>
            )}
          </section>
        ) : null}

        <ol className="ls-talk" hidden={entries.length === 0 && !busy}>
          {entries.map((entry) => (
            <li key={entry.id}>
              <Said entry={entry} busy={busy} can={can} costs={costs} onReply={(a) => ask.mutate(a)} onNote={(draft) => toNote.mutate(draft)} noting={toNote.isPending || !online} />
            </li>
          ))}
          {busy ? (
            <li>
              {ask.variables?.kind === "doubt" || ask.variables?.kind === "reply" ? (
                <p className="ls-me">
                  <span className="ln-sr">{t(LS.you)}: </span>
                  {ask.variables.kind === "doubt" ? ask.variables.question : ask.variables.answer}
                </p>
              ) : null}
              <p className="ls-thinking" role="status">
                <Sparkles aria-hidden="true" />
                {t(LS.thinking)}
              </p>
            </li>
          ) : null}
        </ol>

        {!ask.isError ? null : failure === null ? (
          <Failed error={ask.error} onRetry={() => ask.variables !== undefined && ask.mutate(ask.variables)} headingLevel={3} />
        ) : (
          <p className="ln-notice ln-notice-error ls-trouble" role="alert">
            <span className="ln-grow">{fill(t(failure.tri), { why: failure.why ?? "" })}</span>
            {failure.buy === true ? (
              <a className="ln-btn ln-btn-sm" href={buyHref(site)}>
                {t(LS.getCredits)}
              </a>
            ) : null}
            {failure.plus === true ? (
              <a className="ln-btn ln-btn-sm" href={buyHref(site)}>
                {t(LS.plusSee)}
              </a>
            ) : null}
            {failure.retry === true && ask.variables !== undefined ? (
              <button type="button" className="ln-btn ln-btn-sm" disabled={!online} onClick={() => ask.variables !== undefined && ask.mutate(ask.variables)}>
                {t(LS.retry)}
              </button>
            ) : null}
          </p>
        )}
      </div>

      {online ? null : <Offline />}
      {broke ? (
        <p className="ln-notice ls-broke">
          <span className="ln-grow">{fill(t(LS.broke), { n: balance ?? 0, m: plus.data?.monthlyCredits ?? 0 })}</span>
          <a className="ln-btn ln-btn-sm" href={buyHref(site)}>
            {t(LS.getCredits)}
          </a>
        </p>
      ) : null}

      {begun ? acts : null}

      <form className="ls-compose" onSubmit={send}>
        <div className="ls-inp">
          <label className="ln-sr" htmlFor={`${id}-q`}>
            {t(LS.ask)}
          </label>
          <textarea
            id={`${id}-q`}
            rows={1}
            maxLength={2000}
            value={question}
            placeholder={t(isProblem ? LS.askProblem : LS.askLesson)}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={sendOnKey}
            aria-describedby={`${id}-wrong`}
            aria-keyshortcuts="Control+Enter"
          />
          <span className="ls-cost" aria-hidden="true">
            {costWord(costs.doubt)}
          </span>
          <button type="submit" className="ls-go" aria-label={fill(t(LS.send), { n: costs.doubt })} title={fill(t(LS.send), { n: costs.doubt })} disabled={question.trim().length < 3 || !can(costs.doubt)}>
            <ArrowUp aria-hidden="true" />
          </button>
        </div>
        <p className="ln-faint ls-small" id={`${id}-wrong`}>
          {t(isProblem ? LS.wrong : LS.lessonWrong)}
        </p>
      </form>

      <div className="ls-foot">
        <span className="ln-faint ls-small ln-grow">{t(LS.kept)}</span>
        {!isProblem || entries.length === 0 ? null : sure ? (
          <>
            <button type="button" className="ls-link ls-danger" disabled={forget.isPending || !online} onClick={() => forget.mutate()}>
              {t(LS.forgetSure)}
            </button>
            <button type="button" className="ls-link" onClick={() => setSure(false)}>
              {t(LS.keep)}
            </button>
          </>
        ) : (
          <button type="button" className="ls-link" onClick={() => setSure(true)}>
            {t(LS.forget)}
          </button>
        )}
      </div>
    </div>
  );
}

const ENTRY: Readonly<Record<Entry["mode"], { readonly tri: Tri; readonly icon: ReactNode }>> = {
  hint: { tri: LS.hintN, icon: <Lightbulb aria-hidden="true" /> },
  review: { tri: LS.review, icon: <ScanSearch aria-hidden="true" /> },
  doubt: { tri: LS.doubt, icon: <Sparkles aria-hidden="true" /> },
  notes: { tri: LS.notes, icon: <BookOpen aria-hidden="true" /> },
  followup: { tri: LS.followup, icon: <MessagesSquare aria-hidden="true" /> },
  followup_reply: { tri: LS.followupReply, icon: <MessagesSquare aria-hidden="true" /> },
};

/** One thing Sahayak said: the learner's question first, when there was one. */
function Said({
  entry,
  busy,
  can,
  costs,
  onReply,
  onNote,
  noting,
}: {
  readonly entry: Entry;
  readonly busy: boolean;
  readonly can: (n: number) => boolean;
  readonly costs: TutorCosts;
  readonly onReply: (ask: Ask) => void;
  readonly onNote: (draft: string) => void;
  readonly noting: boolean;
}) {
  const { t } = useLearn();
  const kind = ENTRY[entry.mode] ?? ENTRY.doubt;
  const questions = entry.mode === "followup" && Array.isArray(entry.data?.["questions"]) ? (entry.data["questions"] as unknown[]).filter((q): q is string => typeof q === "string") : null;
  return (
    <>
      {entry.question === "" ? null : (
        <p className="ls-me">
          <span className="ln-sr">{t(LS.you)}: </span>
          <span data-content>{entry.question}</span>
        </p>
      )}
      <article className="ls-msg" aria-label={fill(t(kind.tri), { n: entry.hintLevel ?? 0 })}>
        <p className="ls-msg-h">
          {kind.icon}
          <b className="ln-grow">{fill(t(kind.tri), { n: entry.hintLevel ?? 0 })}</b>
          <span className="ln-faint">{entry.credits === 0 ? t(LS.free) : fill(t(LS.cost), { n: entry.credits })}</span>
        </p>
        {questions === null ? (
          <div className="ln-md" data-content>
            <Markdown source={entry.answer} />
          </div>
        ) : (
          <ol className="ls-qs">
            {questions.map((q, index) => (
              <li key={index}>
                <FollowUp entry={entry} question={q} index={index} disabled={busy || !can(costs.followupReply ?? 10)} cost={costs.followupReply ?? 10} onReply={onReply} />
              </li>
            ))}
          </ol>
        )}
        {entry.mode === "notes" ? (
          <button type="button" className="ln-btn ln-btn-sm" disabled={noting} onClick={() => onNote(entry.answer)}>
            <BookOpen aria-hidden="true" />
            {t(LS.toNote)}
          </button>
        ) : null}
      </article>
    </>
  );
}

/** One of an interviewer's follow-up questions, with a box for the learner's answer. */
function FollowUp({ entry, question, index, disabled, cost, onReply }: { readonly entry: Entry; readonly question: string; readonly index: number; readonly disabled: boolean; readonly cost: number; readonly onReply: (ask: Ask) => void }) {
  const { t } = useLearn();
  const id = useId();
  const [answer, setAnswer] = useState("");
  return (
    <form
      className="ls-q"
      onSubmit={(event) => {
        event.preventDefault();
        if (answer.trim().length >= 3) onReply({ kind: "reply", id: entry.id, index, answer: answer.trim() });
      }}
    >
      <div className="ln-md" data-content>
        <Markdown source={question} />
      </div>
      <label className="ln-sr" htmlFor={id}>
        {fill(t(LS.replyTo), { n: index + 1 })}
      </label>
      <textarea id={id} className="ln-input" rows={2} maxLength={4000} value={answer} onChange={(event) => setAnswer(event.target.value)} />
      <button type="submit" className="ln-btn ln-btn-sm" disabled={disabled || answer.trim().length < 3}>
        {fill(t(LS.replySend), { n: cost })}
      </button>
    </form>
  );
}
