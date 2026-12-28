import { CalendarCheck, Clock, Code, RotateCcw, Search, Sparkles, Target, Timer } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Empty, Ring, Seg } from "@parikshaa/brand/kit";
import type { StageTestRow } from "@parikshaa/core/browser";
import { attemptPath, isOff, leftWords, plural, testPath, useStageTests, type TestList } from "./api-stage-tests.ts";
import { Box, RowLink, toneClass, TONES } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useSettings, waitingForNetwork } from "./data.tsx";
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
 * tests of the mocks' track, LearnStudyPlans.tsx `companiesOf`), as the approved mock draws them (docs/learn/mock-v7
 * `interview`, `m-…`).
 * Starting one, and its result, are the stage tests' own pages. A company is its name and its first letter: the site's
 * team has no logo of it, and the page says none has endorsed the rounds. While the switch `stageTests` is off, or the
 * site has none, the page says they are on their way.
 */

const IV = {
  title: "Mock Interview",
  soon: "Timed rounds in the style of company tests, scored by our judge.",
  soonTitle: "Mock interviews open here soon",
  soonBody: "The first rounds are being written. Until then, the problems companies ask most are in Problems.",
  toProblems: "Open DSA Problems",
  sub: "{rounds} in the style of {companies}, with the same length and number of problems as the real ones.",
  first: "Good first mock",
  firstLine: "{title}: {minutes} minutes, {problems}",
  product: "SDE at a product company",
  campus: "Campus coding round",
  each: "{problems} a round, about {n} minutes for each",
  long: "Long online tests",
  longLine: "{n} minutes, steady and careful",
  kinds: "Companies",
  both: "Two kinds of rounds: without AI and with it",
  bothLine: "See what each one looks for, and practise both.",
  search: "Search companies",
  none: "No company has this name.",
  note: "Company names show the style of the round only. The problems are ours, and none of these companies has endorsed them.",
  notFound: "There are no mocks for this company",
  back: "All companies",
  styleRounds: "{company}-style rounds",
  ours: "We write these ourselves, in the shape of the company's round as it is widely described.",
  round: "Round {n}",
  sitting: "{minutes} minutes, {problems}, about {each} minutes each",
  before: "Before you start",
  keep: "Keep {n} minutes free. The timer does not pause.",
  anyLang: "Use any language you like.",
  after: "You get your score, and what to revise, as soon as you finish.",
  last: "Your last try",
  lastOf: "{solved} of {total}",
  more: "Not ready yet?",
  notReady: "See the study plans",
  prep: "Make a prep for {company}",
} as const;

const toneAt = (i: number): Tone => TONES[i % TONES.length]!;
export const companySlug = (company: string): string => company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Companies that hire for their clients' work and test the whole campus at once; every other one makes a product of its own. */
const SERVICE = /^(tcs|infosys|wipro|cognizant|accenture|capgemini|hcl(tech)?|tech mahindra|ltimindtree|mphasis|deloitte|ibm)\b/i;
type Kind = "all" | "product" | "service";
const kindOf = (company: string): Exclude<Kind, "all"> => (SERVICE.test(company) ? "service" : "product");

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
    <div className="vk-stack">
      <PageHead title={IV.title} sub={IV.soon} />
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
      <div className="vk-stack">
        <PageHead title={IV.title} />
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
    <div className="vk-stack">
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

