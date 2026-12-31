import { useEffect, useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, GitCompare, Play, RotateCcw, Send, Sparkles } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import { ProjectsApi, projectPath, useRun, workPath, type Run } from "../api-projects.ts";
import { Box, toneClass } from "../box.tsx";
import { CodeLines, type Family } from "../code-lines.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { learnKey, useLearnData, useOnline } from "../data.tsx";
import { PageHead } from "../page-head.tsx";
import { clockOf } from "../run-clock.tsx";
import { langOf, useTextLang } from "../text-lang.ts";
import { Vote } from "./project-others.tsx";
import { Groups, LANGUAGES, plural, sayer, useWait } from "./project-parts.tsx";

/**
 * How a run went (docs/learn/PROJECTS-PLAN.md §2; the approved mock's `#run-…`): its points part by part, the project's
 * questions answered in the learner's own words, and our answer.
 */
export function ProjectResult({ id }: { readonly id: string }) {
  const query = useRun(id);
  const wait = useWait(query, { mine: true, title: "Sign in to see your run" });
  const { setTitle } = useLearn();
  const title = query.data?.title;
  useEffect(() => (title === undefined ? undefined : setTitle?.(title)), [title, setTitle]);
  return <div className="vk-stack">{query.data === undefined ? wait : <Whole run={query.data} />}</div>;
}

function Whole({ run }: { readonly run: Run }) {
  const say = sayer(run.textLanguage);
  const lang = langOf(run.textLanguage);
  const best = run.best ?? run.lateBest;
  const late = run.best === null && best !== null;
  const waits = run.submissions.some((s) => s.points === null);
  const newest = run.submissions.find((s) => s.points !== null);
  const top = run.submissions.filter((s) => s.points === best && s.late === late).at(-1);
  const { asked, accepted, rejected } = run.aiUse;
  const how: readonly (readonly [typeof Send, string, string | number])[] = [
    [Send, "Submissions", run.submissions.length],
    [Play, "Runs", run.runs],
    ...(asked === 0 ? [] : ([[Sparkles, "Messages to Sahayak", asked]] as const)),
    ...(accepted + rejected === 0 ? [] : ([[GitCompare, "Its changes", `${accepted} accepted, ${rejected} rejected`]] as const)),
  ];
  return (
    <>
      <PageHead title={best === null ? run.title : best === 100 ? "All 100 points" : `${best} of 100 points`} tone={best === 100 ? "green" : "blue"} sub={<span data-content>{`${run.title}, ${LANGUAGES[run.language]}${top === undefined ? "" : `, after ${clockOf(top.after)}`}${late ? ", when the time was over" : ""}${top?.withAi === true ? ", with AI" : ""}`}</span>}>
        {run.state === "over" ? (
          <ScreenLink to={projectPath(run.slug)} className="ln-btn">
            <RotateCcw aria-hidden="true" />
            Start again
          </ScreenLink>
        ) : (
          <ScreenLink to={workPath(run.id)} className="ln-btn ln-btn-pri">
            Go on
          </ScreenLink>
        )}
      </PageHead>
      {waits ? (
        <p className="ln-notice ln-notice-info" role="status">
          Your last files are with the judge. Their points show here in a moment.
        </p>
      ) : null}
      <div className="vk-two">
        <div className="vk-stack">
          <Box title="What held and what did not" id="pr-held" sub={newest === undefined || newest === top ? undefined : "Your last submission"} flush={newest !== undefined}>
            {newest === undefined ? <p>{waits ? "It is being checked." : "Nothing was submitted in this run, so there are no points."}</p> : <Groups groups={run.groups} checks={run.checks} submission={newest} say={say} />}
          </Box>
          {run.explain.length === 0 ? null : <Explain run={run} lang={lang} />}
          <Reference run={run} />
        </div>
        <aside className="vk-stack">
          <Box title="How you worked" id="pr-how" flush>
            {how.map(([Icon, name, n]) => (
              <div key={name} className={`vk-row ${toneClass("sky")}`}>
                <span className="vk-tile" aria-hidden="true">
                  <Icon />
                </span>
                <span className="ln-grow">{name}</span>
                <b>{n}</b>
              </div>
            ))}
          </Box>
          {newest === undefined ? null : <Vote slug={run.slug} />}
        </aside>
      </div>
    </>
  );
}

function useStep(run: Run) {
  const { site } = useLearn();
  const { client, token } = useLearnData();
  const { textLang } = useTextLang();
  const queryClient = useQueryClient();
  const api = useMemo(() => new ProjectsApi(client, { textLang }), [client, textLang]);
  return { api, told: (next: Run) => queryClient.setQueryData(learnKey(site, "projects", "run", run.id, textLang, token), next) };
}

