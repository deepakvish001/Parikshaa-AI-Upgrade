import { useEffect, useId, useState } from "react";
import { Empty } from "@parikshaa/brand/kit";
import type { HubView } from "@parikshaa/core/browser";
import { useCoreCs, type CoreCsView } from "./api-tools.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { CountsLine, SignedOutLine } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useCatalog, useHub, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Search } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { PageHead } from "./page-head.tsx";
import { Step, stepStates } from "./LearnHub.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { tagWords } from "./tag-words.ts";
import { fill } from "./text.ts";
import "./learn-hub.css";
import "./learn-tools.css";

/**
 * Core CS (TP7): the order to learn databases, SQL, operating systems and networks in, as a timeline of courses and
 * sheets, then the topics to practise. The timeline is a hub of the site's catalog (TP1) that staff name in the
 * console ("Aptitude and quizzes", Core CS; `core-cs` to begin with), so its headline, steps, order, courses and their
 * sizes are all edited where every other course is. `core-cs/<roadmap>` opens one of the hub's roadmaps.
 */

const SCREEN = screenById("core-cs")!;

export const CS = {
  signedOut: ["You are not signed in, so the courses show without your progress."],
  steps: "Steps",
  tabs: "Core CS roadmaps",
  noneTitle: "The core CS courses are on their way",
  noneBody: "They show here as soon as they are published.",
  toCourses: "See the courses",
  find: "Search topics",
  findHint: "deadlock, joins, TCP…",
  nothing: "No topic matches “{q}”.",
  found: "{n} topics match",
  questions: "{n} questions",
  question: "1 question",
} as const;

const NAMES: Readonly<Record<string, string>> = { "cs-dbms": "DBMS", "cs-os": "Operating systems", "cs-cn": "Computer networks", "cs-oop": "OOP", "sql-concept": "SQL", "dsa-concept": "Data structures and complexity" };

export function CoreCs({ sub }: LanePageProps) {
  const view = useCoreCs();
  // Forced on for a look (`?learn_full=1`) while the API has it off, or a server before it: the default hub, no topics.
  const off = view.isError && !waitingForNetwork(view);
  const cs: CoreCsView | undefined = view.data ?? (off ? { hub: "core-cs", practiceTitle: "", topics: [] } : undefined);
  // The catalog, which the shell has read, lists the site's hubs: one not made yet is not asked for (a 404 at each visit).
  const index = useCatalog();
  const settled = index.data !== undefined || index.isError;
  const none = cs !== undefined && index.data !== undefined && !index.data.hubs.some((h) => h.slug === cs.hub);
  const hub = useHub(settled && !none ? (cs?.hub ?? null) : null, sub ?? undefined);
  const settings = useSettings();
  // The topics need no hub: with questions on the site they show while the courses are still on their way.
  const topics = cs !== undefined && cs.topics.length > 0 && screenOn(settings, "aptitude") ? <Topics cs={cs} /> : null;
  const title = <PageHead title={SCREEN.title[0]} tone="teal" picture="os" />;
  if (hub.data !== undefined && cs !== undefined) return <Page view={hub.data} cs={cs} />;
  return (
    <div className="ln-stack lg-page">
      {title}
      {waitingForNetwork(view) || waitingForNetwork(hub) ? (
        <Offline waiting />
      ) : none || hub.isError ? (
        none || isNotFound(hub.error) ? (
          (topics ?? (
            <Empty
              icon={<SCREEN.icon />}
              title={CS.noneTitle}
              body={CS.noneBody}
              headingLevel={2}
              action={
                <ScreenLink to="courses" className="ln-btn ln-btn-pri">
                  {CS.toCourses}
                </ScreenLink>
              }
            />
          ))
        ) : (
          <Failed error={hub.error} onRetry={() => void hub.refetch()} retrying={hub.isFetching} />
        )
      ) : (
        <Loading shape="cards" />
      )}
    </div>
  );
}

function Page({ view, cs }: { readonly view: HubView; readonly cs: CoreCsView }) {
  const { setTitle } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const settings = useSettings();
  const lang = langOf(view.hub.textLanguage);
  const steps = view.roadmap?.steps ?? [];
  const states = stepStates(steps);
  const name = view.hub.title;
  useEffect(() => {
    setTitle?.(name);
    return () => setTitle?.(null);
  }, [name, setTitle]);
  return (
    <div className="lh-page">
      {online ? null : <Offline />}
      <PageHead
        title={name}
        content
        lang={lang}
        tone="teal"
        picture="os"
        {...(name === SCREEN.title[0] ? {} : { eyebrow: SCREEN.title[0] })}
        sub={
          view.hub.subtitle === "" ? null : (
            <span data-content lang={lang}>
              {view.hub.subtitle}
            </span>
          )
        }
      >
        <CountsLine counts={view.counts} />
      </PageHead>
      {signedIn ? null : <SignedOutLine next="core-cs" text={CS.signedOut} />}
      {view.roadmaps.length < 2 ? null : (
        <nav aria-label={CS.tabs} className="lg-pills">
          {view.roadmaps.map((r) => (
            <ScreenLink key={r.slug} to={`core-cs/${r.slug}`} className="lg-pill" current={r.slug === view.roadmap?.slug}>
              {r.title}
            </ScreenLink>
          ))}
        </nav>
      )}
      {steps.length === 0 ? (
        <Empty icon={<SCREEN.icon />} title={CS.noneTitle} body={CS.noneBody} headingLevel={2} />
      ) : (
        <ol className="lh-steps" aria-label={CS.steps}>
          {steps.map((step, i) => (
            <Step key={step.id} step={step} n={i + 1} state={signedIn ? states[i]! : "next"} lang={lang} />
          ))}
        </ol>
      )}
      {/* The questions open on aptitude's page, so they show while it does. */}
      {cs.topics.length === 0 || !screenOn(settings, "aptitude") ? null : <Topics cs={cs} />}
    </div>
  );
}

const slugOf = (section: string, topic: string) => `${section} ${topic}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120).replace(/-+$/, "");

function Topics({ cs }: { readonly cs: CoreCsView }) {
  const id = useId();
  const [q, setQ] = useState("");
  const wanted = q.trim().toLowerCase();
  const shown = cs.topics.filter((t) => `${tagWords(t.topic)} ${NAMES[t.section] ?? t.section}`.toLowerCase().includes(wanted));
  return (
    <section className="ln-card ln-card-pad lg-cs" aria-labelledby={`${id}-h`}>
      <div className="lg-cs-h">
        <h2 className="ln-h3 ln-grow" id={`${id}-h`}>
          {cs.practiceTitle}
        </h2>
        <label className="lg-find">
          <span className="ln-sr">{CS.find}</span>
          <Search aria-hidden="true" />
          <input type="search" className="ln-input" value={q} placeholder={CS.findHint} maxLength={60} onChange={(event) => setQ(event.target.value)} />
        </label>
      </div>
      <p className="ln-sr" role="status">
        {wanted === "" ? "" : fill(CS.found, { n: shown.length })}
      </p>
      {shown.length === 0 ? (
        <p className="ln-faint">{fill(CS.nothing, { q: q.trim() })}</p>
      ) : (
        <ul className="lg-chips">
          {shown.map((t) => (
            <li key={`${t.section}/${t.topic}`}>
              <ScreenLink to={`aptitude/${slugOf(t.section, t.topic)}`} className="lg-chip">
                <b>{tagWords(t.topic)}</b>
                <span className="ln-faint">
                  {NAMES[t.section] ?? t.section} · {t.questions === 1 ? CS.question : fill(CS.questions, { n: t.questions })}
                </span>
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
