import { useEffect, useId, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookText, Brain, Sigma } from "lucide-react";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import type { Problem, ProblemSummary, Standing, Submission } from "../practice/client.ts";
import { answerText, ChoiceField, statementBody } from "./choice.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, SoonTag, useLearnData, useOnline, useProblem, useProblems, useSubmissions, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, icon, ListChecks, Lock, Sparkles, Target, type LearnIcon } from "./icons.tsx";
import { PageHead } from "./page-head.tsx";
import { screenById, type Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import { langOf, servedIn, shownIn, useTextLang, type TextLang } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { QuestionFigures, RichSourcesProvider, RichText, sourcesOf } from "./visuals.tsx";
import { tagWords } from "./tag-words.ts";
import "./learn-aptitude.css";

/**
 * Aptitude (tracker row 140, K2-8; the mock's `AptitudeBody` and `AptSetBody`,
 * docs/learn/mock-v3/app/src/screens/aptitude.tsx) on the site's own choice
 * and number problems, through what the practice API already does:
 *
 * - `GET /problems`: every problem with its kind, tags and the learner's
 *   standing. A choice (`mcq`) or number (`numeric`) problem is aptitude
 *   here: its first tag is its section, its second its topic (the content
 *   kit and the starter packs tag them so; CS fundamentals as subject, topic).
 *   A lesson's quiz questions stay in their lesson.
 * - The hub (`aptitude`): each section a card, each topic a row with how many
 *   the learner got right; how many right and wrong in all; the misses.
 * - A topic's set (`aptitude/<topic>`) and the misses (`aptitude/misses`,
 *   every one tried and not yet right): a palette (right, tried, now, in
 *   words too), one question at a time (`GET /problems/<problem>`: the stem
 *   and passage in the brand's Markdown, never HTML), Check (`POST …/submit`),
 *   then right or not on the option chosen, and the explanation.
 *
 * The explanation keeps the API's rules: it opens on a right answer or after
 * three wrong ones, and stays shut while a contest with the question runs. A
 * wrong answer never shows which option is right. Earlier answers come from
 * `GET …/submissions`; Sahayak answers on the question on show.
 *
 * Questions come in the learner's reading language (tracker row 142q, H5/H6):
 * the card's head has the switch (`EN | HG`, TextLang.tsx) when the question
 * has both, and a switch keeps the option chosen (by its index) and the last
 * check while the other language comes, and if it does not come (data.tsx).
 * The card's heading is the question's own title, so it turns with the stem.
 *
 * Not here (no backend yet, Kadam 3/4): timed sets and mocks in an exam's
 * pattern, seconds per question against a target, analysis by topic, and
 * company patterns.
 */

export const AP = {
  eyebrow: ["Aptitude"],
  title: ["Fast, and right the first time."],
  sub: ["Questions by section and topic. Check each answer; the explanation opens once you get it right, or after three tries."],
  summary: ["{right} of {n} right · {wrong} still wrong"],
  misses: ["Retry your misses ({n})"],
  sectionRight: ["{right} of {n} right"],
  topicMeter: ["{topic}: {right} of {n} right"],
  signedOut: ["You are not signed in, so the topics show without what you got right."],
  signIn: ["Sign in"],
  noneTitle: ["No aptitude questions here yet"],
  noneBody: ["When the site's team adds choice or number questions (a starter pack, or a bulk upload), they show here by topic."],
  toPractice: ["Open Practice"],
  other: ["Other questions"],
  // the set
  back: ["Aptitude"],
  missesTitle: ["Your misses"],
  missesSub: ["Every question you tried and have not got right yet."],
  missesNone: ["No misses left"],
  missesNoneBody: ["Every question you tried, you have got right. Pick a topic for more."],
  missingTitle: ["This topic is not here"],
  missingBody: ["It may have been renamed or taken down. Pick another from Aptitude."],
  palette: ["Questions"],
  qState: ["Question {n}: {state}"],
  stRight: ["right"],
  stTried: ["tried, not right yet"],
  stOpen: ["not tried"],
  stNow: ["on show"],
  legendRight: ["Right"],
  legendTried: ["Tried"],
  legendNow: ["Now"],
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
  done: ["Back to Aptitude"],
  passage: ["Passage"],
  copy: ["Copy"],
  copied: ["Copied"],
} as const satisfies Record<string, Tri>;

/** The content kit's sections (docs/content/schema/mcq.schema.json), named; anything else shows its own tag. */
const SECTION_NAMES: Readonly<Record<string, Tri>> = {
  "aptitude-quant": ["Quantitative aptitude"],
  "aptitude-logical": ["Logical reasoning"],
  "aptitude-verbal": ["Verbal ability"],
  "cs-cn": ["Computer networks"],
  "cs-os": ["Operating systems"],
  "cs-dbms": ["DBMS"],
  "cs-oop": ["Object-oriented programming"],
  "cs-lld": ["Low-level design"],
  "sd-hld": ["High-level design"],
  "sql-concept": ["SQL"],
  "dsa-concept": ["Data structures and complexity"],
  "lang-c": ["Read the code: C"],
  "lang-cpp": ["Read the code: C++"],
  "lang-java": ["Read the code: Java"],
  "lang-python": ["Read the code: Python"],
  "lang-javascript": ["Read the code: JavaScript"],
};
/** Aptitude's own sections first, then reading code, then core CS, in this order; the rest as the site has them. */
const FIRST = ["aptitude-quant", "aptitude-logical", "aptitude-verbal", "lang-c", "lang-cpp", "lang-java", "lang-python", "lang-javascript", "cs-os", "cs-dbms", "sql-concept", "cs-cn", "cs-oop", "dsa-concept"];
const LEVEL = { easy: 0, medium: 1, hard: 2 } as const;
/** A section's icon and tone: the mock's (Sigma pen, Brain ai, BookText teal); any other section a list. */
const SECTION_LOOK: Readonly<Record<string, readonly [LearnIcon, string]>> = {
  "aptitude-quant": [Sigma, "pen"],
  "aptitude-logical": [Brain, "ai"],
  "aptitude-verbal": [BookText, "teal"],
};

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
const Send = icon(
  "send",
  <>
    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
    <path d="m21.854 2.147-10.94 10.939" />
  </>,
);

/* ---------------- sections and topics from the problems ---------------- */

export interface AptTopic {
  /** Its address under `aptitude/`: section and topic, as a slug. */
  readonly slug: string;
  readonly name: string;
  readonly problems: readonly ProblemSummary[];
}

export interface AptSection {
  /** Its tag (`aptitude-quant`), or "" for questions without tags. */
  readonly id: string;
  readonly topics: readonly AptTopic[];
}

/**
 * The first tag of a lesson's quiz question: its course (content-publish.ts; docs/content/schema/lesson.schema.json).
 * It asks about its lesson, and is asked there. The lang-* courses are left out: a "Read the code" question has the
 * same first tag.
 */
const LESSON_COURSES: ReadonlySet<string> = new Set(["dsa", "sql", "cn", "os", "dbms", "lld", "ood", "hld"]);

/** A choice or number question to practise here: never a lesson's quiz question. */
export const isChoiceProblem = (p: ProblemSummary): boolean => (p.kind === "mcq" || p.kind === "numeric") && !LESSON_COURSES.has(p.tags[0] ?? "");

export { tagWords };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/, "");

