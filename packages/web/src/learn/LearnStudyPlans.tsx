import { useId, useState } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { COMPANY_MOCKS_TRACK, isPlanGroup, PLAN_GROUPS, type CourseCard, type SheetCard, type StageTestRow } from "@parikshaa/core/browser";
import { isOff, plural, useStageTests, type TestList } from "./api-stage-tests.ts";
import { CardGrid, CatalogSection, sizeOf } from "./catalog-cards.tsx";
import { lookOf, partsOf } from "./catalog-look.ts";
import { useCatalogIndex } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Before, ChevronRight, SignedOutLine, type Read } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useOnline, useSettings, useSite, waitingForNetwork } from "./data.tsx";
import { art, PageHead } from "./page-head.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById, type Tri } from "./screens.ts";
import { ContestRow } from "./stage-test-parts.tsx";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./learn-study-plans.css";

/**
 * Study Plans, as the approved mock has it (docs/learn/mock-v6): which way to go, then the courses by part and the short
 * lists to follow by section (@parikshaa/core learn-plans.ts; docs/content/STUDY-PLANS.md), and the company-style mocks.
 * A plan is a live sheet of the catalog whose `group` is a section's; it opens the sheet's own page. The mocks are
 * practice contests of one track, a company's to a card that opens in place; they are there while the site's switch
 * `stageTests` is on, and their start and result are the stage tests' pages.
 * Open to anyone: signed out, without the learner's progress.
 */

export const SP = {
  title: "Study Plans",
  sub: "Start with a language, go on to DSA, then compete. Pick a plan, solve a little every day, and see how far you are.",
  signedOut: "You are not signed in, so the plans show without your progress.",
  goOn: "Go on with",
  goOnAbout: "What you have begun",
  done: "{done} of {total} done",
  mocks: "Company-style mock assessments",
  note: "Our own problems in the shape of each company's hiring round, as it is widely described. We are not connected with these companies, and these are not their questions.",
  mocksOf: "{company} mocks",
  mocksFailed: "The mocks could not load.",
  retry: "Try again",
  noneTitle: "No study plans here yet",
  noneBody: "When the site's team publishes a plan, it shows here.",
  toPractice: "Open Problems",
  way: "Which way should I go?",
  today: "Today",
  want: "I want",
  step: "Step {n}",
  noWay: "Nothing is published for this way yet. Pick a plan below.",
} as const;

const TODAY = ["I have never coded", "I know a language", "I know DSA"] as const;
const WANT = [
  ["job", "A job"],
  ["cp", "Contests"],
  ["both", "Both"],
] as const;
export type Want = (typeof WANT)[number][0];

/** Plans the learner has begun that "Go on with" names. */
const GO_ON = 4;

const doneShare = (card: SheetCard): number => (card.progress === null || card.progress.total === 0 ? 0 : card.progress.done / card.progress.total);

/** The plans begun and not finished, the most done first. */
export const begun = (plans: readonly SheetCard[]): readonly SheetCard[] =>
  plans
    .filter((p) => doneShare(p) > 0 && doneShare(p) < 1)
    .sort((a, b) => doneShare(b) - doneShare(a))
    .slice(0, GO_ON);

export interface CompanyMocks {
  readonly company: string;
  readonly mocks: readonly StageTestRow[];
}

/** The mocks by company, each company and its mocks in the order the API gives. */
export function companiesOf(contests: TestList["contests"]): readonly CompanyMocks[] {
  const by = new Map<string, StageTestRow[]>();
  for (const row of contests.flatMap((stage) => (stage.track === COMPANY_MOCKS_TRACK ? stage.stageTests : []))) by.set(row.afterModule, [...(by.get(row.afterModule) ?? []), row]);
  return [...by].map(([company, mocks]) => ({ company, mocks }));
}

/** "3 mocks, 60 to 90 min". */
export function sizeWords(mocks: readonly Pick<StageTestRow, "minutes">[]): string {
  const minutes = mocks.map((m) => m.minutes);
  const [least, most] = [Math.min(...minutes), Math.max(...minutes)];
  return `${plural(mocks.length, "mock")}, ${least === most ? least : `${least} to ${most}`} min`;
}

