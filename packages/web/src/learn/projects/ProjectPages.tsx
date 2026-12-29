import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, Play } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { ProjectCard, ProjectKind } from "@parikshaa/core/browser";
import { projectPath, resultPath, useProject, useProjects, workPath, type Page, type Running } from "../api-projects.ts";
import { Box, toneClass } from "../box.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { useLearnData } from "../data.tsx";
import { PageHead } from "../page-head.tsx";
import { Finder } from "../page-kit.tsx";
import { langOf } from "../text-lang.ts";
import { Board, Said } from "./project-others.tsx";
import { Clock, KINDS, LANGUAGES, LevelOf, plural, pointsTone, sayer, topicName, useWait } from "./project-parts.tsx";
import { StartDialog, useStart } from "./project-start.tsx";

/**
 * Projects' list and a project's own page (docs/learn/PROJECTS-PLAN.md §3; the approved mock's `#projects` and `#j-…`).
 * The older projects, to be built on a learner's own laptop, stand under the list (LearnProjects.tsx gives them).
 */
const KIND_ITEMS = [{ id: "all", label: "All" }, ...(Object.keys(KINDS) as ProjectKind[]).map((id) => ({ id, label: KINDS[id].name }))] as const;
type KindFilter = "all" | ProjectKind;
const LEVELS = ["easy", "medium", "hard"] as const;

/** The run that is not over, over the page: its clock, and the way back in. */
export function RunningNow({ run }: { readonly run: Running }) {
  return (
    <ScreenLink to={workPath(run.runId)} className={`vk-tint pr-now ${toneClass("blue")}`}>
      <span className="ln-grow">
        <b data-content>{run.title}</b> <small>{run.best === null ? "No points yet" : `Best so far ${run.best} points`}</small>
      </span>
      {run.state === "running" ? <Clock at={run} /> : <span className="pr-mini">Time over, still open</span>}
      <span className="ln-btn ln-btn-sm ln-btn-pri">
        Go on
        <ArrowRight aria-hidden="true" />
      </span>
    </ScreenLink>
  );
}