const LEAST = 15;
const MARKS = ["Yes", "Partly", "No"] as const;

function Explain({ run, lang }: { readonly run: Run; readonly lang: string }) {
  const done = run.explain.filter((e) => e.mark !== null).length;
  return (
    <Box title="Explain it" id="pr-explain" sub={`As you would to an interviewer.${run.sahayak ? " Sahayak is closed here." : ""}`} side={<span className="pr-count">{done === 0 ? plural(run.explain.length, "question") : `${done} of ${run.explain.length}`}</span>} flush>
      <ol className="pr-explain">
        {run.explain.map((e, i) => (
          <Question key={i} run={run} at={i} e={e} lang={lang} />
        ))}
      </ol>
    </Box>
  );
}

function Question({ run, at, e, lang }: { readonly run: Run; readonly at: number; readonly e: Run["explain"][number]; readonly lang: string }) {
  const { api, told } = useStep(run);
  const online = useOnline();
  const [mine, setMine] = useState(e.answer ?? "");
  const answer = useMutation({ mutationFn: () => api.answer(run.id, at, mine.trim()), onSuccess: told });
  const mark = useMutation({ mutationFn: (m: number) => api.mark(run.id, at, m), onSuccess: told });
  const id = `pr-q-${at}`;
  return (
    <li>
      <label htmlFor={id} lang={lang} data-content>
        <span className={`vk-tile ${toneClass(e.mark === null ? "blue" : "green")}`} aria-hidden="true">
          {e.mark === null ? at + 1 : <Check />}
        </span>
        <span>{e.q}</span>
      </label>
      <textarea id={id} className="ln-input" rows={3} maxLength={4000} placeholder="Two or three lines" value={mine} onChange={(event) => setMine(event.target.value)} />
      {e.good === null || mine.trim() !== e.answer ? (
        <button type="button" className="ln-btn" disabled={mine.trim().length < LEAST || answer.isPending || !online} onClick={() => answer.mutate()}>
          {e.good === null ? "Compare with a good answer" : "Save my new answer"}
        </button>
      ) : null}
      {e.good === null ? null : (
        <>
          <div className="pr-good">
            <p className="ln-faint">A good answer</p>
            <div lang={lang} data-content>
              <Markdown source={e.good} />
            </div>
          </div>
          <div className="pr-marks" role="group" aria-label="Was this in your answer?">
            <span>Was this in yours?</span>
            {MARKS.map((name, m) => (
              <button key={name} type="button" className={e.mark === m ? "ln-btn ln-btn-sm ln-on" : "ln-btn ln-btn-sm"} aria-pressed={e.mark === m} disabled={mark.isPending || !online} onClick={() => mark.mutate(m)}>
                {name}
              </button>
            ))}
          </div>
        </>
      )}
      {answer.isError || mark.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          That was not saved. Try again.
        </p>
      ) : null}
    </li>
  );
}

const familyOf = (path: string): Family => (path.endsWith(".py") ? "py" : "js");

function Reference({ run }: { readonly run: Run }) {
  const { api, told } = useStep(run);
  const online = useOnline();
  const open = useMutation({
    mutationFn: () => api.reference(run.id),
    onSuccess: () => told({ ...run, reference: "seen" }),
  });
  return (
    <Box title="Our answer" id="pr-ref">
      {open.data !== undefined ? (
        <div className="pr-ref">
          <div className="pr-text" lang={langOf(open.data.textLanguage)} data-content>
            <Markdown source={open.data.editorial} headingBase={3} />
          </div>
          {Object.entries(open.data.files).map(([path, text]) => (
            <section key={path}>
              <h3>{path}</h3>
              <CodeLines code={text.trimEnd()} family={familyOf(path)} label={`Our ${path}`} />
            </section>
          ))}
        </div>
      ) : run.reference === "closed" ? (
        <p>It opens at 100 points, or when this run is over and you have submitted once.</p>
      ) : (
        <>
          <p>{run.reference === "seen" ? "You have opened it before." : run.state === "over" ? "You are done here, so it is open. After you read it, new runs of this project are marked." : "It is open. What you submit after reading it is marked."}</p>
          <button type="button" className="ln-btn" disabled={open.isPending || !online} onClick={() => open.mutate()}>
            {open.isPending ? "Opening…" : "Show our answer"}
          </button>
          {open.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              That did not open. Try again.
            </p>
          ) : null}
        </>
      )}
    </Box>
  );
}