export function StudyPlans() {
  const { t } = useLearn();
  const { index, query } = useCatalogIndex();
  const missing = isNotFound(query.error);
  const site = useSite(missing);
  const settings = useSettings();
  if (index !== undefined) return <Page plans={index.sheets.filter((s) => s.live && isPlanGroup(s.group))} courses={screenOn(settings, "courses") ? index.courses.filter((c) => c.live) : []} />;
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(query) ? { state: "waiting" }
    : missing && isNotFound(site.error) ? { state: "gone" }
    : query.isError && !(missing && site.isPending) ? { state: "failed", error: query.error, retry: () => void query.refetch(), retrying: query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(screenById("study-plans")!.title)} tone="violet" picture="books" />;
}

function Page({ plans, courses }: { readonly plans: readonly SheetCard[]; readonly courses: readonly CourseCard[] }) {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  const online = useOnline();
  const started = signedIn ? begun(plans) : [];
  const none = plans.length === 0;
  // A course that is a plan too (the interview patterns) shows once, among the plans.
  const parts = partsOf(courses.filter((c) => !plans.some((p) => p.slug === c.slug))).filter(({ part }) => part.id !== "more");
  const cp = parts.some(({ part }) => part.id === "cp");
  const of = (group: string) => plans.filter((p) => p.group === group);
  return (
    <div className="lsp-page">
      {online ? null : <Offline />}
      <PageHead title={SP.title} sub={SP.sub} tone="violet" picture="books" />
      {signedIn || none ? null : <SignedOutLine next="study-plans" text={[SP.signedOut] satisfies Tri} />}
      <Way courses={courses} plans={plans} />
      {started.length === 0 ? null : <Section title={SP.goOn} about={SP.goOnAbout} cards={started} />}
      {parts.map(({ part, cards }) => (
        <Section key={part.id} title={part.title} about={part.about} cards={part.id === "cp" ? [...cards, ...of("plan-contest")] : cards} shape={part.id === "language" ? "tile" : "side"} />
      ))}
      {PLAN_GROUPS.map((group) => {
        const own = of(group.id);
        return own.length === 0 || (cp && group.id === "plan-contest") ? null : <Section key={group.id} title={group.title} about={group.about} cards={own} shape={group.id === "plan-topic" ? "mini" : "side"} />;
      })}
      {features.stageTests ? <Mocks alone={none} /> : none ? <None /> : null}
    </div>
  );
}

function Section({ title, about, cards, shape = "side" }: { readonly title: string; readonly about: string; readonly cards: readonly (CourseCard | SheetCard)[]; readonly shape?: "tile" | "side" | "mini" }) {
  return (
    <CatalogSection title={title} about={about}>
      <CardGrid cards={cards} shape={shape} />
    </CatalogSection>
  );
}

/* ---------------- which way should I go? ---------------- */

/**
 * The steps from where someone is (`today`, a place in `TODAY`) to what they want: a language, DSA, an interview list,
 * then a ladder and the contest course. Each is one that is published here, the first of its kind when the built-in
 * catalog's own is not; a step with none is left out.
 */
export function wayTo(today: number, want: Want, courses: readonly CourseCard[], plans: readonly SheetCard[]): readonly (CourseCard | SheetCard)[] {
  const pick = <T extends CourseCard | SheetCard>(cards: readonly T[], slug: string, group: string): readonly T[] => {
    const one = cards.find((c) => c.slug === slug) ?? cards.find((c) => c.group === group);
    return one === undefined ? [] : [one];
  };
  return [
    ...(today < 1 ? pick(courses, "cpp", "lang") : []),
    ...(today < 2 ? pick(courses, "dsa-cpp", "dsa") : []),
    ...(want === "cp" ? [] : pick(plans, "interview-75", "plan-interview")),
    ...(want === "job" ? (today < 2 ? [] : plans.filter((p) => p.slug === "interview-150")) : [...pick(plans, "contest-ladder-1200-1600", "plan-contest"), ...pick(courses, "cp-cpp", "cp")]),
  ];
}