export function ProjectList({ children }: { /** What stands under the list. */ readonly children?: ReactNode }) {
  const query = useProjects();
  const wait = useWait(query);
  const [kind, setKind] = useState<KindFilter>("all");
  const [level, setLevel] = useState<(typeof LEVELS)[number] | "any">("any");
  const [open, setOpen] = useState(false);
  const [find, setFind] = useState("");
  const all = query.data?.projects ?? [];
  const words = find.trim().toLowerCase();
  const hits = useMemo(
    () => all.filter((p) => (kind === "all" || p.kind === kind) && (level === "any" || p.difficulty === level) && (!open || p.best !== 100) && (words === "" || `${p.title} ${p.summary} ${p.topics.map(topicName).join(" ")}`.toLowerCase().includes(words))),
    [all, kind, level, open, words],
  );
  const solved = all.filter((p) => p.best === 100).length;
  return (
    <div className="vk-stack">
      <PageHead title="Projects" sub="Build or mend a small real system. Hidden checks say how far it holds.">
        {solved === 0 ? null : (
          <p className="pr-count">
            {solved} of {all.length} solved
          </p>
        )}
      </PageHead>
      {wait}
      {query.data === undefined ? null : (
        <>
          {query.data.running === null ? null : <RunningNow run={query.data.running} />}
          {/* A handful needs no sieve. */}
          {all.length < 5 ? null : (
            <div className="pr-find">
              <Seg<KindFilter> label="Kind of project" items={KIND_ITEMS} value={kind} onChange={setKind} />
              <Seg label="Level" items={[{ id: "any", label: "Any level" }, ...LEVELS.map((id) => ({ id, label: <LevelOf of={id} /> }))]} value={level} onChange={setLevel} />
              <button type="button" className={open ? "ln-btn ln-btn-sm ln-on" : "ln-btn ln-btn-sm"} aria-pressed={open} onClick={() => setOpen(!open)}>
                Not solved yet
              </button>
              <Finder label="Search projects" value={find} onChange={setFind} />
            </div>
          )}
          <p className="ln-sr" role="status">
            {plural(hits.length, "project")}
          </p>
          {hits.length === 0 ? (
            <Box>
              <p>{all.length === 0 ? "The first projects are on their way." : "No project fits."}</p>
              {all.length === 0 ? null : (
                <button type="button" className="ln-btn" onClick={() => (setKind("all"), setLevel("any"), setOpen(false), setFind(""))}>
                  Show all {all.length}
                </button>
              )}
            </Box>
          ) : (
            <ul className="vk-cards pr-cards">
              {hits.map((p) => (
                <li key={p.slug}>
                  <Card project={p} running={query.data.running?.slug === p.slug} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {children}
    </div>
  );
}

function Card({ project: p, running }: { readonly project: ProjectCard; readonly running: boolean }) {
  const { icon: Icon, tone, name } = KINDS[p.kind];
  return (
    <ScreenLink to={projectPath(p.slug)} className={`vk-tint pr-card ${toneClass(tone)}`}>
      <span className="pr-card-h">
        <span className="vk-tile" aria-hidden="true">
          <Icon />
        </span>
        <span className="ln-grow" />
        {running ? (
          <span className="pr-mini">Running now</span>
        ) : p.best === null ? null : (
          <b className={pointsTone(p.best)}>
            {p.best === 100 ? <Check aria-hidden="true" /> : null}
            {p.best} points
          </b>
        )}
      </span>
      <h2 lang={langOf(p.textLanguage)} data-content>
        {p.title}
      </h2>
      <span className="pr-line" lang={langOf(p.textLanguage)} data-content>
        {p.summary}
      </span>
      <span className="pr-topics">
        {p.topics.map((t) => (
          <span key={t} className="pr-mini">
            {topicName(t)}
          </span>
        ))}
      </span>
      <span className="pr-card-f">
        <LevelOf of={p.difficulty} /> <span>{p.minutes} min</span> <span className="ln-grow" /> <span>{name}</span>
      </span>
    </ScreenLink>
  );
}

export function ProjectOne({ slug }: { readonly slug: string }) {
  const query = useProject(slug);
  const wait = useWait(query);
  const { setTitle } = useLearn();
  const title = query.data?.title;
  useEffect(() => (title === undefined ? undefined : setTitle?.(title)), [title, setTitle]);
  return <div className="vk-stack">{query.data === undefined ? wait : <Whole page={query.data} />}</div>;
}

const AI_RULE = { allowed: "Your own AI tools are fine", hints: "Ask an AI for hints, not code", off: "Work without an AI" } as const;

function Whole({ page }: { readonly page: Page }) {
  const { signedIn } = useLearnData();
  const { asking, start, ask, close } = useStart(page);
  const { tone, name } = KINDS[page.kind];
  const say = sayer(page.textLanguage);
  const lang = langOf(page.textLanguage);
  const own = page.running?.slug === page.slug ? page.running : null;
  const facts: readonly (readonly [string, ReactNode])[] = [
    ["Level", <LevelOf key="l" of={page.difficulty} />],
    ["Kind", name],
    ["Time", `${page.minutes} minutes`],
    ["Languages", page.languages.map((l) => LANGUAGES[l]).join(", ")],
    ["Checks", `${page.shownChecks} you can see, ${page.hiddenChecks} hidden`],
    ["AI", AI_RULE[page.ai]],
    ["Topics", page.topics.map(topicName).join(", ")],
  ];
  return (
    <>
      <PageHead title={page.title} sub={page.summary} tone={tone} lang={lang} content>
        {!signedIn ? (
          <ScreenLink to={`signin?next=${encodeURIComponent(projectPath(page.slug))}`} className="ln-btn ln-btn-pri">
            Sign in to start
          </ScreenLink>
        ) : own?.state === "running" ? (
          <ScreenLink to={workPath(own.runId)} className="ln-btn ln-btn-pri">
            Go on
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        ) : (
          <button type="button" className="ln-btn ln-btn-pri" onClick={ask} disabled={page.running?.state === "running" || start.isPending}>
            <Play aria-hidden="true" />
            {page.runs.length > 0 ? "Start again" : "Start"}
          </button>
        )}
      </PageHead>
      {page.running === null || (own !== null && own.state === "running") ? null : (
        <>
          <RunningNow run={page.running} />
          {own === null && page.running.state === "running" ? <p className="ln-faint">One clock at a time: end that run to start this project.</p> : null}
        </>
      )}
      <div className="vk-two">
        <div className="vk-stack">
          <Box>
            <div className="pr-text" lang={lang} data-content>
              <Markdown source={page.brief} headingBase={2} />
            </div>
          </Box>
          <Box title="How it is scored" id="pr-score">
            <ul className="pr-worth" data-content>
              {page.groups.map((g) => (
                <li key={g.id}>
                  <b>{g.worth}</b>
                  <span>{say(g.title)}</span>
                </li>
              ))}
            </ul>
            <p>A part counts when all its checks pass. Submit as often as you like while the clock runs. Your best one stays.{signedIn ? " The first time you get all 100 in time, and before our answer, you earn coins and keep your streak." : ""}</p>
          </Box>
          {page.board && signedIn ? <Board slug={page.slug} /> : null}
        </div>
        <aside className="vk-stack">
          <Box>
            <dl className="pr-facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Box>
          <Said votes={page.votes} />
          <Box title="Your runs" id="pr-runs" flush={page.runs.length > 0}>
            {page.runs.length === 0 ? (
              <p>None yet. Even a half answer gets points.</p>
            ) : (
              page.runs.slice(0, 8).map((r) => (
                <ScreenLink key={r.id} to={r.state === "running" ? workPath(r.id) : resultPath(r.id)} className="vk-row">
                  <b className={r.best === null && r.lateBest === null ? "pr-run" : `pr-run ${pointsTone(r.best ?? r.lateBest!)}`}>{r.best === null && r.lateBest === null ? "No points" : `${r.best ?? r.lateBest} points`}</b>
                  <span className="ln-grow">
                    {new Date(r.startedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, {LANGUAGES[r.language]}
                    {r.best === null && r.lateBest !== null ? <small>After time</small> : null}
                  </span>
                  <ChevronRight aria-hidden="true" />
                </ScreenLink>
              ))
            )}
          </Box>
        </aside>
      </div>
      {asking ? <StartDialog page={page} start={start} onClose={close} /> : start.isError ? <p className="ln-notice ln-notice-error" role="alert">That did not start. Try again.</p> : null}
    </>
  );
}
