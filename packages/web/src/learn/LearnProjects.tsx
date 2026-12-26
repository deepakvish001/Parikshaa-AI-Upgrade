import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { BookOpen, Play, Target, User } from "lucide-react";
import { ScreenLink, useLearn } from "./context.tsx";
import { useSettings } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { art, PageHead, Way } from "./page-head.tsx";
import { askCache, bfs, bucketOf, bucketsOf, CACHE_SIZE, collisions, GRID, NOTEBOOK, PROJECTS, QUERIES, SOLUTIONS, TESTS, type Cache, type Found, type Project, type ProjectId } from "./project-demos.ts";
import { screenOn } from "./screen-on.ts";
import { screenById } from "./screens.ts";
import "./learn-projects.css";

/**
 * Projects (`build`): six things to build after the course, each with its finished self in small to play with
 * (project-demos.ts), and its steps. From the approved mock (docs/learn/mock-v6/fine.js); no server part, nothing kept.
 */

const PJ = {
  title: "Projects",
  sub: "Six things to build after the course. Play with each one here, then build it yourself. The step-by-step guides are being written now.",
  tryFirst: "Try the first one",
  itsSteps: "See its six steps",
  tryIt: "Try it",
  steps: "6 steps",
  next: "What should come next?",
  nextBody: "Tell us what you would like to build.",
  write: "Write to us",
  soon: "Guide being written",
  how: "How you build it",
  learnFirst: "Learn this first",
  after: "After this",
} as const;

export function Projects({ sub }: { readonly sub: string | null }) {
  const project = PROJECTS.find((p) => p.id === sub);
  return project === undefined ? <List /> : <One key={project.id} project={project} />;
}

const toneOf = (p: Project) => `ln-tone ln-t-${p.tone}`;

function List() {
  const config = useSettings();
  const [first, ...rest] = PROJECTS;
  return (
    <div className="pj-page">
      <PageHead title={PJ.title} sub={PJ.sub} tone="teal" picture="rocket" />
      <section className={`pj-lead ${toneOf(first!)}`} aria-labelledby="pj-lead">
        <div className="pj-lead-w">
          <p className="pj-small">{PJ.tryFirst}</p>
          <h2 id="pj-lead">{first!.title}</h2>
          <p>{first!.say}</p>
          <ScreenLink to={`build/${first!.id}`} className="ln-btn ln-btn-pri">
            {PJ.itsSteps}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
        <Demo id={first!.id} />
      </section>
      <ul className="pj-grid">
        {rest.map((p) => (
          <li key={p.id}>
            <ScreenLink to={`build/${p.id}`} className={`pj-card ${toneOf(p)}`}>
              <span className="pj-art">
                <img src={art(p.art)} alt="" width="172" height="172" loading="lazy" />
              </span>
              <h2>{p.title}</h2> <span className="pj-line">{p.line}</span>{" "}
              <span className="pj-foot">
                <Play aria-hidden="true" />
                {PJ.tryIt}
                <span className="ln-grow" /> <span>{PJ.steps}</span>
              </span>
            </ScreenLink>
          </li>
        ))}
        {screenOn(config, "help") ? (
          <li className="pj-card pj-ask">
            <h2>{PJ.next}</h2>
            <p className="pj-line">{PJ.nextBody}</p>
            <ScreenLink to="help" className="ln-btn">
              {PJ.write}
            </ScreenLink>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

function One({ project }: { readonly project: Project }) {
  const { setTitle } = useLearn();
  useEffect(() => setTitle?.(project.title), [setTitle, project]);
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length]!;
  return (
    <div className="pj-page">
      <section className={`pj-lead ${toneOf(project)}`} aria-labelledby="pj-title">
        <div className="pj-lead-w">
          <img src={art(project.art)} alt="" width="130" height="130" />
          <h1 id="pj-title">{project.title}</h1>
          <p>
            {project.line} {project.say}
          </p>
          <span className="pj-tag">{PJ.soon}</span>
        </div>
        <Demo id={project.id} />
      </section>
      <div className="pj-two">
        <section aria-labelledby="pj-how">
          <h2 id="pj-how" className="ph-h2">{PJ.how}</h2>
          <ol className={`pj-steps ${toneOf(project)}`}>
            {project.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <div>
          <section aria-labelledby="pj-first">
            <h2 id="pj-first" className="ph-h2">{PJ.learnFirst}</h2>
            {project.first.map(([slug, name]) => (
              <Way key={slug} to={`lessons/${slug}`} tone={project.tone} icon={<BookOpen aria-hidden="true" />}>
                {name}
              </Way>
            ))}
          </section>
          <section aria-labelledby="pj-after">
            <h2 id="pj-after" className="ph-h2">{PJ.after}</h2>
            <Way to={`build/${next.id}`} tone={next.tone} icon={<Hammer />}>
              {next.title}
            </Way>
          </section>
        </div>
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