/** Ways in, over the companies: each stands only when the site has a round it is true of. */
function Starts({ companies }: { readonly companies: readonly CompanyMocks[] }) {
  const first = firstMock(companies);
  const product = companies.find((c) => kindOf(c.company) === "product");
  const campus = companies.find((c) => kindOf(c.company) === "service");
  const long = companies.flatMap((c) => c.mocks.map((mock) => ({ company: c.company, mock }))).sort((x, y) => y.mock.minutes - x.mock.minutes)[0];
  const each = ({ mocks: [m] }: CompanyMocks) => fill(IV.each, { problems: plural(m!.problems, "problem"), n: Math.round(m!.minutes / m!.problems) });
  const ways: readonly (readonly [name: string, line: string, company: string, picture: string, tone: Tone])[] = [
    ...(first === null ? [] : [[IV.first, fill(IV.firstLine, { title: first.mock.title, minutes: first.mock.minutes, problems: plural(first.mock.problems, "problem") }), first.company, "clock", "gold"] as const]),
    ...(product === undefined ? [] : [[IV.product, each(product), product.company, "design", "blue"] as const]),
    ...(campus === undefined ? [] : [[IV.campus, each(campus), campus.company, "idcard", "green"] as const]),
    ...(long === undefined || long.mock.minutes < 120 ? [] : [[IV.long, fill(IV.longLine, { n: long.mock.minutes }), long.company, "books", "pink"] as const]),
  ];
  return (
    <ul className="vk-cards iv-starts">
      {ways.map(([name, line, company, picture, tone]) => (
        <li key={name}>
          <ScreenLink to={`interview/${companySlug(company)}`} className={`vk-tint iv-start ${toneClass(tone)}`}>
            <img src={art(picture)} alt="" width="84" height="84" />
            <span>
              <b>{name}</b> <span data-content>{line}</span>
            </span>
          </ScreenLink>
        </li>
      ))}
    </ul>
  );
}

