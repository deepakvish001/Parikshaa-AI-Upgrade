import { Suspense, useEffect, useMemo } from "react";
import { lazy } from "../lazy-chunk.ts";
import { Empty } from "@parikshaa/brand/kit";
import type { HubView } from "@parikshaa/core/browser";
import { useCoreCs, type CoreCsView } from "./api-tools.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { SignedOutLine } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useCatalog, useHub, useLearnData, useOnline, useProblemSet, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import type { SetHome } from "./LearnAptitude.tsx";
import { PageHead } from "./page-head.tsx";
import { Step, stepStates } from "./LearnHub.tsx";
import { AreaCards, areaCounts, AreaPage, Besides, QA } from "./question-area.tsx";
import { besides, CS_AREAS } from "./question-areas.ts";
import { aptitudeOf, sectionName } from "./questions.ts";
import { screenById } from "./screens.ts";
import { langOf, shownIn, useTextLang } from "./text-lang.ts";
import "./learn-hub.css";
import "./learn-tools.css";

/**
 * Core CS (docs/learn/mock-v7, `cs-dbms`): databases, networks and operating systems, each a card, then the subject's
 * questions as folders to read or to practise (question-area.tsx). The other subjects the site has questions on (object-
 * oriented programming, data structures) are by their own addresses, named in a line at the foot. Under it the order to
 * learn it all in: a hub of the site's catalog (TP1) that staff name in the console ("Aptitude and quizzes", Core CS;
 * `core-cs` to begin with), its headline, steps, order, courses and their sizes edited where every other course is.
 *
 * Addresses: `core-cs`; `core-cs/os` (a subject); `core-cs/<section-topic>` (its questions one at a time);
 * `core-cs/<roadmap>` (one of the hub's roadmaps).
 */

const SCREEN = screenById("core-cs")!;
const Questions = lazy(() => import("./LearnAptitude.tsx").then((m) => ({ default: m.Questions })));

export const CS = {
  signedOut: ["You are not signed in, so the subjects show without your progress."],
  steps: "Steps",
  courses: "Lessons and courses, in order",
  tabs: "Core CS roadmaps",
  noneTitle: "Core CS is on its way",
  noneBody: "Its questions and courses show here as soon as they are published.",
  toCourses: "See the courses",
} as const;

const HOME: SetHome = { base: "core-cs", name: SCREEN.title[0] };

