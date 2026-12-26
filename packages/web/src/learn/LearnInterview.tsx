import { CalendarCheck, Clock, Code, RotateCcw, Search, Target } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Empty } from "@parikshaa/brand/kit";
import type { StageTestRow } from "@parikshaa/core/browser";
import { attemptPath, isOff, leftWords, plural, testPath, useStageTests, type TestList } from "./api-stage-tests.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { companiesOf, type CompanyMocks } from "./LearnStudyPlans.tsx";
import { art, PageHead, Way } from "./page-head.tsx";
import { useLeft } from "./run-clock.tsx";
import { screenOn } from "./screen-on.ts";
import type { Tone } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./learn-interview.css";

/**
 * Mock interviews (`interview`, and a company's at `interview/<company>`): the company-style mocks the site has (stage
 * tests of the mocks' track, LearnStudyPlans.tsx `companiesOf`), as the approved mock draws them (docs/learn/mock-v6).
 * Starting one, and its result, are the stage tests' own pages. A company is its name and its first letter: the site's
 * team has no logo of it, and the page says none has endorsed the rounds. While the switch `stageTests` is off, or the
 * site has none, the page says they are on their way.
 */

const IV = {
  title: "Mock interviews",
  soon: "Timed rounds in the style of company tests, scored by our judge.",
  soonTitle: "Mock interviews open here soon",
  soonBody: "The first rounds are being written. Until then, the problems companies ask most are in Problems.",
  toProblems: "Open Problems",
  sub: "{rounds} in the style of {companies}. Scored by our judge, with a clock that does not stop.",
  first: "Good first mock",
  firstLine: "{title}: {minutes} minutes, {problems}",
  open: "Open",
  search: "Search companies",
  each: "Minutes in each mock",
  none: "No company has this name.",
  note: "Company names show the style of the round only. The problems are ours, and none of these companies has endorsed them.",
  notFound: "There are no mocks for this company",
  back: "All companies",
  styleRounds: "{company}-style rounds",
  ours: "We write these ourselves, in the shape of the company's round as it is widely described.",
  rounds: "rounds",
  round: "round",
  minutes: "minutes in all",
  problems: "problems",
  sitting: "{problems}, all in one sitting",
  part: "Problem {n}",
  before: "Before you start",
  keep: "Keep {n} minutes free. The timer does not pause.",
  anyLang: "Use any language you like.",
  after: "You get your score, and what to revise, as soon as you finish.",
  notReady: "Not ready yet? See the study plans",
  prep: "Make a prep for {company}",
} as const;

const TONES: readonly Tone[] = ["orange", "red", "sky", "blue", "slate", "green", "violet", "teal", "gold", "pink"];
const toneAt = (i: number): Tone => TONES[i % TONES.length]!;
export const companySlug = (company: string): string => company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The mock to begin with: the shortest not taken yet, the fewest problems first; of a company where all are taken, none. */
export function firstMock(companies: readonly CompanyMocks[]): { readonly company: string; readonly mock: StageTestRow } | null {
  const fresh = companies.flatMap((c) => c.mocks.filter((m) => m.last === null).map((mock) => ({ company: c.company, mock })));
  return fresh.sort((a, b) => a.mock.minutes - b.mock.minutes || a.mock.problems - b.mock.problems)[0] ?? null;
}

export function Interview({ sub }: { readonly sub: string | null }) {
  const { features } = useSettings();
  return features.stageTests ? <Rounds sub={sub} /> : <Soon />;
}

function Soon() {
  const config = useSettings();
  return (
    <div className="iv-page">
      <PageHead title={IV.title} sub={IV.soon} tone="orange" picture="judge" />
      <Empty
        title={IV.soonTitle}
        body={IV.soonBody}
        headingLevel={2}
        action={
          screenOn(config, "practice") ? (
            <ScreenLink to="practice" className="ln-btn ln-btn-pri">
              {IV.toProblems}
            </ScreenLink>
          ) : undefined
        }
      />
    </div>
  );
}

