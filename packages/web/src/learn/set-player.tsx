import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Ring, Seg } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import type { CandidateQuestion, SetIntro } from "@parikshaa/core/browser";
import { attemptKey, useAttempt, useSet, useTools, type Attempt, type AttemptQuestion, type QuestionResult } from "./api-tools.ts";
import { answerText, ChoiceField, letterOf, statementBody } from "./choice.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, hereAsNext, isNotFound, learnKey, Loading, Offline, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { ArrowRight, ListChecks, Timer } from "./icons.tsx";
import { fill } from "./text.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { Back, Cross, FlagIcon, SheetIcon, Tick } from "./tools-icons.tsx";
import { OptionText, QuestionFigures, RichSourcesProvider, RichText } from "./visuals.tsx";
import { art } from "./page-head.tsx";
import "./learn-tools.css";
import "./quiz.css";
import "./folders.css";

/**
 * A set, a mock or a lesson's quiz (TP7): what it is and what to know first, the paper against the clock, then the
 * result with every solution. One component for all of them, so an aptitude page and a lesson's end use the same.
 *
 * The clock is the server's: the page counts down from the time the server said, by a clock that a change to the
 * device's time does not move. Answers are kept on the server as they are chosen; while one waits (a slow or lost
 * network) the page says so and tries again. At the end the paper is handed in; whatever did not arrive by then is
 * not counted, and the result says what was.
 */

export const SP = {
  start: "Start practising",
  startMock: "Start the mock",
  startQuiz: "Start the quiz",
  again: "Take it again",
  resume: "Go on with it",
  running: "One is under way: its clock is still running.",
  questions: "{n} questions",
  question: "1 question",
  questionsSub: "Choice and number answers",
  minutes: "{n} minutes",
  minute: "1 minute",
  minutesSub: "From the moment you start",
  untimed: "No time limit",
  untimedSub: "Take the time you need",
  solutions: "Every solution",
  solutionsSub: "Opens when you hand it in",
  before: "Before you start",
  negative: "A wrong answer takes marks away; one left blank does not.",
  pass: "{n}% passes.",
  results: "Your results",
  best: "Best {n}%",
  open: "See {when}",
  score: "{score} of {max}",
  signIn: "Sign in to start",
  signInWhy: "The clock and your answers are kept with your account.",
  starting: "Starting…",
  offline: "Offline: starting waits for the network.",
  live: "A question of this set is in a contest running now. Start it once the contest ends.",
  plus: "This quiz comes with its lesson, which is part of Plus.",
  gone: "This set is not here any more",
  goneBody: "It may have been taken down. Pick another.",
  // the paper
  left: "Time left",
  leftWords: "{n} minutes left",
  leftOne: "1 minute left",
  handIn: "Hand in",
  handingIn: "Handing in…",
  confirmAll: "Hand in your answers? You cannot change them after that.",
  confirmBlank: "{n} not answered. Hand in anyway? You cannot change them after that.",
  palette: "Questions",
  qOf: "Question {n} of {total}",
  qName: "Question {n}: {state}",
  stAnswered: "answered",
  stOpen: "not answered",
  stFlag: "marked to look at again",
  stNow: "on show",
  answer: "Your answer",
  clear: "Clear my answer",
  flag: "Look at it again",
  flagged: "Marked to look at again",
  prev: "Previous",
  next: "Next",
  marks: "{n} marks",
  mark: "1 mark",
  minus: "{n} for a wrong answer",
  passage: "Passage",
  removed: "This question was taken off the site. It counts for nobody.",
  saved: "Answers kept",
  saving: "Keeping your answer…",
  unsaved: "Not kept yet: we try again on our own. The clock does not stop.",
  timeUp: "Time is up. Handing in what reached us…",
  timeUpFailed: "Time is up. Connect to the network to see your result: the answers that reached us are safe.",
  // the result
  result: "Result",
  passed: "Passed",
  notPassed: "Not passed this time",
  right: "Right",
  wrong: "Wrong",
  skipped: "Not answered",
  time: "Time taken",
  percent: "{n}%",
  all: "All",
  showOnly: "Show",
  yours: "Your answer",
  none: "None",
  theRight: "Right answer",
  partly: "Partly right",
  awarded: "{n} of {max} marks",
  solution: "Solution",
  noSolution: "This question has no written solution yet.",
  held: "Waiting",
  heldTitle: "Your score opens after the contest",
  heldBody: "A contest running now asks one of these questions. Your answers are handed in and marked; the score opens once it ends.",
  closed: "Its answer opens once the contest with this question ends.",
  isRight: "The right answer",
  isYours: "Your choice",
  nothing: "Nothing here: pick another view.",
} as const;