/** The site's choice and number problems by section (the first tag) and topic (the second, else the first), in the site's order; a topic's own from easy to hard. */
export function aptitudeOf(all: readonly ProblemSummary[]): readonly AptSection[] {
  const sections = new Map<string, Map<string, { name: string; problems: ProblemSummary[] }>>();
  for (const p of all.filter(isChoiceProblem)) {
    const section = p.tags[0] ?? "";
    const topic = p.tags[1] ?? p.tags[0] ?? "";
    const topics = sections.get(section) ?? new Map<string, { name: string; problems: ProblemSummary[] }>();
    sections.set(section, topics);
    const slug = slugify(`${section} ${topic}`) || "questions";
    const entry = topics.get(slug) ?? { name: topic === "" ? "" : tagWords(topic), problems: [] };
    topics.set(slug, entry);
    entry.problems.push(p);
  }
  const rank = (id: string) => (FIRST.includes(id) ? FIRST.indexOf(id) : FIRST.length + (id === "" ? 1 : 0));
  return [...sections.entries()]
    .map(([id, topics]) => ({ id, topics: [...topics.entries()].map(([slug, t]) => ({ slug, name: t.name, problems: t.problems.sort((a, b) => LEVEL[a.difficulty] - LEVEL[b.difficulty]) })) }))
    .sort((a, b) => rank(a.id) - rank(b.id));
}