function Rounds({ sub }: { readonly sub: string | null }) {
  const tests = useStageTests();
  if (tests.data === undefined) {
    if (tests.isError && isOff(tests.error)) return <Soon />;
    return (
      <div className="iv-page">
        <PageHead title={IV.title} tone="orange" picture="judge" />
        {waitingForNetwork(tests) ? <Offline waiting /> : tests.isError ? <Failed error={tests.error} onRetry={() => void tests.refetch()} retrying={tests.isFetching} /> : <Loading shape="cards" />}
      </div>
    );
  }
  const companies = companiesOf(tests.data.contests);
  if (companies.length === 0) return <Soon />;
  if (sub === null) return <All companies={companies} />;
  const at = companies.findIndex((c) => companySlug(c.company) === sub);
  return at === -1 ? <Gone /> : <One key={sub} of={companies[at]!} tone={toneAt(at)} running={tests.data.running} />;
}

function Gone() {
  return (
    <div className="iv-page">
      <h1 className="ln-page-h1">{IV.notFound}</h1>
      <p>
        <ScreenLink to="interview" className="ln-btn">
          {IV.back}
        </ScreenLink>
      </p>
    </div>
  );
}

/** A company's tile: its first letter, or the letters of a short name. */
function Letter({ name }: { readonly name: string }) {
  return (
    <span className="iv-logo" aria-hidden="true">
      {/^[A-Z.\s]{2,5}$/.test(name) ? name.replace(/[.\s]/g, "") : name[0]}
    </span>
  );
}

function All({ companies }: { readonly companies: readonly CompanyMocks[] }) {
  const id = useId();
  const [typed, setTyped] = useState("");
  const first = firstMock(companies);
  const wanted = typed.trim().toLowerCase();
  const shown = companies.map((of, i) => ({ of, tone: toneAt(i) })).filter(({ of }) => of.company.toLowerCase().includes(wanted));
  const most = Math.max(...companies.flatMap((c) => c.mocks.map((m) => m.minutes)));
  const rounds = companies.reduce((n, c) => n + c.mocks.length, 0);
  return (
    <div className="iv-page">
      <PageHead title={IV.title} sub={fill(IV.sub, { rounds: plural(rounds, "timed round"), companies: `${companies.length} compan${companies.length === 1 ? "y" : "ies"}` })} tone="orange" picture="judge" />
      {first === null ? null : (
        <ScreenLink to={`interview/${companySlug(first.company)}`} className="iv-first ln-tone ln-t-orange">
          <Letter name={first.company} />
          <span className="ln-grow">
            <span className="iv-small">{IV.first}</span>{" "}
            <b lang={langOf(first.mock.textLanguage)} data-content>
              {fill(IV.firstLine, { title: first.mock.title, minutes: first.mock.minutes, problems: plural(first.mock.problems, "problem") })}
            </b>
          </span>{" "}
          <span className="ln-btn ln-btn-pri">
            {IV.open}
            <ArrowRight aria-hidden="true" />
          </span>
        </ScreenLink>
      )}
      <div className="iv-find">
        <Search aria-hidden="true" />
        <label className="ln-sr" htmlFor={id}>
          {IV.search}
        </label>
        <input id={id} type="search" className="ln-input" placeholder={IV.search} value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
      </div>
      <p className="ln-sr" aria-live="polite">
        {wanted === "" ? "" : shown.length === 0 ? IV.none : `${shown.length} shown`}
      </p>
      {shown.length === 0 ? <p className="iv-none">{IV.none}</p> : null}
      <ul className="iv-grid">
        {shown.map(({ of, tone }) => (
          <li key={of.company}>
            <ScreenLink to={`interview/${companySlug(of.company)}`} className={`iv-co ln-tone ln-t-${tone}`}>
              <Letter name={of.company} />
              <h2 data-content>{of.company}</h2> <span className="iv-each">{IV.each}</span>
              <span className="iv-bars">
                {of.mocks.map((m) => (
                  <span key={m.id} style={{ height: `${Math.round(24 + (28 * m.minutes) / most)}px` }}>
                    {m.minutes}{" "}
                  </span>
                ))}
              </span>
            </ScreenLink>
          </li>
        ))}
      </ul>
      <p className="iv-note">{IV.note}</p>
    </div>
  );
}