export function CoreCs({ sub }: LanePageProps) {
  const { setTitle } = useLearn();
  const { signedIn } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const problems = useProblemSet("dsa", true, "questions");
  const sections = useMemo(() => aptitudeOf(problems.data?.problems ?? []), [problems.data]);
  const view = useCoreCs();
  // Forced on for a look (`?learn_full=1`) while the API has it off, or a server before it: the default hub.
  const off = view.isError && !waitingForNetwork(view);
  const cs: CoreCsView | undefined = view.data ?? (off ? { hub: "core-cs", practiceTitle: "", topics: [] } : undefined);
  // The catalog, which the shell has read, lists the site's hubs: one not made yet is not asked for (a 404 at each visit).
  const index = useCatalog();
  const settled = index.data !== undefined || index.isError;
  const none = cs !== undefined && index.data !== undefined && !index.data.hubs.some((h) => h.slug === cs.hub);
  const beside = besides(sections, "core-cs", true, sectionName);
  const asked = [...CS_AREAS, ...beside].find((a) => a.id === sub);
  const topic = sub !== null && asked === undefined && sections.some((s) => s.topics.some((x) => x.slug === sub)) ? sub : null;
  // Any other address is one of the hub's roadmaps.
  const roadmap = sub !== null && asked === undefined && topic === null ? sub : undefined;
  const hub = useHub(settled && !none && topic === null && (sub === null || asked !== undefined || problems.data !== undefined) ? (cs?.hub ?? null) : null, roadmap);
  const title = hub.data?.hub.title ?? SCREEN.title[0];
  useEffect(() => {
    if (topic !== null) return undefined;
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [title, topic, setTitle]);
  if (topic !== null) {
    return (
      <Suspense fallback={<Loading shape="list" />}>
        <Questions key={topic} topic={topic} home={HOME} />
      </Suspense>
    );
  }
  const lang = langOf(hub.data?.hub.textLanguage);
  const head = (
    <PageHead
      title={title}
      tone="teal"
      {...(hub.data === undefined ? {} : { content: true, lang })}
      sub={
        hub.data === undefined || hub.data.hub.subtitle === "" ? null : (
          <span data-content lang={lang}>
            {hub.data.hub.subtitle}
          </span>
        )
      }
    />
  );
  if (problems.data === undefined) {
    return (
      <div className="fo-page">
        {head}
        {waitingForNetwork(problems) ? <Offline waiting /> : problems.isError ? <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} /> : <Loading shape="cards" />}
      </div>
    );
  }
  // The three subjects, whether or not they have a question yet; none of the page's cards on a site with no question on any.
  const counts = areaCounts(CS_AREAS, sections);
  const any = counts.some((c) => c.of > 0) || beside.length > 0;
  const area = asked ?? counts.find((c) => c.of > 0)?.area ?? beside[0] ?? CS_AREAS[0]!;
  const courses = hub.data === undefined || (hub.data.roadmap?.steps.length ?? 0) === 0 ? null : <Courses view={hub.data} />;
  const missing = none || (hub.isError && isNotFound(hub.error)) || (hub.data !== undefined && courses === null);
  return (
    <div className="fo-page">
      {online ? null : <Offline />}
      {head}
      {signedIn ? null : <SignedOutLine next="core-cs" text={CS.signedOut} />}
      {roadmap === undefined ? null : courses}
      {any ? (
        <>
          <AreaCards label={QA.subjects} areas={counts} base="core-cs" current={area.id} />
          <AreaPage key={area.id} area={area} section={sections.find((x) => x.id === area.section)} written={[]} listIn={shownIn(textLang, problems.isPlaceholderData)} base="core-cs" here={sub === null || asked === undefined ? "core-cs" : `core-cs/${sub}`} />
          <Besides areas={beside.filter((a) => a !== area)} base="core-cs" />
        </>
      ) : missing ? (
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
      ) : hub.data === undefined ? (
        waitingForNetwork(view) || waitingForNetwork(hub) ? (
          <Offline waiting />
        ) : hub.isError ? (
          <Failed error={hub.error} onRetry={() => void hub.refetch()} retrying={hub.isFetching} />
        ) : (
          <Loading shape="cards" />
        )
      ) : null}
      {roadmap === undefined ? courses : null}
    </div>
  );
}

/** The hub's roadmap: the courses and sheets to learn it from, in order. */
function Courses({ view }: { readonly view: HubView }) {
  const { signedIn } = useLearnData();
  const lang = langOf(view.hub.textLanguage);
  const steps = view.roadmap?.steps ?? [];
  const states = stepStates(steps);
  return (
    <section className="cs-courses" aria-labelledby="cs-courses">
      <h2 className="vk-h" id="cs-courses">
        {CS.courses}
      </h2>
      {view.roadmaps.length < 2 ? null : (
        <nav aria-label={CS.tabs} className="lg-pills">
          {view.roadmaps.map((r) => (
            <ScreenLink key={r.slug} to={`core-cs/${r.slug}`} className="lg-pill" current={r.slug === view.roadmap?.slug}>
              {r.title}
            </ScreenLink>
          ))}
        </nav>
      )}
      <ol className="lh-steps" aria-label={CS.steps}>
        {steps.map((step, i) => (
          <Step key={step.id} step={step} n={i + 1} state={signedIn ? states[i]! : "next"} lang={lang} />
        ))}
      </ol>
    </section>
  );
}