const two = (n: number) => String(n).padStart(2, "0");
export const clock = (seconds: number): string => {
  const s = Math.max(0, Math.ceil(seconds));
  return s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}` : `${two(Math.floor(s / 60))}:${two(s % 60)}`;
};
const mark = (n: number) => (n === 1 ? SP.mark : fill(SP.marks, { n }));
const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export interface SetScreenProps {
  readonly id: string;
  /** The set's name above it: "Percentages". */
  readonly eyebrow?: string | undefined;
  /** The way back, drawn after a result. */
  readonly back?: ReactNode;
  /** The level of its headings: 1 on a page of its own, 2 under a lesson. */
  readonly level?: 1 | 2;
  /** Told when a paper opens and closes: the page around it steps back. */
  readonly onPaper?: (open: boolean) => void;
}

/** A set from its card to its result. */
export function SetScreen({ id, eyebrow, back, level = 1, onPaper }: SetScreenProps) {
  const [attempt, setAttempt] = useState<string | null>(null);
  if (attempt === null) return <Intro id={id} eyebrow={eyebrow} level={level} back={back} onOpen={setAttempt} />;
  return <Sitting key={attempt} attempt={attempt} eyebrow={eyebrow} level={level} back={back} onPaper={onPaper} onAgain={() => setAttempt(null)} />;
}

const Title = ({ level, children, lang }: { readonly level: 1 | 2; readonly children: ReactNode; readonly lang?: string }) =>
  level === 1 ? (
    <h1 className="ln-page-h1" lang={lang}>
      {children}
    </h1>
  ) : (
    <h2 className="ln-h2" lang={lang}>
      {children}
    </h2>
  );

/** What a start turned away says, in the learner's words; null for anything else. */
function refusal(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  return error.code === "in_live_contest" ? SP.live : error.code === "plus_required" ? SP.plus : null;
}

function Intro({ id, eyebrow, level, back, onOpen }: { readonly id: string; readonly eyebrow?: string | undefined; readonly level: 1 | 2; readonly back?: ReactNode; readonly onOpen: (attempt: string) => void }) {
  const { site } = useLearn();
  const { signedIn, token } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const tools = useTools();
  const queryClient = useQueryClient();
  const set = useSet(id);
  const start = useMutation({
    mutationFn: () => tools.start(id, textLang),
    onSuccess: (made) => {
      queryClient.setQueryData(learnKey(site, ...attemptKey(made.id, textLang), token), made);
      onOpen(made.id);
    },
  });
  if (waitingForNetwork(set)) return <Offline waiting />;
  if (set.isPending) return <Loading shape="cards" />;
  if (set.isError) {
    if (!isNotFound(set.error)) return <Failed error={set.error} onRetry={() => void set.refetch()} retrying={set.isFetching} />;
    return (
      <div className="lg-gone">
        <Title level={level}>{SP.gone}</Title>
        <p>{SP.goneBody}</p>
        {back}
      </div>
    );
  }
  const s = set.data;
  const taken = s.standing?.taken ?? 0;
  const words = s.standing?.open === true ? SP.resume : taken > 0 ? SP.again : s.kind === "mock" ? SP.startMock : s.kind === "set" ? SP.start : SP.startQuiz;
  const next = hereAsNext(site);
  const why = start.isError ? refusal(start.error) : null;
  return (
    <div className="lg-intro">
      <header className="vk-tint lg-hero ln-tone ln-t-violet">
        <SetArt timed={s.minutes !== null} />
        <div className="lg-hero-text">
          {eyebrow === undefined ? null : <p className="ln-eyebrow">{eyebrow}</p>}
          <Title level={level} lang={langOf(s.textLanguage)}>
            {s.title}
          </Title>
          {s.summary === "" ? null : (
            <p className="lg-hero-sub" lang={langOf(s.textLanguage)}>
              {s.summary}
            </p>
          )}
          {s.standing?.open === true ? (
            <p className="lg-running" role="status">
              {SP.running}
            </p>
          ) : null}
          <div className="lg-hero-act">
            {signedIn ? (
              <button type="button" className="ln-btn ln-btn-pri" disabled={!online || start.isPending} onClick={() => start.mutate()}>
                {start.isPending ? SP.starting : words}
                <ArrowRight aria-hidden="true" />
              </button>
            ) : (
              <>
                <ScreenLink to={`signin${next === null ? "" : `?next=${encodeURIComponent(next)}`}`} className="ln-btn ln-btn-pri">
                  {SP.signIn}
                </ScreenLink>
                <span className="ln-faint lg-small">{SP.signInWhy}</span>
              </>
            )}
            {online ? null : (
              <span className="ln-faint lg-small" role="status">
                {SP.offline}
              </span>
            )}
          </div>
          {why === null ? null : (
            <p className="ln-notice ln-notice-info" role="alert">
              {why}
            </p>
          )}
        </div>
      </header>
      {start.isError && why === null ? <Failed error={start.error} onRetry={() => start.mutate()} retrying={start.isPending} /> : null}
      <Facts set={s} />
      <section className="vk-box ln-card-pad lg-before" aria-label={SP.before}>
        <Sub level={level}>{SP.before}</Sub>
        <ul>
          {[...s.instructions, ...(s.negative ? [SP.negative] : []), ...(s.passPercent === null ? [] : [fill(SP.pass, { n: s.passPercent })])].map((line) => (
            <li key={line}>
              <Tick aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>
      {s.attempts.length === 0 ? null : (
        <section className="vk-box ln-card-pad lg-past" aria-label={SP.results}>
          <Sub level={level}>
            {SP.results}
            {s.standing?.best === null || s.standing === null ? null : <span className="ln-badge ln-tone-tick">{fill(SP.best, { n: s.standing.best })}</span>}
          </Sub>
          <ul>
            {s.attempts.map((a) => (
              <li key={a.id}>
                <b className="lg-num">{a.score === null ? SP.held : fill(SP.score, { score: a.score, max: a.maxScore })}</b>
                <button type="button" className="ln-btn ln-btn-sm ln-dated" onClick={() => onOpen(a.id)}>
                  {fill(SP.open, { when: when.format(new Date(a.submittedAt)) })}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

const Sub = ({ level, children }: { readonly level: 1 | 2; readonly children: ReactNode }) => (level === 1 ? <h2 className="ln-h3 lg-sub">{children}</h2> : <h3 className="ln-h3 lg-sub">{children}</h3>);

/** Questions, time, solutions: three facts, side by side. */
function Facts({ set }: { readonly set: SetIntro }) {
  const facts = [
    [ListChecks, set.questions === 1 ? SP.question : fill(SP.questions, { n: set.questions }), SP.questionsSub],
    [Timer, set.minutes === null ? SP.untimed : set.minutes === 1 ? SP.minute : fill(SP.minutes, { n: set.minutes }), set.minutes === null ? SP.untimedSub : SP.minutesSub],
    [SheetIcon, SP.solutions, SP.solutionsSub],
  ] as const;
  return (
    <ul className="lg-facts">
      {facts.map(([Icon, name, sub]) => (
        <li key={name} className="ln-card">
          <Icon aria-hidden="true" />
          <span>
            <b>{name}</b>
            <span className="ln-faint">{sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Our drawing at a set's top: the clock it runs on, or a target when it has none. */
const SetArt = ({ timed }: { readonly timed: boolean }) => <img className="lg-art" src={art(timed ? "clock" : "target")} alt="" width="150" height="150" />;

/* ---------------- a paper ---------------- */

function Sitting({ attempt: id, eyebrow, level, back, onPaper, onAgain }: { readonly attempt: string; readonly eyebrow?: string | undefined; readonly level: 1 | 2; readonly back?: ReactNode; readonly onPaper?: ((open: boolean) => void) | undefined; readonly onAgain: () => void }) {
  const attempt = useAttempt(id);
  const open = attempt.data?.state === "open";
  useEffect(() => {
    onPaper?.(open);
    return () => onPaper?.(false);
  }, [open, onPaper]);
  // "No AI help until you hand it in": Sahayak is away while the paper is open, and back when it closes or is left.
  const { holdSahayak } = useLearn();
  useEffect(() => {
    if (!open) return undefined;
    holdSahayak?.(true);
    return () => holdSahayak?.(false);
  }, [open, holdSahayak]);
  if (attempt.data === undefined) {
    if (waitingForNetwork(attempt)) return <Offline waiting />;
    return attempt.isError ? <Failed error={attempt.error} onRetry={() => void attempt.refetch()} retrying={attempt.isFetching} /> : <Loading shape="list" />;
  }
  return open ? <Paper attempt={attempt.data} readAt={attempt.isPlaceholderData ? 0 : attempt.dataUpdatedAt} eyebrow={eyebrow} level={level} /> : <Result attempt={attempt.data} eyebrow={eyebrow} level={level} back={back} onAgain={onAgain} />;
}

/**
 * Seconds left by the server's clock; null: no limit. `readAt`: when this device had the server's time (0 while the
 * other language's copy of the paper is on its way: the last one stands). Counted by `performance`, which moves on
 * evenly whatever the device's time does.
 */
function useLeft(attempt: Attempt, readAt: number): number | null {
  const base = useRef({ server: 0, at: 0, readAt: -1 });
  if (readAt > 0 && base.current.readAt !== readAt) base.current = { server: Date.parse(attempt.now), at: performance.now() - Math.max(0, Date.now() - readAt), readAt };
  const from = base.current;
  const [, tick] = useState(0);
  const end = attempt.endsAt === null ? null : Date.parse(attempt.endsAt);
  useEffect(() => {
    if (end === null) return undefined;
    const timer = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [end]);
  return end === null ? null : (end - from.server - (performance.now() - from.at)) / 1000;
}

/** The answers on show, kept on the server as they change: one save at a time, the newest of what waits. */
function useKept(attempt: Attempt, onOver: () => void) {
  const tools = useTools();
  const [answers, setAnswers] = useState<Readonly<Record<string, string>>>(attempt.answers);
  const [flags, setFlags] = useState<readonly number[]>(attempt.flags);
  const [state, setState] = useState<"saved" | "saving" | "unsaved">("saved");
  const waiting = useRef<{ answers: Record<string, string>; flags: readonly number[] } | null>(null);
  /** On its way to the server: not known to be kept until it answers. */
  const sending = useRef<Readonly<Record<string, string>> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const over = useRef(onOver);
  over.current = onOver;
  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (sending.current !== null || waiting.current === null) return;
    const sent = waiting.current;
    waiting.current = null;
    sending.current = sent.answers;
    try {
      await tools.saveAnswers(attempt.id, sent.answers, sent.flags);
      sending.current = null;
      if (waiting.current === null) setState("saved");
      else void flush();
    } catch (error) {
      sending.current = null;
      if (error instanceof ApiError && error.status === 409) return over.current();
      // What was sent waits again, under anything newer.
      const newer = waiting.current as { answers: Record<string, string>; flags: readonly number[] } | null;
      waiting.current = { answers: { ...sent.answers, ...newer?.answers }, flags: newer?.flags ?? sent.flags };
      setState("unsaved");
      timer.current = setTimeout(() => void flush(), 4000);
    }
  }, [attempt.id]);
  useEffect(() => {
    const online = () => void flush();
    window.addEventListener("online", online);
    return () => {
      window.removeEventListener("online", online);
      // Leaving the page: what waits still goes.
      void flush();
      clearTimeout(timer.current);
    };
  }, [flush]);
  const keep = (change: Record<string, string>, nextFlags: readonly number[], soon: number) => {
    waiting.current = { answers: { ...waiting.current?.answers, ...change }, flags: nextFlags };
    setState((s) => (s === "unsaved" ? s : "saving"));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), soon);
  };
  return {
    answers,
    flags,
    state,
    answer: (at: number, value: string, typed: boolean) => {
      setAnswers((a) => ({ ...a, [at]: value }));
      keep({ [at]: value }, flags, typed ? 600 : 0);
    },
    flag: (at: number) => {
      const next = flags.includes(at) ? flags.filter((f) => f !== at) : [...flags, at];
      setFlags(next);
      keep({}, next, 0);
    },
    /** What is not known to be kept, to go with the hand-in: what waits, over what is on its way. */
    rest: () => {
      clearTimeout(timer.current);
      return { ...sending.current, ...waiting.current?.answers };
    },
  };
}

function Paper({ attempt, readAt, eyebrow, level }: { readonly attempt: Attempt; readonly readAt: number; readonly eyebrow?: string | undefined; readonly level: 1 | 2 }) {
  const { site } = useLearn();
  const { textLang } = useTextLang();
  const tools = useTools();
  const queryClient = useQueryClient();
  const id = useId();
  const refresh = () => void queryClient.invalidateQueries({ queryKey: ["practice", site] });
  const kept = useKept(attempt, refresh);
  const left = useLeft(attempt, readAt);
  const total = attempt.questions.length;
  const [at, setAt] = useState(() => Math.max(0, attempt.questions.findIndex((_, i) => (attempt.answers[i] ?? "") === "")));
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const go = (to: number) => {
    moved.current = true;
    setAt(to);
  };
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus({ preventScroll: true });
  }, [at]);
  const handIn = useMutation({
    mutationFn: () => tools.submit(attempt.id, kept.rest(), textLang),
    onSuccess: refresh,
  });
  const ended = left !== null && left <= 0;
  const sent = useRef(false);
  useEffect(() => {
    if (!ended || sent.current) return;
    sent.current = true;
    handIn.mutate();
  }, [ended, handIn]);
  const answered = (i: number) => (kept.answers[i] ?? "").trim() !== "";
  const blank = attempt.questions.filter((q, i) => q !== null && !answered(i)).length;
  const ask = () => {
    if (window.confirm(blank === 0 ? SP.confirmAll : fill(SP.confirmBlank, { n: blank }))) handIn.mutate();
  };
  const q = attempt.questions[at] ?? null;
  const flagged = kept.flags.includes(at);
  const minutesLeft = left === null ? null : Math.ceil(left / 60);
  return (
    <div className="qz lg-paper">
      <header className="vk-box qz-top">
        <div className="ln-grow lg-bar-name">
          {eyebrow === undefined ? null : <p className="qz-small">{eyebrow}</p>}
          {level === 1 ? <h1>{attempt.set.title}</h1> : <h2>{attempt.set.title}</h2>}
        </div>
        <button type="button" className="ln-btn ln-btn-pri" disabled={handIn.isPending || ended} onClick={ask}>
          {handIn.isPending ? SP.handingIn : SP.handIn}
        </button>
      </header>
      {/* Said at five minutes and at one, not every second. */}
      <p className="ln-sr" role="status">
        {minutesLeft === 5 ? fill(SP.leftWords, { n: 5 }) : minutesLeft === 1 && !ended ? SP.leftOne : ""}
      </p>
      {ended ? (
        <p className="ln-notice ln-notice-info" role="alert">
          <span className="ln-grow">{handIn.isError ? SP.timeUpFailed : SP.timeUp}</span>
          {handIn.isError ? (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => handIn.mutate()}>
              {SP.result}
            </button>
          ) : null}
        </p>
      ) : handIn.isError ? (
        <Failed error={handIn.error} onRetry={() => handIn.mutate()} retrying={handIn.isPending} />
      ) : null}
      <div className="qz-in lg-paper-in">
        <section className="vk-box qz-q" aria-labelledby={`${id}-q`}>
          <header className="vk-bh">
            <h2 className="ln-grow" id={`${id}-q`} ref={heading} tabIndex={-1}>
              {fill(SP.qOf, { n: at + 1, total })}
            </h2>
            {q === null ? null : (
              <>
                <TextLangSwitch languages={q.textLanguages} served={q.textLanguage} compact />
                <span className="qz-small">
                  {mark(q.marks)}
                  {q.negative === 0 ? "" : ` · ${fill(SP.minus, { n: `−${q.negative}` })}`}
                </span>
                <button type="button" className={`ln-btn ln-btn-sm qz-mark${flagged ? " qz-marked" : ""}`} aria-pressed={flagged} disabled={ended || handIn.isPending} onClick={() => kept.flag(at)}>
                  <FlagIcon aria-hidden="true" />
                  {flagged ? SP.flagged : SP.flag}
                </button>
              </>
            )}
          </header>
          <div className="qz-t">
            {q === null ? (
              <p>{SP.removed}</p>
            ) : (
              <fieldset className="lg-answer" disabled={ended || handIn.isPending}>
                <legend className="ln-sr">{fill(SP.qOf, { n: at + 1, total })}</legend>
                <Asked q={q}>
                  <ChoiceField question={q.question} value={kept.answers[at] ?? ""} onChange={(value) => kept.answer(at, value, q.question.kind !== "mcq")} label={SP.answer} />
                </Asked>
              </fieldset>
            )}
          </div>
          <footer className="fo-foot">
            <button type="button" className="ln-btn" disabled={at === 0} onClick={() => go(at - 1)}>
              <Back aria-hidden="true" />
              {SP.prev}
            </button>
            {q === null ? null : (
              <button type="button" className="ln-btn ln-btn-ghost" disabled={!answered(at) || ended || handIn.isPending} onClick={() => kept.answer(at, "", false)}>
                {SP.clear}
              </button>
            )}
            <span className="ln-grow" />
            <button type="button" className="ln-btn" disabled={at === total - 1} onClick={() => go(at + 1)}>
              {SP.next}
              <ArrowRight aria-hidden="true" />
            </button>
          </footer>
        </section>
        <aside className="vk-box qz-side">
          {left === null ? null : (
            <div className="qz-clock">
              <p className="qz-small">{SP.left}</p>
              <div className={left <= 60 ? "qz-low" : undefined} role="timer" aria-label={SP.left}>
                {clock(left)}
              </div>
            </div>
          )}
          <nav className="qz-pal" aria-label={SP.palette}>
            <ol>
              {attempt.questions.map((_, i) => {
                const words = [answered(i) ? SP.stAnswered : SP.stOpen, ...(kept.flags.includes(i) ? [SP.stFlag] : []), ...(i === at ? [SP.stNow] : [])].join(", ");
                return (
                  <li key={i}>
                    <button
                      type="button"
                      className={`qz-n${answered(i) ? " qz-a" : ""}${kept.flags.includes(i) ? " qz-m" : ""}`}
                      aria-label={fill(SP.qName, { n: i + 1, state: words })}
                      {...(i === at ? { "aria-current": "step" as const } : {})}
                      onClick={() => go(i)}
                    >
                      {i + 1}
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className={`qz-small lg-kept-${kept.state}`} role="status">
              {kept.state === "saved" ? SP.saved : kept.state === "saving" ? SP.saving : SP.unsaved}
            </p>
          </nav>
        </aside>
      </div>
    </div>
  );
}

/** A question as asked: its passage, its stem, its pictures, then `children` (the answer, or what became of it). */
function Asked({ q, children, solution }: { readonly q: AttemptQuestion; readonly children: ReactNode; readonly solution?: string | null }) {
  const id = useId();
  const lang = langOf(q.textLanguage);
  const sources = useMemo(() => ({ owner: null, visuals: [], media: q.media, lang: q.textLanguage }), [q]);
  const { passage } = q.question;
  return (
    <RichSourcesProvider value={sources}>
      {passage === null ? null : (
        <section className="lg-passage" aria-labelledby={`${id}-p`}>
          <h3 className="ln-eyebrow" id={`${id}-p`} lang={lang}>
            {passage.title ?? SP.passage}
          </h3>
          <div className="ln-md" data-content lang={lang}>
            <RichText source={passage.text} />
            <QuestionFigures images={passage.images} passage />
          </div>
        </section>
      )}
      <div className="ln-md lg-stem" data-content lang={lang}>
        <RichText source={statementBody(q.question.stem, "")} />
        <QuestionFigures images={q.question.images} />
      </div>
      {children}
      {solution === undefined || solution === null ? null : (
        <details className="lg-solution">
          <summary>{SP.solution}</summary>
          <div className="ln-md" data-content lang={lang}>
            <RichText source={solution} />
          </div>
        </details>
      )}
    </RichSourcesProvider>
  );
}

/* ---------------- the result ---------------- */

type View = "all" | "wrong" | "skipped";

function Result({ attempt, eyebrow, level, back, onAgain }: { readonly attempt: Attempt; readonly eyebrow?: string | undefined; readonly level: 1 | 2; readonly back?: ReactNode; readonly onAgain: () => void }) {
  const r = attempt.result!;
  const top = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("all");
  useEffect(() => top.current?.focus({ preventScroll: true }), []);
  const held = r.held || r.score === null || r.percent === null;
  const shown = r.items.map((item, i) => ({ item, i })).filter(({ item }) => view === "all" || (view === "wrong" ? item.outcome === "wrong" || item.outcome === "partly" : item.outcome === "skipped"));
  const facts: readonly (readonly [string, string, string])[] = [
    [SP.right, String(r.right ?? SP.held), "ok"],
    [SP.wrong, String(r.wrong ?? SP.held), "bad"],
    [SP.skipped, String(r.skipped), "none"],
    [SP.time, clock(r.seconds), "none"],
  ];
  return (
    <div className="lg-result" ref={top} tabIndex={-1}>
      <header className={`vk-tint lg-hero ln-tone ln-t-${held ? "pink" : r.passed === false ? "orange" : "green"}`}>
        {held ? (
          <SetArt timed />
        ) : (
          <Ring size={92} stroke={9} value={r.percent!} label={SP.result} valueText={fill(SP.score, { score: r.score!, max: r.maxScore })} tone={r.passed === false ? "coin" : "tick"}>
            <b className="lg-num">{fill(SP.percent, { n: r.percent! })}</b>
          </Ring>
        )}
        <div className="lg-hero-text">
          <p className="ln-eyebrow">{eyebrow ?? SP.result}</p>
          <Title level={level}>{attempt.set.title}</Title>
          <p className="lg-hero-sub">
            <b className="lg-num">{held ? SP.heldTitle : fill(SP.score, { score: r.score!, max: r.maxScore })}</b>
            {r.passed === null ? null : <span className={`ln-badge ${r.passed ? "ln-tone-tick" : "lg-badge-try"}`}>{r.passed ? SP.passed : SP.notPassed}</span>}
          </p>
          {held ? <p className="ln-faint">{SP.heldBody}</p> : null}
          <div className="lg-hero-act">
            <button type="button" className="ln-btn ln-btn-pri" onClick={onAgain}>
              {SP.again}
            </button>
            {back}
          </div>
        </div>
      </header>
      <dl className="lg-tally">
        {facts.map(([name, value, tone]) => (
          <div key={name} className={`ln-card lg-tally-${tone}`}>
            <dt>{name}</dt>
            <dd className="lg-num">{value}</dd>
          </div>
        ))}
      </dl>
      <Seg<View> label={SP.showOnly} value={view} onChange={setView} items={[{ id: "all", label: SP.all }, ...(held ? [] : [{ id: "wrong" as const, label: SP.wrong }]), { id: "skipped", label: SP.skipped }]} />
      {shown.length === 0 ? <p className="ln-faint">{SP.nothing}</p> : null}
      <ol className="lg-review">
        {shown.map(({ item, i }) => (
          <li key={i} className="ln-card ln-card-pad">
            <Reviewed n={i + 1} item={item} q={attempt.questions[i] ?? null} answer={attempt.answers[i] ?? ""} level={level} />
          </li>
        ))}
      </ol>
    </div>
  );
}

const WORD: Readonly<Record<QuestionResult["outcome"], string>> = { right: SP.right, partly: SP.partly, wrong: SP.wrong, skipped: SP.skipped, void: SP.removed, held: SP.held };

function Reviewed({ n, item, q, answer, level }: { readonly n: number; readonly item: QuestionResult; readonly q: AttemptQuestion | null; readonly answer: string; readonly level: 1 | 2 }) {
  const H = level === 1 ? "h2" : "h3";
  const good = item.outcome === "right";
  const plain = item.outcome === "skipped" || item.outcome === "held";
  if (q === null) return <p>{SP.removed}</p>;
  return (
    <>
      <div className="lg-q-head">
        <H className="ln-h3" lang={langOf(q.textLanguage)}>
          {n}. {q.title}
        </H>
        <span className={`lg-outcome ${good ? "lg-ok" : plain ? "" : "lg-bad"}`}>
          {good ? <Tick aria-hidden="true" /> : plain ? null : <Cross aria-hidden="true" />}
          {WORD[item.outcome]}
          {item.awarded === null ? "" : ` · ${fill(SP.awarded, { n: item.awarded, max: q.marks })}`}
        </span>
      </div>
      <Asked q={q} solution={item.solution}>
        {q.question.kind === "mcq" ? <Options question={q.question} answer={answer} rightKey={item.key} /> : null}
        <p className="lg-said">
          <span>
            {SP.yours}: <b>{answer === "" ? SP.none : answerText(q.question, answer)}</b>
          </span>
          {item.key === null ? null : (
            <span>
              {SP.theRight}: <b>{answerText(q.question, item.key)}</b>
            </span>
          )}
        </p>
        {item.closed ? <p className="ln-faint lg-small">{SP.closed}</p> : item.solution === null ? <p className="ln-faint lg-small">{SP.noSolution}</p> : null}
      </Asked>
    </>
  );
}

/** The options as they were, the right one and the learner's marked in words and with an icon. */
function Options({ question, answer, rightKey }: { readonly question: Extract<CandidateQuestion, { kind: "mcq" }>; readonly answer: string; readonly rightKey: string | null }) {
  const right = new Set((rightKey ?? "").split(",").filter((x) => x !== ""));
  const mine = new Set(answer.split(",").filter((x) => x !== ""));
  return (
    <ul className="lg-opts">
      {question.options.map((option, i) => {
        const ok = right.has(String(i));
        const chosen = mine.has(String(i));
        return (
          <li key={`${i}-${option}`} className={ok ? "lg-opt-right" : chosen && rightKey !== null ? "lg-opt-wrong" : ""}>
            <span className="ln-choice-letter" aria-hidden="true">
              {letterOf(i)}
            </span>
            <span className="ln-grow" data-content>
              <OptionText text={option} />
            </span>
            {ok ? (
              <span className="lg-opt-say">
                <Tick aria-hidden="true" />
                {SP.isRight}
              </span>
            ) : null}
            {chosen ? <span className="lg-opt-say">{SP.isYours}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