function One({ of, tone, running }: { readonly of: CompanyMocks; readonly tone: Tone; readonly running: TestList["running"] }) {
  const { setTitle } = useLearn();
  const config = useSettings();
  const title = fill(IV.styleRounds, { company: of.company });
  useEffect(() => setTitle?.(title), [setTitle, title]);
  const facts: readonly (readonly [number, string])[] = [
    [of.mocks.length, of.mocks.length === 1 ? IV.round : IV.rounds],
    [of.mocks.reduce((n, m) => n + m.minutes, 0), IV.minutes],
    [of.mocks.reduce((n, m) => n + m.problems, 0), IV.problems],
  ];
  return (
    <div className="iv-page">
      <section className={`iv-head ln-tone ln-t-${tone}`} aria-labelledby="iv-title">
        <Letter name={of.company} />
        <div className="ln-grow">
          <h1 id="iv-title" data-content>
            {title}
          </h1>
          <p>{IV.ours}</p>
          <ul className="iv-facts">
            {facts.map(([n, word]) => (
              <li key={word}>
                <b>{n}</b> {word}
              </li>
            ))}
          </ul>
        </div>
        <img src={art("clock")} alt="" width="150" height="150" />
      </section>
      <div className="iv-two">
        <ul className={`iv-rounds ln-tone ln-t-${tone}`} aria-label={title}>
          {of.mocks.map((mock, i) => (
            <Round key={mock.id} mock={mock} lead={i === 0} running={running?.testId === mock.id ? running : null} />
          ))}
        </ul>
        <div className="iv-side">
          <section className="ph-box" aria-labelledby="iv-before">
            <h2 id="iv-before">{IV.before}</h2>
            <ul className="iv-tips">
              <Tip tone="orange" icon={<Clock aria-hidden="true" />}>
                {fill(IV.keep, { n: of.mocks[0]!.minutes })}
              </Tip>
              <Tip tone="blue" icon={<Code aria-hidden="true" />}>
                {IV.anyLang}
              </Tip>
              <Tip tone="violet" icon={<RotateCcw aria-hidden="true" />}>
                {IV.after}
              </Tip>
            </ul>
          </section>
          {screenOn(config, "study-plans") ? (
            <Way to="study-plans" tone="green" icon={<Target aria-hidden="true" />}>
              {IV.notReady}
            </Way>
          ) : null}
          {screenOn(config, "plan") ? (
            <Way to="plan" tone="blue" icon={<CalendarCheck aria-hidden="true" />}>
              {fill(IV.prep, { company: of.company })}
            </Way>
          ) : null}
        </div>
      </div>
      <p className="iv-note">{IV.note}</p>
    </div>
  );
}

function Tip({ tone, icon, children }: { readonly tone: Tone; readonly icon: ReactNode; readonly children: ReactNode }) {
  return (
    <li className={`ln-tone ln-t-${tone}`}>
      <span className="ph-tile">{icon}</span>
      {children}
    </li>
  );
}

/** A round: its minutes, its name, the time split evenly over its problems, and what is next: start it, go on, or the last result. */
function Round({ mock, lead, running }: { readonly mock: StageTestRow; readonly lead: boolean; readonly running: TestList["running"] }) {
  const [to, next] = running !== null ? [attemptPath(running.attemptId), "Go on"] : mock.last !== null ? [attemptPath(mock.last.attemptId), "See result"] : [testPath(mock.id), "Start"];
  const share = Math.round(mock.minutes / mock.problems);
  return (
    <li className="iv-round">
      <span className="iv-min">
        <b>{mock.minutes}</b> min
      </span>
      <div className="iv-round-w">
        <h2>
          <ScreenLink to={testPath(mock.id)}>
            <span data-content lang={langOf(mock.textLanguage)}>
              {mock.title}
            </span>
          </ScreenLink>
        </h2>
        <p>
          {fill(IV.sitting, { problems: plural(mock.problems, "problem") })}
          {mock.best === null ? null : ` · Best ${mock.best.solved} of ${mock.best.total}`}
          {running === null ? null : <Left running={running} />}
        </p>
        <ol className="iv-parts" aria-label="The time, split evenly">
          {Array.from({ length: mock.problems }, (_, i) => (
            <li key={i}>
              <b>{fill(IV.part, { n: i + 1 })}</b> <span>{share} min</span>
            </li>
          ))}
        </ol>
      </div>
      <ScreenLink to={to} className={`ln-btn${lead || running !== null ? " ln-btn-pri" : ""}`} label={`${next}: ${mock.title}`}>
        {next}
      </ScreenLink>
    </li>
  );
}

function Left({ running }: { readonly running: NonNullable<TestList["running"]> }) {
  const left = useLeft(running);
  return <> · {left === 0 ? "Time is up" : leftWords(left)}</>;
}