const rightOf = (problems: readonly ProblemSummary[]) => problems.filter((p) => p.status === "solved").length;
const missesOf = (problems: readonly ProblemSummary[]) => problems.filter((p) => isChoiceProblem(p) && p.status === "attempted");

function useSectionName(): (id: string) => string {
  const { t } = useLearn();
  return (id) => (id === "" ? t(AP.other) : Object.hasOwn(SECTION_NAMES, id) ? t(SECTION_NAMES[id]!) : tagWords(id));
}

/* ---------------- the screen ---------------- */

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  return (
    <div className="ln-stack">
      <PageHead title={t(screenById("aptitude")?.title ?? AP.eyebrow)} tone="pink" picture="math" />
      {children}
    </div>
  );
}

/** `topic` null: the hub; "misses": every question tried and not right yet; else a topic's set. */
export function Aptitude({ topic }: { readonly topic: string | null }) {
  const { textLang } = useTextLang();
  const problems = useProblems();
  if (waitingForNetwork(problems)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (problems.isPending) {
    return (
      <Frame>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (problems.isError) {
    return (
      <Frame>
        <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} />
      </Frame>
    );
  }
  if (topic === null) return <Hub all={problems.data} />;
  return <SetPage all={problems.data} topic={topic} listIn={shownIn(textLang, problems.isPlaceholderData)} />;
}

function Hub({ all }: { readonly all: readonly ProblemSummary[] }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const id = useId();
  const sectionName = useSectionName();
  const sections = useMemo(() => aptitudeOf(all), [all]);
  const questions = all.filter(isChoiceProblem);
  const right = rightOf(questions);
  const misses = missesOf(questions);
  return (
    <div className="ln-stack">
      {online ? null : <Offline />}
      <PageHead title={t(AP.title)} sub={t(AP.sub)} eyebrow={t(AP.eyebrow)} tone="pink" picture="math">
        {signedIn && misses.length > 0 ? (
          <ScreenLink to="aptitude/misses" className="ln-btn ln-btn-pri">
            <Target aria-hidden="true" />
            {fill(t(AP.misses), { n: misses.length })}
          </ScreenLink>
        ) : null}
        {signedIn && questions.length > 0 ? <p className="la-summary">{fill(t(AP.summary), { right, n: questions.length, wrong: misses.length })}</p> : null}
      </PageHead>

      {signedIn ? null : (
        <p className="ln-notice ln-notice-info">
          <span className="ln-grow">{t(AP.signedOut)}</span>
          <ScreenLink to="signin?next=aptitude" className="ln-btn ln-btn-sm ln-btn-pri">
            {t(AP.signIn)}
          </ScreenLink>
        </p>
      )}

      {sections.length === 0 ? (
        <Empty
          title={t(AP.noneTitle)}
          body={t(AP.noneBody)}
          headingLevel={2}
          action={
            <ScreenLink to="practice" className="ln-btn ln-btn-pri">
              {t(AP.toPractice)}
            </ScreenLink>
          }
        />
      ) : (
        <div className="la-sections">
          {sections.map((section, i) => {
            const inSection = section.topics.flatMap((x) => x.problems);
            return (
              <section key={section.id} className="ln-card la-section" aria-labelledby={`${id}-s${i}`}>
                <div className="la-section-h">
                  <SectionIcon id={section.id} />
                  <h2 className="ln-h3 ln-grow" id={`${id}-s${i}`}>
                    {sectionName(section.id)}
                  </h2>
                  {signedIn ? <span className="la-num ln-faint">{fill(t(AP.sectionRight), { right: rightOf(inSection), n: inSection.length })}</span> : null}
                </div>
                <ul className="la-topics">
                  {section.topics.map((x) => {
                    const done = rightOf(x.problems);
                    const name = x.name === "" ? sectionName(section.id) : x.name;
                    return (
                      <li key={x.slug}>
                        <ScreenLink to={`aptitude/${x.slug}`} className="la-topic">
                          <span className="la-topic-name">{name}</span>
                          <Meter
                            label={fill(t(AP.topicMeter), { topic: name, right: done, n: x.problems.length })}
                            value={done}
                            max={Math.max(1, x.problems.length)}
                            size="thin"
                            tone={done === x.problems.length ? "tick" : "pen"}
                            className="la-topic-meter"
                          />
                          <span className="la-num ln-faint">
                            {done}/{x.problems.length}
                          </span>
                          <ArrowRight aria-hidden="true" className="la-topic-go" />
                        </ScreenLink>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SectionIcon({ id }: { readonly id: string }) {
  const [Icon, tone] = SECTION_LOOK[id] ?? [ListChecks, "ink"];
  return (
    <span className={`la-section-ic la-tone-${tone}`} aria-hidden="true">
      <Icon aria-hidden="true" />
    </span>
  );
}

/* ---------------- a set: a topic's questions, or the misses ---------------- */

/** `listIn`: the language the list on show was read in (its titles'). */
function SetPage({ all, topic, listIn }: { readonly all: readonly ProblemSummary[]; readonly topic: string; readonly listIn: TextLang }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const sectionName = useSectionName();
  const sections = useMemo(() => aptitudeOf(all), [all]);
  const misses = topic === "misses";
  // The misses are the ones tried and not yet right when the set opened: one got right stays in it, marked right.
  const [missed] = useState(() => new Set(missesOf(all).map((p) => p.slug)));
  const found = misses ? null : sections.flatMap((s) => s.topics.map((x) => ({ section: s.id, topic: x }))).find((x) => x.topic.slug === topic);
  const back = (
    <ScreenLink to="aptitude" className="ln-btn ln-btn-sm ln-btn-ghost la-back">
      <ArrowLeft aria-hidden="true" />
      {t(AP.back)}
    </ScreenLink>
  );
  if (misses && !signedIn) {
    return (
      <div className="ln-stack">
        <div className="la-top">{back}</div>
        <PageHead title={t(AP.missesTitle)} tone="pink" />
        <SignedOut />
      </div>
    );
  }
  const problems = misses ? all.filter((p) => missed.has(p.slug)) : (found?.topic.problems ?? []);
  if (problems.length === 0) {
    return (
      <div className="ln-stack">
        <div className="la-top">{back}</div>
        <PageHead title={misses ? t(AP.missesTitle) : t(AP.missingTitle)} tone="pink" />
        <Empty
          title={misses ? t(AP.missesNone) : t(AP.missingTitle)}
          body={misses ? t(AP.missesNoneBody) : t(AP.missingBody)}
          headingLevel={2}
          action={
            <ScreenLink to="aptitude" className="ln-btn ln-btn-pri">
              {t(AP.done)}
            </ScreenLink>
          }
        />
      </div>
    );
  }
  const name = misses ? t(AP.missesTitle) : found!.topic.name === "" ? sectionName(found!.section) : found!.topic.name;
  const sub = misses ? t(AP.missesSub) : sectionName(found!.section);
  return <QuestionSet key={topic} name={name} sub={sub} problems={problems} listIn={listIn} back={back} here={misses ? "aptitude/misses" : `aptitude/${topic}`} />;
}

function standingWord(status: Standing): Tri {
  return status === "solved" ? AP.stRight : status === "attempted" ? AP.stTried : AP.stOpen;
}

function QuestionSet({
  name,
  sub,
  problems,
  listIn,
  back,
  here,
}: {
  readonly name: string;
  readonly sub: string;
  readonly problems: readonly ProblemSummary[];
  readonly listIn: TextLang;
  readonly back: ReactNode;
  readonly here: string;
}) {
  const { t } = useLearn();
  const id = useId();
  // Opens on the first not yet right, else the first.
  const [at, setAt] = useState(() => Math.max(0, problems.findIndex((p) => p.status !== "solved")));
  const index = Math.min(at, problems.length - 1);
  const current = problems[index]!;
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
  }, [index]);
  const right = rightOf(problems);
  return (
    <div className="ln-stack la-set">
      <div className="la-top">
        {back}
        <span className="la-num ln-faint">{fill(t(AP.sectionRight), { right, n: problems.length })}</span>
      </div>
      <header className="la-set-head">
        <p className="ln-eyebrow">{sub}</p>
        <h1 className="ln-page-h1">{name}</h1>
      </header>
      <nav className="la-pal-wrap" aria-label={t(AP.palette)}>
        <ol className="la-pal">
          {problems.map((p, i) => {
            const state = i === index ? "now" : p.status === "solved" ? "ok" : p.status === "attempted" ? "bad" : "open";
            const words = `${t(standingWord(p.status))}${i === index ? `, ${t(AP.stNow)}` : ""}`;
            return (
              <li key={p.slug}>
                <button
                  type="button"
                  className={`la-qn la-qn-${state}${p.status === "solved" ? " la-qn-right" : p.status === "attempted" ? " la-qn-tried" : ""}`}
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
        <p className="la-legend ln-faint" aria-hidden="true">
          <span>
            <i className="la-key la-qn-right" />
            {t(AP.legendRight)}
          </span>
          <span>
            <i className="la-key la-qn-tried" />
            {t(AP.legendTried)}
          </span>
          <span>
            <i className="la-key la-qn-now" />
            {t(AP.legendNow)}
          </span>
        </p>
      </nav>
      <section className="la-q" aria-labelledby={`${id}-q`}>
        <Question key={current.slug} summary={current} listIn={listIn} position={index + 1} total={problems.length} heading={heading} headingId={`${id}-q`} here={here} />
        <div className="la-q-nav">
          <button type="button" className="ln-btn" disabled={index === 0} onClick={() => go(index - 1)}>
            <ArrowLeft aria-hidden="true" />
            {t(AP.prev)}
          </button>
          <span className="ln-grow" />
          {index < problems.length - 1 ? (
            <button type="button" className="ln-btn ln-btn-pri" onClick={() => go(index + 1)}>
              {t(AP.next)}
              <ArrowRight aria-hidden="true" />
            </button>
          ) : (
            <ScreenLink to="aptitude" className="ln-btn ln-btn-pri">
              {t(AP.done)}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
        </div>
      </section>
    </div>
  );
}

/** What a failed check says: kept for later offline, or null for the shared error. */
function trouble(error: unknown): Tri | null {
  return error instanceof ApiError && error.code === "queued_offline" ? AP.queued : null;
}

function Question({
  summary,
  listIn,
  position,
  total,
  heading,
  headingId,
  here,
}: {
  readonly summary: ProblemSummary;
  readonly listIn: TextLang;
  readonly position: number;
  readonly total: number;
  readonly heading: RefObject<HTMLHeadingElement | null>;
  readonly headingId: string;
  readonly here: string;
}) {
  const { t, setHere } = useLearn();
  const problem = useProblem(summary.slug);
  // Sahayak, opened from the top bar, answers on the question on show.
  useEffect(() => {
    setHere({ kind: "problem", slug: summary.slug, title: summary.title });
    return () => setHere(null);
  }, [summary.slug, summary.title, setHere]);
  const head = (
    <div className="la-q-head">
      <span className="ln-eyebrow">{fill(t(AP.questionOf), { n: position, total })}</span>
      <span className="la-q-tools">
        <TextLangSwitch languages={problem.data?.textLanguages ?? summary.textLanguages} served={problem.data?.textLanguage} compact />
        <span className={`ln-badge la-lvl la-lvl-${summary.difficulty}`}>{t(A[summary.difficulty])}</span>
      </span>
    </div>
  );
  // The question's own title once it has come, so the heading turns language with the stem (and its `lang` is the
  // language it came in); till then the list's, in the language the list was read in.
  const title = (
    <h2 className="la-q-title" id={headingId} ref={heading} tabIndex={-1} lang={langOf(problem.data?.textLanguage ?? servedIn(listIn, summary.textLanguages))}>
      {problem.data?.title ?? summary.title}
    </h2>
  );
  if (waitingForNetwork(problem)) {
    return (
      <>
        {head}
        {title}
        <Offline waiting />
      </>
    );
  }
  if (problem.isPending) {
    return (
      <>
        {head}
        {title}
        <Loading shape="list" />
      </>
    );
  }
  if (problem.isError) {
    return (
      <>
        {head}
        {title}
        <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} headingLevel={3} />
      </>
    );
  }
  return (
    <>
      {head}
      {title}
      <Answering problem={problem.data} refetch={problem.refetch} here={here} />
    </>
  );
}

function Answering({ problem, refetch, here }: { readonly problem: Problem; readonly refetch: () => unknown; readonly here: string }) {
  const { t, site, openSahayak } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const copy = { label: t(AP.copy), done: t(AP.copied) };
  const q = problem.question;
  const [value, setValue] = useState("");
  const outcome = useRef<HTMLDivElement>(null);
  const submissions = useSubmissions(signedIn ? problem.slug : null);
  const check = useMutation({
    mutationFn: (answer: string) => client.submit(problem.slug, answer),
    onSuccess: async () => {
      outcome.current?.focus({ preventScroll: true });
      // The problem (its explanation may open now), the list (the palette) and the earlier answers.
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const verdict = check.data;
  const right = verdict?.status === "passed";
  const why = check.isError ? trouble(check.error) : null;
  const wrongs = (submissions.data ?? []).filter((s) => s.status !== "passed").length;
  const lang = langOf(problem.textLanguage);
  // The pictures of the stem, the options and the explanation (P25b).
  const sources = useMemo(() => sourcesOf({ kind: "problem", slug: problem.slug }, problem, { refetch: () => void refetch() }), [problem, refetch]);
  return (
    <RichSourcesProvider value={sources}>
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
      <div className="ln-md la-stem" data-content lang={lang}>
        <RichText source={statementBody(q.stem, problem.title)} copy={copy} />
        <QuestionFigures images={q.images} />
      </div>
      <ChoiceField question={q} value={value} onChange={setValue} label={t(AP.answer)} checked={verdict === undefined ? null : { answer: check.variables ?? "", right }} disabled={check.isPending} />
      <div className="lap-check">
        {signedIn ? (
          <button type="button" className="ln-btn ln-btn-pri" disabled={!online || check.isPending || value.trim() === ""} onClick={() => check.mutate(value)}>
            <Send aria-hidden="true" />
            {check.isPending ? t(AP.checking) : t(AP.check)}
          </button>
        ) : (
          <ScreenLink to={`signin?next=${encodeURIComponent(here)}`} className="ln-btn ln-btn-pri">
            {t(AP.signInToCheck)}
          </ScreenLink>
        )}
        {online ? null : (
          <span className="ln-faint la-small" role="status">
            {t(AP.offline)}
          </span>
        )}
      </div>
      <div ref={outcome} tabIndex={-1} className="la-out">
        {verdict === undefined ? null : (
          <div className={`la-verdict ${right ? "la-ok" : "la-bad"}`}>
            <p className="la-v-title" role="status">
              {right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
              {right ? t(AP.right) : t(AP.wrong)}
              {verdict.reward === undefined || verdict.reward.coins <= 0 ? null : <span className="ln-badge la-coins">{fill(t(AP.coins), { n: verdict.reward.coins })}</span>}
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
      <Explanation problem={problem} wrongs={wrongs} />
      {signedIn ? <Earlier problem={problem} submissions={submissions.data ?? []} /> : null}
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
