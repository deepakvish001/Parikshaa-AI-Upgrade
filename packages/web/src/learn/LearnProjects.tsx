import { Suspense, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { BookOpen, Check, Play, Target, User } from "lucide-react";
import { Bar, Box, RowLink, Tag, toneClass } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { lazy } from "../lazy-chunk.ts";
import { Loading, useLearnConfig, useSettings } from "./data.tsx";
import { art, PageHead } from "./page-head.tsx";
import { askCache, bfs, bucketOf, bucketsOf, CACHE_SIZE, collisions, GRID, NOTEBOOK, PROJECTS, QUERIES, SOLUTIONS, TESTS, type Cache, type Found, type Project, type ProjectId } from "./project-demos.ts";
import { screenOn } from "./screen-on.ts";
import { screenById } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-projects.css";

/**
 * Projects (`build`): six things to build after the course, each with its finished self in small to play with
 * (project-demos.ts), and its steps to tick off, which this device keeps. From the approved mock (docs/learn/mock-v7
 * `projects`, `j-…`); no server part.
 *
 * While the site's switch `projects` is on, the projects with a clock and checks come first (./projects,
 * docs/learn/PROJECTS-PLAN.md), and these six stand under them.
 */

/** The projects with a clock: fetched where the switch is on, so the older page stays as light as it was. */
const ProjectList = lazy(() => import("./projects/ProjectPages.tsx").then((m) => ({ default: m.ProjectList })));
const ProjectOne = lazy(() => import("./projects/ProjectPages.tsx").then((m) => ({ default: m.ProjectOne })));
const ProjectResult = lazy(() => import("./projects/ProjectResult.tsx").then((m) => ({ default: m.ProjectResult })));

const PJ = {
  title: "Projects",
  sub: "Build something you can open and explain in an interview.",
  steps: "{n} steps",
  next: "What should come next?",
  nextBody: "Tell us what you would like to build.",
  write: "Write to us",
  tryIt: "Try it",
  how: "Steps",
  soon: "A guide to each step is being written.",
  now: "Next",
  done: "{n} of {of} steps",
  show: "What you show",
  learnFirst: "Read before",
  after: "After this",
  own: "On your own laptop",
  ownSub: "Bigger things, without a clock or checks. You tick the steps yourself.",
} as const;

/** What a finished one is, for an interview. */
const SHOW = ["A page or a program anyone can run", "Its code, with a short README", "One hard part, explained in your words"] as const;

export function Projects({ sub }: { readonly sub: string | null }) {
  const { features } = useSettings();
  const { settled } = useLearnConfig();
  const project = PROJECTS.find((p) => p.id === sub);
  if (project !== undefined) return <One key={project.id} project={project} />;
  // Which list it is, and whether an address is a project's, is known once the site's settings are.
  if (!features.projects) return settled ? <List /> : <Loading />;
  return (
    <Suspense fallback={<Loading />}>
      {sub === null ? (
        <ProjectList>
          <section className="pr-own" aria-labelledby="pj-own">
            <h2 id="pj-own" className="ln-h3">
              {PJ.own}
            </h2>
            <p>{PJ.ownSub}</p>
            <Cards />
          </section>
        </ProjectList>
      ) : sub.startsWith("run/") ? (
        <ProjectResult key={sub} id={sub.slice("run/".length)} />
      ) : (
        <ProjectOne key={sub} slug={sub} />
      )}
    </Suspense>
  );
}

function List() {
  return (
    <div className="vk-stack">
      <PageHead title={PJ.title} sub={PJ.sub} />
      <Cards />
    </div>
  );
}

function Cards() {
  const config = useSettings();
  return (
    <>
      <ul className="vk-cards pj-grid">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <ScreenLink to={`build/${p.id}`} className={`vk-tint pj-card ${toneClass(p.tone)}`}>
              <span>
                <h2>{p.title}</h2> <span className="pj-line">{p.line}</span>{" "}
                <span className="pj-tags">
                  <Tag tone={p.tone}>{p.topic}</Tag> <span className="pj-mini">{p.level}</span> <span className="pj-mini">{fill(PJ.steps, { n: p.steps.length })}</span>
                </span>
              </span>
              <img src={art(p.art)} alt="" width="150" height="150" loading="lazy" />
            </ScreenLink>
          </li>
        ))}
      </ul>
      {screenOn(config, "help") ? (
        <Box title={PJ.next} sub={PJ.nextBody} side={<ScreenLink to="help" className="ln-btn ln-btn-sm">{PJ.write}</ScreenLink>} flush>
          {null}
        </Box>
      ) : null}
    </>
  );
}