function All({ companies }: { readonly companies: readonly CompanyMocks[] }) {
  const id = useId();
  const config = useSettings();
  const [typed, setTyped] = useState("");
  const [kind, setKind] = useState<Kind>("all");
  const wanted = typed.trim().toLowerCase();
  const kinds = new Set(companies.map((c) => kindOf(c.company)));
  const shown = companies.map((of, i) => ({ of, tone: toneAt(i) })).filter(({ of }) => (kind === "all" || kindOf(of.company) === kind) && of.company.toLowerCase().includes(wanted));
  const rounds = companies.reduce((n, c) => n + c.mocks.length, 0);
  return (
    <div className="vk-stack">
      <PageHead title={IV.title} sub={fill(IV.sub, { rounds: plural(rounds, "timed round"), companies: `${companies.length} compan${companies.length === 1 ? "y" : "ies"}` })}>
        <div className="iv-find">
          <Search aria-hidden="true" />
          <label className="ln-sr" htmlFor={id}>
            {IV.search}
          </label>
          <input id={id} type="search" className="ln-input" placeholder={IV.search} value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
        </div>
        {kinds.size < 2 ? null : (
          <Seg<Kind>
            label={IV.kinds}
            value={kind}
            onChange={setKind}
            items={[
              { id: "all", label: "All" },
              { id: "product", label: "Product" },
              { id: "service", label: "Service" },
            ]}
          />
        )}
      </PageHead>
      {screenOn(config, "ai-track") ? (
        <Way to="ai-track/rounds" tone="violet" icon={<Sparkles aria-hidden="true" />} sub={IV.bothLine}>
          {IV.both}
        </Way>
      ) : null}
      {wanted === "" && kind === "all" ? <Starts companies={companies} /> : null}
      <p className="ln-sr" aria-live="polite">
        {wanted === "" ? "" : shown.length === 0 ? IV.none : `${shown.length} shown`}
      </p>
      {shown.length === 0 ? <p className="iv-none">{IV.none}</p> : null}
      <ul className="vk-cards iv-grid">
        {shown.map(({ of, tone }) => (
          <li key={of.company}>
            <ScreenLink to={`interview/${companySlug(of.company)}`} className={`vk-tint iv-co ${toneClass(tone)}`}>
              <span className="iv-co-h">
                <Letter name={of.company} />
                <h2 data-content>{of.company}</h2>
              </span>{" "}
              <span className="iv-tags">
                {of.mocks.map((m, i) => (
                  <span key={m.id}>
                    {fill(IV.round, { n: i + 1 })}: {m.minutes} min{" "}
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
  const lead = Math.max(0, of.mocks.findIndex((m) => m.last === null));
  // The one taken last, of all its rounds.
  const taken = of.mocks.flatMap((mock, i) => (mock.last === null ? [] : [{ n: i + 1, last: mock.last }])).sort((x, y) => Date.parse(y.last.finishedAt) - Date.parse(x.last.finishedAt))[0];
  const plans = screenOn(config, "study-plans");
  const prep = screenOn(config, "plan");
  return (
    <div className="vk-stack">
      <section className={`vk-tint iv-head ${toneClass(tone)}`} aria-labelledby="iv-title">
        <Letter name={of.company} />
        <div className="ln-grow">
          <h1 id="iv-title" data-content>
            {title}
          </h1>
          <p>{IV.ours}</p>
        </div>
      </section>
      <div className="vk-two">
        <ul className="vk-stack iv-rounds" aria-label={title}>
          {of.mocks.map((mock, i) => (
            <Round key={mock.id} mock={mock} n={i + 1} lead={i === lead} running={running?.testId === mock.id ? running : null} />
          ))}
        </ul>
        <aside className="vk-stack">
          <Box title={IV.before} id="iv-before">
            <ul className="iv-tips">
              <Tip tone="gold" icon={<Clock aria-hidden="true" />}>
                {fill(IV.keep, { n: of.mocks[0]!.minutes })}
              </Tip>
              <Tip tone="green" icon={<Code aria-hidden="true" />}>
                {IV.anyLang}
              </Tip>
              <Tip tone="violet" icon={<RotateCcw aria-hidden="true" />}>
                {IV.after}
              </Tip>
            </ul>
          </Box>
          {taken === undefined ? null : (
            <Box title={IV.last} id="iv-last">
              <div className="iv-last">
                <Ring value={taken.last.solved} max={taken.last.total} label={fill(IV.lastOf, { solved: taken.last.solved, total: taken.last.total })} size={64} stroke={5}>
                  {taken.last.solved}/{taken.last.total}
                </Ring>
                <p>
                  <b>{fill(IV.round, { n: taken.n })}</b>
                  <span>
                    {fill(IV.lastOf, { solved: taken.last.solved, total: plural(taken.last.total, "problem") })}, {new Date(taken.last.finishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}
                  </span>
                </p>
              </div>
            </Box>
          )}
          {plans || prep ? (
            <Box title={IV.more} id="iv-more" flush>
              {plans ? (
                <RowLink to="study-plans" tone="violet" icon={<Target />}>
                  {IV.notReady}
                </RowLink>
              ) : null}
              {prep ? (
                <RowLink to="plan" tone="blue" icon={<CalendarCheck />}>
                  {fill(IV.prep, { company: of.company })}
                </RowLink>
              ) : null}
            </Box>
          ) : null}
        </aside>
      </div>
      <p className="iv-note">{IV.note}</p>
    </div>
  );
}

function Tip({ tone, icon, children }: { readonly tone: Tone; readonly icon: ReactNode; readonly children: ReactNode }) {
  return (
    <li className={toneClass(tone)}>
      {icon}
      <span>{children}</span>
    </li>
  );
}

/** A round: its name, its length and what that leaves for each problem, and what is next: start it, go on, or the last result. */
function Round({ mock, n, lead, running }: { readonly mock: StageTestRow; readonly n: number; readonly lead: boolean; readonly running: TestList["running"] }) {
  const [to, next] = running !== null ? [attemptPath(running.attemptId), "Go on"] : mock.last !== null ? [attemptPath(mock.last.attemptId), "See result"] : [testPath(mock.id), "Start"];
  return (
    <li className={`vk-tint iv-round ${toneClass(toneAt(n - 1))}`}>
      <span className="ph-tile">
        <Timer aria-hidden="true" />
      </span>
      <div className="iv-round-w">
        <h2>
          <ScreenLink to={testPath(mock.id)}>
            {fill(IV.round, { n })}
            <span className="ln-sr">
              :{" "}
              <span data-content lang={langOf(mock.textLanguage)}>
                {mock.title}
              </span>
            </span>
          </ScreenLink>
        </h2>
        <p>
          {fill(IV.sitting, { minutes: mock.minutes, problems: plural(mock.problems, "problem"), each: Math.round(mock.minutes / mock.problems) })}
          {mock.best === null ? null : `. Best ${mock.best.solved} of ${mock.best.total}`}
          {running === null ? null : <Left running={running} />}
        </p>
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