function Way({ courses, plans }: { readonly courses: readonly CourseCard[]; readonly plans: readonly SheetCard[] }) {
  const { t } = useLearn();
  const id = useId();
  const [today, setToday] = useState(0);
  const [want, setWant] = useState<Want>("job");
  // Fewer than two steps for the longest way: there is nothing to choose between.
  if (wayTo(0, "both", courses, plans).length < 2) return null;
  const steps = wayTo(today, want, courses, plans);
  return (
    <section className="lsp-way ln-tone ln-t-violet" aria-labelledby={id}>
      <div className="lsp-way-q">
        <h2 id={id}>{SP.way}</h2>
        <p id={`${id}-today`}>{SP.today}</p>
        <div className="lsp-seg" role="group" aria-labelledby={`${id}-today`}>
          {TODAY.map((words, i) => (
            <button key={words} type="button" aria-pressed={i === today} onClick={() => setToday(i)}>
              {words}
            </button>
          ))}
        </div>
        <p id={`${id}-want`}>{SP.want}</p>
        <div className="lsp-seg" role="group" aria-labelledby={`${id}-want`}>
          {WANT.map(([key, words]) => (
            <button key={key} type="button" aria-pressed={key === want} onClick={() => setWant(key)}>
              {words}
            </button>
          ))}
        </div>
      </div>
      {steps.length === 0 ? (
        <p className="lsp-noway">{SP.noWay}</p>
      ) : (
        <ol className="lsp-steps">
          {steps.map((card, i) => (
            <li key={`${card.kind}-${card.slug}`}>
              <ScreenLink to={`${card.kind}/${encodeURIComponent(card.slug)}`}>
                <img src={art(lookOf(card).picture)} alt="" width="72" height="72" />
                <small>{fill(SP.step, { n: i + 1 })}</small> <b data-content lang={langOf(card.textLanguage)}>{card.title}</b> <small>{sizeOf({ ...card.stats, lessons: 0 }, t)}</small>
              </ScreenLink>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function None() {
  const settings = useSettings();
  return (
    <Empty
      title={SP.noneTitle}
      body={SP.noneBody}
      headingLevel={2}
      action={
        screenOn(settings, "practice") ? (
          <ScreenLink to="practice" className="ln-btn ln-btn-pri">
            {SP.toPractice}
          </ScreenLink>
        ) : undefined
      }
    />
  );
}

/* ---------------- the company-style mocks ---------------- */

/** `alone`: the site has no study plan, so the page has only this to say: that it loads, failed, or there is nothing. */
function Mocks({ alone }: { readonly alone: boolean }) {
  const tests = useStageTests();
  const companies = companiesOf(tests.data?.contests ?? []);
  if (companies.length === 0) {
    const failed = tests.isError && !isOff(tests.error);
    if (!failed) return !alone ? null : tests.isPending && tests.fetchStatus === "fetching" ? <Loading shape="list" /> : <None />;
    if (alone) return <Failed error={tests.error} onRetry={() => void tests.refetch()} retrying={tests.isFetching} />;
    return (
      <p className="ln-notice ln-notice-info">
        <span className="ln-grow">{SP.mocksFailed}</span>
        <button type="button" className="ln-btn ln-btn-sm" onClick={() => void tests.refetch()} disabled={tests.isFetching}>
          {SP.retry}
        </button>
      </p>
    );
  }
  return (
    <CatalogSection title={SP.mocks} about={SP.note}>
      <ul className="lsp-companies">
        {companies.map((c) => (
          <li key={c.company}>
            <Company of={c} running={tests.data?.running ?? null} />
          </li>
        ))}
      </ul>
    </CatalogSection>
  );
}

/** A company's card: its size and how many are done, and (open) its mocks. Open to begin with where one is under way. */
function Company({ of: { company, mocks }, running }: { readonly of: CompanyMocks; readonly running: TestList["running"] }) {
  const { signedIn } = useLearnData();
  const id = useId();
  const [open, setOpen] = useState(() => mocks.some((m) => m.id === running?.testId));
  return (
    <div className="ln-card lsp-company">
      <h3 className="lsp-company-h">
        <button type="button" className="lsp-company-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((was) => !was)}>
          <ChevronRight aria-hidden="true" className="lc-chev" />
          <span className="lsp-company-text">
            <b data-content>{company}</b> <span className="ln-faint">{sizeWords(mocks)}</span>
          </span>{" "}
          {signedIn ? <span className="lst-tag">{fill(SP.done, { done: mocks.filter((m) => m.last !== null).length, total: mocks.length })}</span> : null}
        </button>
      </h3>
      <ul className="lst-rows" id={id} hidden={!open} aria-label={fill(SP.mocksOf, { company })}>
        {open ? mocks.map((row) => <ContestRow key={row.id} row={row} running={running?.testId === row.id ? running : null} />) : null}
      </ul>
    </div>
  );
}