const stepsKey = (site: string, id: ProjectId) => `parikshaa.learn.${site}.project.${id}`;

/** The steps the learner ticked, kept on this device: a project is built on their own machine, so nobody else can say. */
function useSteps(project: Project): readonly [ReadonlySet<number>, (step: number) => void] {
  const { site } = useLearn();
  const [done, setDone] = useState<ReadonlySet<number>>(() => {
    try {
      return new Set((localStorage.getItem(stepsKey(site, project.id)) ?? "").split(",").filter((n) => n !== "").map(Number).filter((n) => n >= 0 && n < project.steps.length));
    } catch {
      return new Set<number>();
    }
  });
  const flip = (step: number) => {
    const next = new Set(done);
    if (!next.delete(step)) next.add(step);
    setDone(next);
    try {
      localStorage.setItem(stepsKey(site, project.id), [...next].sort((a, b) => a - b).join(","));
    } catch {
      // A private window: for this page only.
    }
  };
  return [done, flip];
}

function One({ project }: { readonly project: Project }) {
  const { setTitle } = useLearn();
  useEffect(() => setTitle?.(project.title), [setTitle, project]);
  const [done, flip] = useSteps(project);
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length]!;
  const now = project.steps.findIndex((_, i) => !done.has(i));
  const of = project.steps.length;
  return (
    <div className="vk-stack">
      <PageHead title={project.title} sub={project.line} tone={project.tone} picture={project.art}>
        <div className="pj-done">
          <Bar done={done.size} of={of} />
          <p>{fill(PJ.done, { n: done.size, of })}</p>
        </div>
      </PageHead>
      <div className="vk-two">
        <div className="vk-stack">
          <Box title={PJ.tryIt} sub={project.say} id="pj-try">
            <Demo id={project.id} />
          </Box>
          <Box title={PJ.how} sub={PJ.soon} id="pj-how" className={toneClass(project.tone)} flush>
            <ol className="pj-steps">
              {project.steps.map((step, i) => (
                <li key={step}>
                  <label className={done.has(i) ? "vk-row pj-ok" : "vk-row"}>
                    <input type="checkbox" checked={done.has(i)} onChange={() => flip(i)} />
                    <span className="vk-tile" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="ln-grow">{step}</span>
                    {i === now ? <Tag tone="blue">{PJ.now}</Tag> : null}
                  </label>
                </li>
              ))}
            </ol>
          </Box>
        </div>
        <aside className="vk-stack">
          <Box title={PJ.show} id="pj-show">
            <ul className="pj-show">
              {SHOW.map((line) => (
                <li key={line}>
                  <Check aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </Box>
          <Box title={PJ.learnFirst} id="pj-first" flush>
            {project.first.map(([slug, name]) => (
              <RowLink key={slug} to={`lessons/${slug}`} tone="violet" icon={<BookOpen />}>
                {name}
              </RowLink>
            ))}
          </Box>
          <Box title={PJ.after} id="pj-after" flush>
            <RowLink to={`build/${next.id}`} tone={next.tone} icon={<Hammer />}>
              {next.title}
            </RowLink>
          </Box>
        </aside>
      </div>
    </div>
  );
}

function Hammer() {
  const Icon = screenById("build")!.icon;
  return <Icon aria-hidden="true" />;
}

/* ---------------- the demos ---------------- */

const DEMOS: Record<ProjectId, () => ReactNode> = { path: PathFinder, hash: HashMapDemo, judge: Judge, lru: Lru, sql: Sql, note: Notebook };

function Demo({ id }: { readonly id: ProjectId }) {
  const Shown = DEMOS[id];
  return (
    <div className="pj-demo">
      <Shown />
    </div>
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function PathFinder() {
  const [walls, setWalls] = useState<ReadonlySet<number>>(() => new Set<number>(GRID.walls));
  const [found, setFound] = useState<Found | null>(null);
  const flip = (at: number) => {
    const next = new Set(walls);
    if (!next.delete(at)) next.add(at);
    setWalls(next);
    setFound(null);
  };
  return (
    <>
      <div className="pj-map" role="group" aria-label="The grid">
        {Array.from({ length: GRID.cols * GRID.rows }, (_, at) => {
          if (at === GRID.start || at === GRID.goal) {
            return (
              <span key={at} className={at === GRID.start ? "pj-from" : "pj-goal"} role="img" aria-label={at === GRID.start ? "Start" : "Goal"}>
                {at === GRID.start ? <User aria-hidden="true" /> : <Target aria-hidden="true" />}
              </span>
            );
          }
          const far = found?.far.get(at);
          const way = found?.way.includes(at) === true;
          const delay = far === undefined ? 0 : way ? found!.way.length * 45 + 200 + far * 20 : far * 45;
          return (
            <button
              key={at}
              type="button"
              className={walls.has(at) ? "pj-wall" : way ? "pj-on" : far === undefined ? undefined : "pj-seen"}
              style={far === undefined ? undefined : { animationDelay: `${delay}ms` }}
              aria-pressed={walls.has(at)}
              aria-label={`Wall at row ${Math.floor(at / GRID.cols) + 1}, column ${(at % GRID.cols) + 1}`}
              onClick={() => flip(at)}
            />
          );
        })}
      </div>
      <div className="pj-acts">
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => setFound(bfs(walls))}>
          <Play aria-hidden="true" />
          Find the way
        </button>
        <button
          type="button"
          className="ln-btn"
          onClick={() => {
            setWalls(new Set());
            setFound(null);
          }}
        >
          Clear the walls
        </button>
        <span className="pj-said" aria-live="polite">
          {found === null ? "" : found.way.length === 0 ? "No way through. Open a wall." : `Shortest way: ${found.way.length - 1} steps, ${found.far.size} squares opened`}
        </span>
      </div>
    </>
  );
}

const MOST_WORDS = 14;

function HashMapDemo() {
  const id = useId();
  const [words, setWords] = useState<readonly string[]>(["chai", "samosa", "idli", "vada", "dosa", "poha"]);
  const [count, setCount] = useState(8);
  const [last, setLast] = useState("");
  const [typed, setTyped] = useState("");
  const buckets = bucketsOf(words, count);
  const put = (event: FormEvent) => {
    event.preventDefault();
    const word = typed.trim().toLowerCase();
    if (word === "") return;
    if (!words.includes(word)) setWords([...words, word].slice(-MOST_WORDS));
    setLast(word);
    setTyped("");
  };
  return (
    <>
      <form className="pj-acts pj-put" onSubmit={put}>
        <label className="ln-sr" htmlFor={id}>
          A word
        </label>
        <input id={id} className="ln-input" value={typed} maxLength={10} placeholder="Try jalebi" autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
        <button type="submit" className="ln-btn ln-btn-pri">
          Put it in
        </button>
      </form>
      <ol className="pj-buckets" start={0} aria-label="The buckets">
        {buckets.map((bucket, i) => (
          <li key={i}>
            <span aria-hidden="true">{i}</span>
            {bucket.map((word) => (
              <b key={word} className={word === last ? "pj-new" : undefined}>
                {word}
              </b>
            ))}
          </li>
        ))}
      </ol>
      <div className="pj-acts">
        <button type="button" className="ln-btn" onClick={() => setCount(count === 8 ? 16 : 8)}>
          {count === 8 ? "Double the buckets" : "Back to 8 buckets"}
        </button>
        <span className="pj-said" aria-live="polite">
          {plural(words.length, "word")}, {plural(collisions(buckets), "collision")}
          {last === "" ? "" : `. "${last}" goes to bucket ${bucketOf(last, count)}`}
        </span>
      </div>
    </>
  );
}

const still = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

function Judge() {
  const [at, setAt] = useState(-1);
  const [ran, setRan] = useState(0);
  const solution = SOLUTIONS[at];
  useEffect(() => {
    if (solution === undefined || ran >= TESTS) return;
    const timer = setTimeout(() => setRan(ran + 1), 260);
    return () => clearTimeout(timer);
  }, [solution, ran]);
  const fails = solution?.fails;
  return (
    <>
      <Pick of={SOLUTIONS.map((s) => s.name)} at={at} label="Solutions" onPick={(k) => (setAt(k), setRan(still() ? TESTS : 0))} />
      <ul className="pj-tests">
        {Array.from({ length: TESTS }, (_, i) => {
          const shown = solution !== undefined && i < ran;
          const state = !shown ? "wait" : fails?.[0] === i ? "no" : fails !== undefined && i > fails[0] ? "skip" : "ok";
          return (
            <li key={i} className={`pj-t-${state}`}>
              <span>Test {i + 1}</span> <b>{state === "wait" ? "Waiting" : state === "no" ? fails![1] : state === "skip" ? "Skipped" : "Passed"}</b>{" "}
              <em>{state === "ok" ? `${solution!.ms[i]} ms` : state === "no" ? `${fails![2]} ms` : ""}</em>
            </li>
          );
        })}
      </ul>
      <p className="pj-said" aria-live="polite">
        {solution === undefined ? "Pick a solution to judge." : ran < TESTS ? "Judging…" : fails === undefined ? `Accepted. Slowest test ${Math.max(...solution.ms)} ms.` : `${fails[1]} on test ${fails[0] + 1}.`}
      </p>
    </>
  );
}

const PLACES = ["Used last", "", "", "Leaves next"];

function Lru() {
  const [cache, setCache] = useState<Cache>({ keys: ["C", "B", "A"], hits: 0, misses: 3, said: "" });
  return (
    <>
      <ol className="pj-cache" aria-label="The cache, the key used last first">
        {Array.from({ length: CACHE_SIZE }, (_, i) => (
          <li key={i} className={cache.keys[i] === undefined ? "pj-empty" : undefined}>
            <b>{cache.keys[i] ?? ""}</b>
            <span>{PLACES[i]}</span>
          </li>
        ))}
      </ol>
      <div className="pj-acts">
        {[..."ABCDEF"].map((key) => (
          <button key={key} type="button" className="ln-btn pj-key" aria-label={`Ask for ${key}`} onClick={() => setCache(askCache(cache, key))}>
            {key}
          </button>
        ))}
        <span className="pj-said" aria-live="polite">
          {plural(cache.hits, "hit")}, {cache.misses} misses{cache.said === "" ? "" : `. ${cache.said}`}
        </span>
      </div>
    </>
  );
}

function Pick({ of, at, label, onPick }: { readonly of: readonly string[]; readonly at: number; readonly label: string; readonly onPick: (at: number) => void }) {
  return (
    <div className="pj-pick" role="group" aria-label={label}>
      {of.map((name, i) => (
        <button key={name} type="button" aria-pressed={i === at} onClick={() => onPick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}

const KEYWORDS = /\b(SELECT|FROM|WHERE|ORDER BY|LIMIT|DESC|GROUP BY|COUNT)\b/;

function Sql() {
  const [at, setAt] = useState(0);
  const query = QUERIES[at]!;
  return (
    <>
      <Pick of={QUERIES.map((q) => q.name)} at={at} label="Queries" onPick={setAt} />
      <pre className="pj-code" tabIndex={0}>
        <code>{query.sql.split(KEYWORDS).map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : part))}</code>
      </pre>
      <table className="pj-rows">
        <caption className="ln-sr">The rows it gives</caption>
        <thead>
          <tr>
            {query.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {query.run().map(([a, b]) => (
            <tr key={a}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Notebook() {
  const [at, setAt] = useState(0);
  return (
    <div className="pj-book">
      <Pick of={NOTEBOOK.map(([title]) => title)} at={at} label="Pages" onPick={setAt} />
      <pre className="pj-code" tabIndex={0}>
        <code>{NOTEBOOK[at]![1]}</code>
      </pre>
    </div>
  );
}
