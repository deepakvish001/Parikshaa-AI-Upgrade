import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Flag, RotateCcw } from "lucide-react";
import { Empty, Ring } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { ApiError } from "../api.ts";
import type { Problem, ProblemSummary, Standing, Submission } from "../practice/client.ts";
import { answerText, ChoiceField, letterOf, RightAnswer, statementBody } from "./choice.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, SoonTag, useLearnData, useOnline, useProblem, useProblemSet, useSubmissions, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, icon, Lock, Sparkles } from "./icons.tsx";
import { PageHead } from "./page-head.tsx";
import { areaOfSection } from "./question-areas.ts";
import { aptitudeOf, isChoiceProblem, missesOf, sectionName } from "./questions.ts";
import type { Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import { langOf, servedIn, shownIn, useTextLang, type TextLang } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { QuestionFigures, RichSourcesProvider, RichText, sourcesOf } from "./visuals.tsx";
import "./learn-aptitude.css";
import "./quiz.css";

/**
 * Questions answered one at a time (tracker row 140, K2-8), as the approved mock has it (docs/learn/mock-v7, quiz.js): a
 * topic's (`aptitude/<section-topic>`, `core-cs/<section-topic>`), the learner's misses (`aptitude/misses`: every one tried
 * and not yet right) and ten at random (`aptitude/quick`). On the site's own choice and number problems, through what the
 * practice API already does:
 *
 * - `GET /problems`: every problem with its kind, tags and the learner's standing (questions.ts sorts them);
 * - the question (`GET /problems/<problem>`: its stem and passage in the brand's Markdown, never HTML), its choices with
 *   their letters, and Check (`POST …/submit`): right or not on the option chosen, and the explanation;
 * - beside it the time on this page, every question by number (right, tried, marked, on show; in words too) and Finish,
 *   which sums up what was answered. The keys A to D choose, Enter checks and goes on.
 *
 * The explanation keeps the API's rules: it opens on a right answer or after three wrong ones, and stays shut while a
 * contest with the question runs. A wrong answer never shows which option is right. Earlier answers come from
 * `GET …/submissions`; Sahayak answers on the question on show.
 *
 * Questions come in the learner's reading language (tracker row 142q, H5/H6): the card's head has the switch (`EN | HG`,
 * TextLang.tsx) when the question has both, and a switch keeps the option chosen (by its index) and the last check while the
 * other language comes, and if it does not come (data.tsx). The card's heading is the question's own title, so it turns
 * with the stem.
 *
 * A timed paper marked as a whole is a set or a mock (set-player.tsx).
 */

export const AP = {
  missesTitle: ["Your mistakes"],
  missesNone: ["No mistakes left"],
  missesNoneBody: ["Every question you tried, you have got right. Pick a topic for more."],
  quickTitle: ["Quick 10"],
  missingTitle: ["This topic is not here"],
  missingBody: ["It may have been renamed or taken down. Pick another topic."],
  back: ["Back to {page}"],
  palette: ["Questions"],
  qState: ["Question {n}: {state}"],
  stRight: ["right"],
  stTried: ["tried, not right yet"],
  stOpen: ["not tried"],
  stNow: ["on show"],
  stMarked: ["marked"],
  legendRight: ["Right"],
  legendTried: ["Wrong"],
  legendMarked: ["Marked"],
  questionOf: ["Question {n} of {total}"],
  answer: ["Your answer"],
  check: ["Check"],
  checking: ["Checking…"],
  signInToCheck: ["Sign in to check your answer"],
  offline: ["Offline: you can read; Check waits for the network."],
  queued: ["No network: your answer is kept and goes when you are back online."],
  right: ["Right"],
  wrong: ["Not right"],
  coins: ["+{n} coins"],
  ask: ["Ask Sahayak"],
  askWhy: ["Why not? Ask Sahayak"],
  explanation: ["Explanation"],
  locked: ["The explanation opens once you get it right, or after {n} wrong tries ({done}/{n})."],
  lockedContest: ["The explanation is closed while the contest with this question runs."],
  noExplanation: ["This question has no explanation yet."],
  earlier: ["Your earlier answers"],
  prev: ["Previous"],
  next: ["Next"],
  skip: ["Skip"],
  mark: ["Mark"],
  marked: ["Marked"],
  passage: ["Passage"],
  copy: ["Copy"],
  copied: ["Copied"],
  time: ["Time"],
  finish: ["Finish"],
  seeResult: ["See the result"],
  answered: ["{n} of {total} answered."],
  keys: ["Keys: A to D, Enter."],
  finishNow: ["Finish now?"],
  notAnswered: ["{n} questions are not answered."],
  notAnsweredOne: ["1 question is not answered."],
  keepOn: ["Keep going"],
  // the result
  again: ["Again"],
  doneHere: ["Done"],
  allRight: ["All right"],
  lookAgain: ["{n} questions to look at again"],
  lookAgainOne: ["1 question to look at again"],
  timeIn: ["{time} in all, about {n} s a question"],
  yours: ["Your answers"],
  blank: ["Not answered"],
  youChose: ["You chose {answer}"],
  seeIt: ["Look at it"],
} as const satisfies Record<string, Tri>;

const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const CircleX = icon(
  "circle-x",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>,
);
const ArrowLeft = icon(
  "arrow-left",
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>,
);

/** The page a set is on: its address, and what it is called. */
export interface SetHome {
  readonly base: "aptitude" | "core-cs";
  readonly name: string;
}

function Frame({ home, children }: { readonly home: SetHome; readonly children: ReactNode }) {
  return (
    <div className="ln-stack">
      <PageHead title={home.name} tone={home.base === "aptitude" ? "pink" : "teal"} />
      {children}
    </div>
  );
}

/** `topic`: a topic's address (`aptitude-quant-percentages`), "misses" or "quick". */
export function Questions({ topic, home }: { readonly topic: string; readonly home: SetHome }) {
  const { textLang } = useTextLang();
  const problems = useProblemSet("dsa", true, "questions");
  if (waitingForNetwork(problems)) {
    return (
      <Frame home={home}>
        <Offline waiting />
      </Frame>
    );
  }
  if (problems.isPending) {
    return (
      <Frame home={home}>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (problems.isError) {
    return (
      <Frame home={home}>
        <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} />
      </Frame>
    );
  }
  return <SetPage all={problems.data.problems} topic={topic} home={home} listIn={shownIn(textLang, problems.isPlaceholderData)} />;
}

/** Ten of aptitude's questions (any, where the site has no such section), those not yet right first. */
export function pickQuick(all: readonly ProblemSummary[], random: () => number = Math.random): readonly string[] {
  const choice = all.filter(isChoiceProblem);
  const own = choice.filter((p) => (p.tags[0] ?? "").startsWith("aptitude-"));
  const from = own.length > 0 ? own : choice;
  const shuffled = from.map((p) => ({ p, at: random() + (p.status === "solved" ? 1 : 0) })).sort((a, b) => a.at - b.at);
  return shuffled.slice(0, 10).map(({ p }) => p.slug);
}

/** `listIn`: the language the list on show was read in (its titles'). */
function SetPage({ all, topic, home, listIn }: { readonly all: readonly ProblemSummary[]; readonly topic: string; readonly home: SetHome; readonly listIn: TextLang }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const sections = useMemo(() => aptitudeOf(all), [all]);
  const misses = topic === "misses";
  const quick = topic === "quick";
  // Chosen when the page opened: a miss got right stays in the set, marked right, and the ten stay the same ten.
  const [chosen, setChosen] = useState<readonly string[]>(() => (misses ? missesOf(all).map((p) => p.slug) : quick ? pickQuick(all) : []));
  const found = misses || quick ? null : sections.flatMap((s) => s.topics.map((x) => ({ section: s.id, topic: x }))).find((x) => x.topic.slug === topic);
  if (misses && !signedIn) {
    return (
      <Frame home={home}>
        <SignedOut />
      </Frame>
    );
  }
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const problems = misses || quick ? chosen.flatMap((slug) => bySlug.get(slug) ?? []) : (found?.topic.problems ?? []);
  if (problems.length === 0) {
    return (
      <Frame home={home}>
        <Empty
          title={misses ? t(AP.missesNone) : t(AP.missingTitle)}
          body={misses ? t(AP.missesNoneBody) : t(AP.missingBody)}
          headingLevel={2}
          action={
            <ScreenLink to={home.base} className="ln-btn ln-btn-pri">
              {fill(t(AP.back), { page: home.name })}
            </ScreenLink>
          }
        />
      </Frame>
    );
  }
  const area = found === null || found === undefined ? undefined : areaOfSection(found.section, sectionName);
  // Back to the topic's own folder.
  const back = found === null || found === undefined ? home.base : `${home.base}${area === undefined ? "" : `/${area.id}`}?at=${encodeURIComponent(found.topic.key)}`;
  const name = misses ? t(AP.missesTitle) : quick ? t(AP.quickTitle) : found!.topic.name === "" ? sectionName(found!.section) : found!.topic.name;
  return <QuestionSet key={quick ? chosen.join() : topic} name={name} problems={problems} listIn={listIn} back={back} backName={area?.name ?? home.name} here={`${home.base}/${topic}`} again={quick ? () => setChosen(pickQuick(all)) : null} />;
}

const standingWord = (status: Standing): Tri => (status === "solved" ? AP.stRight : status === "attempted" ? AP.stTried : AP.stOpen);

/** 1:05 */
const clockOf = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** What became of a question while this page is open. */
interface Tried {
  /** The answer as it stands in the field. */
  readonly value: string;
  /** The answer last checked, and whether it was right. */
  readonly checked: { readonly answer: string; readonly right: boolean; readonly words: string } | null;
}
const UNTRIED: Tried = { value: "", checked: null };

/** The question the address asks for (`?q=`). */
const askedQuestion = (): string | null => new URLSearchParams(window.location.search).get("q");

function QuestionSet({ name, problems, listIn, back, backName, here, again }: { readonly name: string; readonly problems: readonly ProblemSummary[]; readonly listIn: TextLang; readonly back: string; readonly backName: string; readonly here: string; readonly again: (() => void) | null }) {
  const { t } = useLearn();
  const id = useId();
  // Opens on the one asked for, else on the first not yet right, else the first.
  const [at, setAt] = useState(() => {
    const asked = problems.findIndex((p) => p.slug === askedQuestion());
    return asked >= 0 ? asked : Math.max(0, problems.findIndex((p) => p.status !== "solved"));
  });
  const [tried, setTried] = useState<Readonly<Record<string, Tried>>>({});
  const [marks, setMarks] = useState<ReadonlySet<string>>(() => new Set());
  const [ended, setEnded] = useState(false);
  const [asking, setAsking] = useState(false);
  const seconds = useRef(0);
  const index = Math.min(at, problems.length - 1);
  const current = problems[index]!;
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const go = useCallback((to: number) => {
    moved.current = true;
    setAt(to);
  }, []);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus({ preventScroll: true });
  }, [index, ended]);
  const total = problems.length;
  const answered = problems.filter((p) => tried[p.slug]?.checked != null).length;
  const finish = () => {
    setAsking(false);
    setEnded(true);
    window.scrollTo(0, 0);
  };
  if (ended) {
    return (
      <Result
        name={name}
        problems={problems}
        tried={tried}
        seconds={seconds.current}
        back={back}
        onLook={(i) => {
          setEnded(false);
          go(i);
        }}
        onAgain={
          again ??
          (() => {
            setTried({});
            setMarks(new Set());
            seconds.current = 0;
            setEnded(false);
            go(0);
          })
        }
      />
    );
  }
  const marked = marks.has(current.slug);
  return (
    <div className="qz">
      <header className="vk-box qz-top">
        <ScreenLink to={back} className="ln-icon-btn" label={fill(t(AP.back), { page: backName })}>
          <ArrowLeft aria-hidden="true" />
        </ScreenLink>
        <h1>{name}</h1>
        <span className="qz-num">{fill(t(AP.questionOf), { n: index + 1, total })}</span>
      </header>
      <div className="qz-in">
        <section className="vk-box qz-q" aria-labelledby={`${id}-q`}>
          <Question
            key={current.slug}
            summary={current}
            listIn={listIn}
            heading={heading}
            headingId={`${id}-q`}
            here={here}
            tried={tried[current.slug] ?? UNTRIED}
            onTried={(change) => setTried((was) => ({ ...was, [current.slug]: { ...(was[current.slug] ?? UNTRIED), ...change } }))}
            mark={
              <button
                type="button"
                className={`ln-btn ln-btn-sm qz-mark${marked ? " qz-marked" : ""}`}
                aria-pressed={marked}
                onClick={() => {
                  const now = new Set(marks);
                  if (marked) now.delete(current.slug);
                  else now.add(current.slug);
                  setMarks(now);
                }}
              >
                <Flag aria-hidden="true" />
                {t(marked ? AP.marked : AP.mark)}
              </button>
            }
            previous={
              <button type="button" className="ln-btn" disabled={index === 0} onClick={() => go(index - 1)}>
                <ArrowLeft aria-hidden="true" />
                {t(AP.prev)}
              </button>
            }
            last={index === total - 1}
            onNext={() => (index === total - 1 ? finish() : go(index + 1))}
          />
        </section>
        <aside className="vk-box qz-side">
          <Clock seconds={seconds} />
          <div className="qz-pal">
            <nav aria-label={t(AP.palette)}>
              <ol>
                {problems.map((p, i) => {
                  const words = [t(standingWord(p.status)), ...(marks.has(p.slug) ? [t(AP.stMarked)] : []), ...(i === index ? [t(AP.stNow)] : [])].join(", ");
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        className={`qz-n${p.status === "solved" ? " qz-y" : p.status === "attempted" ? " qz-x" : ""}${marks.has(p.slug) ? " qz-m" : ""}`}
                        aria-label={fill(t(AP.qState), { n: i + 1, state: words })}
                        title={fill(t(AP.qState), { n: i + 1, state: words })}
                        {...(i === index ? { "aria-current": "step" as const } : {})}
                        onClick={() => go(i)}
                      >
                        {i + 1}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
            <p className="qz-key" aria-hidden="true">
              <span>
                <i className="qz-y" />
                {t(AP.legendRight)}
              </span>
              <span>
                <i className="qz-x" />
                {t(AP.legendTried)}
              </span>
              <span>
                <i className="qz-dot" />
                {t(AP.legendMarked)}
              </span>
            </p>
            <button type="button" className="ln-btn" onClick={() => (answered < total ? setAsking(true) : finish())}>
              {t(AP.finish)}
            </button>
            <p className="qz-small">
              {fill(t(AP.answered), { n: answered, total })} <span className="qz-keys">{t(AP.keys)}</span>
            </p>
          </div>
        </aside>
      </div>
      {asking ? (
        <Dialog label={t(AP.finishNow)} onClose={() => setAsking(false)} className="fo-dlg">
          <h2 className="fo-dlg-h">{t(AP.finishNow)}</h2>
          <p className="fo-dlg-b">{total - answered === 1 ? t(AP.notAnsweredOne) : fill(t(AP.notAnswered), { n: total - answered })}</p>
          <div className="fo-foot">
            <span className="ln-grow" />
            <button type="button" className="ln-btn" onClick={() => setAsking(false)}>
              {t(AP.keepOn)}
            </button>
            <button type="button" className="ln-btn ln-btn-pri" onClick={finish}>
              {t(AP.finish)}
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

/** The time on this page, kept in the caller's ref; it stands still while the page is out of sight. */
function Clock({ seconds }: { readonly seconds: RefObject<number> }) {
  const { t } = useLearn();
  const [now, setNow] = useState(seconds.current);
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden) return;
      seconds.current += 1;
      setNow(seconds.current);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);
  return (
    <div className="qz-clock">
      <p className="qz-small">{t(AP.time)}</p>
      <div role="timer" aria-label={t(AP.time)}>
        {clockOf(now)}
      </div>
    </div>
  );
}

function Result({ name, problems, tried, seconds, back, onLook, onAgain }: { readonly name: string; readonly problems: readonly ProblemSummary[]; readonly tried: Readonly<Record<string, Tried>>; readonly seconds: number; readonly back: string; readonly onLook: (at: number) => void; readonly onAgain: () => void }) {
  const { t } = useLearn();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), []);
  const total = problems.length;
  const right = problems.filter((p) => tried[p.slug]?.checked?.right === true).length;
  const left = total - right;
  return (
    <div className="qz">
      <section className="vk-box">
        <header className="vk-bh">
          <h1 className="ln-grow vk-h" ref={title} tabIndex={-1}>
            {name}
          </h1>
          <button type="button" className="ln-btn" onClick={onAgain}>
            <RotateCcw aria-hidden="true" />
            {t(AP.again)}
          </button>
          <ScreenLink to={back} className="ln-btn ln-btn-pri">
            {t(AP.doneHere)}
          </ScreenLink>
        </header>
        <div className="vk-bb qz-sum">
          <Ring label={t(AP.yours)} valueText={`${right} of ${total} right`} value={right} max={total} size={64} stroke={5} tone={right === total ? "tick" : "pen"}>
            <b>
              {right}/{total}
            </b>
          </Ring>
          <div>
            <h2 className="vk-h">{left === 0 ? t(AP.allRight) : left === 1 ? t(AP.lookAgainOne) : fill(t(AP.lookAgain), { n: left })}</h2>
            <p>{fill(t(AP.timeIn), { time: clockOf(seconds), n: Math.round(seconds / total) })}</p>
          </div>
        </div>
      </section>
      <section className="vk-box" aria-labelledby="qz-yours">
        <header className="vk-bh">
          <h2 id="qz-yours">{t(AP.yours)}</h2>
        </header>
        <ol className="qz-list">
          {problems.map((p, i) => {
            const c = tried[p.slug]?.checked ?? null;
            return (
              <li key={p.slug} className="vk-row">
                <span className={`fo-st${c === null ? "" : c.right ? " fo-st-y" : " fo-st-n"}`} role="img" aria-label={c === null ? t(AP.blank) : t(c.right ? AP.right : AP.wrong)}>
                  {c === null ? null : c.right ? <Tick /> : <Cross />}
                </span>
                <span className="ln-grow">
                  <b data-content>{`${i + 1}. ${p.title}`}</b> <small>{c === null ? t(AP.blank) : fill(t(AP.youChose), { answer: c.words })}</small>
                </span>
                <span className={`pk-lv pk-lv-${p.difficulty}`}>{t(A[p.difficulty])}</span>
                <button type="button" className="ln-btn ln-btn-sm" onClick={() => onLook(i)} aria-label={`${t(AP.seeIt)}: ${p.title}`}>
                  {t(AP.seeIt)}
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
const Tick = icon("tick", <path d="M20 6 9 17l-5-5" />);
const Cross = icon("cross", <path d="M18 6 6 18M6 6l12 12" />);

/** What a failed check says: kept for later offline, or null for the shared error. */
function trouble(error: unknown): Tri | null {
  return error instanceof ApiError && error.code === "queued_offline" ? AP.queued : null;
}

interface OnShow {
  readonly tried: Tried;
  readonly onTried: (change: Partial<Tried>) => void;
  readonly here: string;
  readonly previous: ReactNode;
  readonly last: boolean;
  readonly onNext: () => void;
}

function Question({ summary, listIn, heading, headingId, mark, ...show }: OnShow & { readonly summary: ProblemSummary; readonly listIn: TextLang; readonly heading: RefObject<HTMLHeadingElement | null>; readonly headingId: string; readonly mark: ReactNode }) {
  const { t, setHere } = useLearn();
  const problem = useProblem(summary.slug);
  // Sahayak, opened from the top bar, answers on the question on show.
  useEffect(() => {
    setHere({ kind: "problem", slug: summary.slug, title: summary.title });
    return () => setHere(null);
  }, [summary.slug, summary.title, setHere]);
  return (
    <>
      <header className="vk-bh">
        {/* The question's own title once it has come, so the heading turns language with the stem (and its `lang` is the
            language it came in); till then the list's, in the language the list was read in. */}
        <h2 className="ln-grow" id={headingId} ref={heading} tabIndex={-1} lang={langOf(problem.data?.textLanguage ?? servedIn(listIn, summary.textLanguages))}>
          {problem.data?.title ?? summary.title}
        </h2>
        <TextLangSwitch languages={problem.data?.textLanguages ?? summary.textLanguages} served={problem.data?.textLanguage} compact />
        <span className={`pk-lv pk-lv-${summary.difficulty}`}>{t(A[summary.difficulty])}</span>
        {mark}
      </header>
      {problem.data !== undefined ? (
        <Answering problem={problem.data} refetch={problem.refetch} {...show} />
      ) : (
        <>
          <div className="qz-t">
            {waitingForNetwork(problem) ? <Offline waiting /> : problem.isPending ? <Loading shape="list" /> : <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} headingLevel={3} />}
          </div>
          <footer className="fo-foot">
            {show.previous}
            <span className="ln-grow" />
            {show.last ? null : (
              <button type="button" className="ln-btn" onClick={show.onNext}>
                {t(AP.skip)}
              </button>
            )}
          </footer>
        </>
      )}
    </>
  );
}

/** Whether a key pressed here is for the question: not typed into a field, nor meant for the button or link it is on. */
const forQuestion = (event: KeyboardEvent): boolean => !(event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) && !(event.target instanceof Element && event.target.closest('textarea, select, input:not([type="radio"], [type="checkbox"]), [role="dialog"], [contenteditable="true"]') !== null);

function Answering({ problem, refetch, here, tried, onTried, previous, last, onNext }: OnShow & { readonly problem: Problem; readonly refetch: () => unknown }) {
  const { t, site, openSahayak } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const copy = { label: t(AP.copy), done: t(AP.copied) };
  const q = problem.question;
  const { value, checked } = tried;
  const outcome = useRef<HTMLDivElement>(null);
  const submissions = useSubmissions(signedIn ? problem.slug : null);
  const check = useMutation({
    mutationFn: (answer: string) => client.submit(problem.slug, answer),
    onSuccess: async (verdict, answer) => {
      onTried({ checked: { answer, right: verdict.status === "passed", words: answerText(q, answer) } });
      outcome.current?.focus({ preventScroll: true });
      // The problem (its explanation may open now), the list (the numbers) and the earlier answers.
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const verdict = checked;
  const right = verdict?.right === true;
  const why = check.isError ? trouble(check.error) : null;
  const wrongs = (submissions.data ?? []).filter((s) => s.status !== "passed").length;
  const lang = langOf(problem.textLanguage);
  // The pictures of the stem, the options and the explanation (P25b).
  const sources = useMemo(() => sourcesOf({ kind: "problem", slug: problem.slug }, problem, { refetch: () => void refetch() }), [problem, refetch]);
  const ready = signedIn && online && !check.isPending && value.trim() !== "" && !right;
  const setValue = (next: string) => (right ? undefined : onTried({ value: next }));
  // The keys: a letter chooses (or takes back, where several are right), Enter does what the main button does.
  const press = useRef<(event: KeyboardEvent) => void>(() => undefined);
  press.current = (event) => {
    if (!forQuestion(event)) return;
    const letter = event.key.length === 1 ? event.key.toUpperCase().charCodeAt(0) - 65 : -1;
    if (q.kind === "mcq" && letter >= 0 && letter < q.options.length && letterOf(letter) === event.key.toUpperCase()) {
      event.preventDefault();
      if (!q.multiple) return setValue(String(letter));
      const now = new Set(value === "" ? [] : value.split(","));
      if (now.has(String(letter))) now.delete(String(letter));
      else now.add(String(letter));
      return setValue([...now].map(Number).sort((a, b) => a - b).join(","));
    }
    if (event.key !== "Enter" || (event.target instanceof Element && event.target.closest("button, a, summary") !== null)) return;
    if (right) onNext();
    else if (ready) check.mutate(value);
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => press.current(event);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <RichSourcesProvider value={sources}>
      <div className="qz-t">
        {q.passage === null ? null : (
          <section className="la-passage" aria-labelledby={`${id}-passage`}>
            {q.passage.title === undefined ? (
              <h3 className="ln-eyebrow" id={`${id}-passage`}>
                {t(AP.passage)}
              </h3>
            ) : (
              <h3 className="ln-eyebrow" id={`${id}-passage`} lang={lang}>
                {q.passage.title}
              </h3>
            )}
            <div className="ln-md" data-content lang={lang}>
              <RichText source={q.passage.text} copy={copy} />
              <QuestionFigures images={q.passage.images} passage />
            </div>
          </section>
        )}
        <div className="ln-md qz-s" data-content lang={lang}>
          <RichText source={statementBody(q.stem, problem.title)} copy={copy} />
          <QuestionFigures images={q.images} />
        </div>
        <ChoiceField question={q} value={value} onChange={setValue} label={t(AP.answer)} checked={verdict} disabled={check.isPending} />
      </div>
      <div ref={outcome} tabIndex={-1} className="qz-out">
        {verdict === null ? null : (
          <div className={`la-verdict ${right ? "la-ok" : "la-bad"}`}>
            <p className="la-v-title" role="status">
              {right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
              {right ? t(AP.right) : t(AP.wrong)}
              {check.data?.reward === undefined || check.data.reward.coins <= 0 ? null : <span className="ln-badge la-coins">{fill(t(AP.coins), { n: check.data.reward.coins })}</span>}
            </p>
            <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={() => openSahayak({ kind: "problem", slug: problem.slug, title: problem.title, ...(right ? {} : { why: true }) })}>
              <Sparkles aria-hidden="true" />
              {right ? t(AP.ask) : t(AP.askWhy)}
              <SoonTag />
            </button>
          </div>
        )}
        {!check.isError ? null : why === null ? (
          <Failed error={check.error} onRetry={() => check.mutate(value)} headingLevel={3} />
        ) : (
          <p className="ln-notice ln-notice-info" role="status">
            {t(why)}
          </p>
        )}
      </div>
      <div className="qz-ex">
        <Explanation problem={problem} wrongs={wrongs} />
        {signedIn ? <Earlier problem={problem} submissions={submissions.data ?? []} /> : null}
      </div>
      <footer className="fo-foot">
        {previous}
        {online ? null : (
          <span className="ln-faint la-small" role="status">
            {t(AP.offline)}
          </span>
        )}
        <span className="ln-grow" />
        {right || last ? null : (
          <button type="button" className="ln-btn" onClick={onNext}>
            {t(verdict === null ? AP.skip : AP.next)}
          </button>
        )}
        {right || (last && verdict !== null && value === verdict.answer) ? (
          <button type="button" className="ln-btn ln-btn-pri" onClick={onNext}>
            {t(last ? AP.seeResult : AP.next)}
            {last ? null : <ArrowRight aria-hidden="true" />}
          </button>
        ) : signedIn ? (
          <button type="button" className="ln-btn ln-btn-pri" disabled={!ready} onClick={() => check.mutate(value)}>
            {check.isPending ? t(AP.checking) : t(AP.check)}
          </button>
        ) : (
          <ScreenLink to={`signin?next=${encodeURIComponent(here)}`} className="ln-btn ln-btn-pri">
            {t(AP.signInToCheck)}
          </ScreenLink>
        )}
      </footer>
    </RichSourcesProvider>
  );
}

function Explanation({ problem, wrongs }: { readonly problem: Problem; readonly wrongs: number }) {
  const { t } = useLearn();
  const id = useId();
  const copy = { label: t(AP.copy), done: t(AP.copied) };
  if (problem.editorial !== null) {
    return (
      <section className="la-sol" aria-labelledby={`${id}-sol`}>
        <h3 className="la-sol-h" id={`${id}-sol`}>
          <BookOpen aria-hidden="true" />
          {t(AP.explanation)}
        </h3>
        <RightAnswer problem={problem} />
        <div className="ln-md" data-content lang={langOf(problem.textLanguage)}>
          <RichText source={problem.editorial} copy={copy} />
        </div>
      </section>
    );
  }
  if (!problem.editorialLocked) return <p className="ln-faint la-small la-sol-none">{t(AP.noExplanation)}</p>;
  return (
    <p className="la-locked">
      <Lock aria-hidden="true" />
      <span>{problem.contest !== null ? t(AP.lockedContest) : fill(t(AP.locked), { n: 3, done: Math.min(wrongs, 3) })}</span>
    </p>
  );
}

function Earlier({ problem, submissions }: { readonly problem: Problem; readonly submissions: readonly Submission[] }) {
  const { t } = useLearn();
  const id = useId();
  if (submissions.length === 0) return null;
  const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  return (
    <section className="la-earlier" aria-labelledby={`${id}-e`}>
      <h3 className="ln-eyebrow" id={`${id}-e`}>
        {t(AP.earlier)}
      </h3>
      <ul>
        {submissions.slice(0, 5).map((s) => {
          const ok = s.status === "passed";
          return (
            <li key={s.id} className={ok ? "la-ok" : "la-bad"}>
              {ok ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
              <b className="la-mono">{answerText(problem.question, s.answer)}</b>
              <span>{t(ok ? AP.right : AP.wrong)}</span>
              <span className="ln-faint la-small ln-dated">{when.format(new Date(s.createdAt))}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
