import { useId, useState } from "react";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { COMPANY_MOCKS_TRACK, isPlanGroup, PLAN_GROUPS, type SheetCard, type StageTestRow } from "@parikshaa/core/browser";
import { isOff, plural, useStageTests, type TestList } from "./api-stage-tests.ts";
import { useCatalogIndex } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Before, ChevronRight, Cover, SignedOutLine, type Read } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useOnline, useSettings, useSite, waitingForNetwork } from "./data.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById, type Tri } from "./screens.ts";
import { ContestRow } from "./stage-test-parts.tsx";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./learn-study-plans.css";

/**
 * Study plans (docs/content/STUDY-PLANS.md; tracker row 158): the short lists to follow, by section (@parikshaa/core
 * learn-plans.ts), and the company-style mocks. A plan is a live sheet of the catalog whose `group` is a section's; it
 * opens the sheet's own page. The mocks are practice contests of one track, a company's to a card that opens in place;
 * they are there while the site's switch `stageTests` is on, and their start and result are the stage tests' pages.
 * Open to anyone: signed out, without the learner's progress.
 */

export const SP = {
  title: "Study plans",
  sub: "Pick a short list and follow it to its end. A problem you solve here is solved everywhere.",
  signedOut: "You are not signed in, so the plans show without your progress.",
  goOn: "Go on with",
  progress: "{title}: {done} of {total} done",
  done: "{done} of {total} done",
  complete: "Done",
  mocks: "Company-style mock assessments",
  note: "Our own problems in the shape of each company's hiring round, as it is widely described. We are not connected with these companies, and these are not their questions.",
  mocksOf: "{company} mocks",
  mocksFailed: "The mocks could not load.",
  retry: "Try again",
  noneTitle: "No study plans here yet",
  noneBody: "When the site's team publishes a plan, it shows here.",
  toPractice: "Open Practice",
} as const;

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
  if (index !== undefined) return <Page plans={index.sheets.filter((s) => s.live && isPlanGroup(s.group))} />;
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(query) ? { state: "waiting" }
    : missing && isNotFound(site.error) ? { state: "gone" }
    : query.isError && !(missing && site.isPending) ? { state: "failed", error: query.error, retry: () => void query.refetch(), retrying: query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(screenById("study-plans")!.title)} />;
}

function Page({ plans }: { readonly plans: readonly SheetCard[] }) {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  const online = useOnline();
  const started = signedIn ? begun(plans) : [];
  const none = plans.length === 0;
  return (
    <div className="ln-stack lsp-page">
      {online ? null : <Offline />}
      <header>
        <h1 className="ln-page-h1">{SP.title}</h1>
        <p className="lsp-sub">{SP.sub}</p>
      </header>
      {signedIn || none ? null : <SignedOutLine next="study-plans" text={[SP.signedOut] satisfies Tri} />}
      {started.length === 0 ? null : <Section title={SP.goOn} plans={started} />}
      {PLAN_GROUPS.map((group) => {
        const own = plans.filter((p) => p.group === group.id);
        return own.length === 0 ? null : <Section key={group.id} title={group.title} about={group.about} plans={own} />;
      })}
      {features.stageTests ? <Mocks alone={none} /> : none ? <None /> : null}
    </div>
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

function Section({ title, about, plans }: { readonly title: string; readonly about?: string; readonly plans: readonly SheetCard[] }) {
  const id = useId();
  return (
    <section className="lsp-sec" aria-labelledby={id}>
      <h2 className="lsp-h" id={id}>
        {title}
      </h2>
      {about === undefined ? null : <p className="lsp-about">{about}</p>}
      <ul className="lc-course-grid">
        {plans.map((plan) => (
          <li key={plan.slug}>
            <PlanCard plan={plan} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A plan with the cover the Courses page's cards have; the whole card is one link. */
function PlanCard({ plan }: { readonly plan: SheetCard }) {
  const lang = langOf(plan.textLanguage);
  const progress = plan.progress === null || plan.progress.total === 0 ? null : plan.progress;
  return (
    <ScreenLink to={`sheet/${encodeURIComponent(plan.slug)}`} className="lc-course-card">
      <Cover title={plan.title} tone={plan.tone} motif={plan.motif} label={plan.label} lang={lang} />
      <div className="lc-cc-b">
        <h3 className="lc-cc-title" data-content lang={lang}>
          {plan.title}
        </h3>{" "}
        {plan.subtitle === "" ? null : (
          <span className="lsp-line" data-content lang={lang}>
            {plan.subtitle}
          </span>
        )}{" "}
        <span className="lc-cc-meta ln-faint">{plural(plan.stats.problems, "problem")}</span>{" "}
        {progress === null ? null : (
          <div className="lc-cc-prog">
            {/* For the eye: the words beside it say the same, and a bar inside the link would put its bare value in the link's name. */}
            <div className="ln-grow" aria-hidden="true">
              <Meter label={fill(SP.progress, { title: plan.title, ...progress })} value={progress.done} max={progress.total} size="thin" tone={progress.done >= progress.total ? "tick" : plan.tone} />
            </div>
            <span className="lc-num ln-faint">{progress.done >= progress.total ? SP.complete : fill(SP.done, progress)}</span>
          </div>
        )}
      </div>
    </ScreenLink>
  );
}

/* ---------------- the company-style mocks ---------------- */

/** `alone`: the site has no study plan, so the page has only this to say: that it loads, failed, or there is nothing. */
function Mocks({ alone }: { readonly alone: boolean }) {
  const id = useId();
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
    <section className="lsp-sec" aria-labelledby={id}>
      <h2 className="lsp-h" id={id}>
        {SP.mocks}
      </h2>
      <p className="lsp-about">{SP.note}</p>
      <ul className="lsp-companies">
        {companies.map((c) => (
          <li key={c.company}>
            <Company of={c} running={tests.data?.running ?? null} />
          </li>
        ))}
      </ul>
    </section>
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
