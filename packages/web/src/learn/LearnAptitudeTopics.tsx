import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { Empty } from "@parikshaa/brand/kit";
import type { CheatSection, SetCard, TopicCard, TopicPage } from "@parikshaa/core/browser";
import { useAptitude, useTopic } from "./api-tools.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { SignedOutLine } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useOnline, useProblemSet, useSettings, waitingForNetwork } from "./data.tsx";
import { Crumb } from "./folder-parts.tsx";
import { ReadBox } from "./folder-read.tsx";
import { ArrowRight, BookOpen, Timer } from "./icons.tsx";
import type { SetHome } from "./LearnAptitude.tsx";
import { MathLine, MathText } from "./maths.tsx";
import { AreaCards, areaCounts, AreaPage, Besides, QA, QuickWays } from "./question-area.tsx";
import { APTITUDE_AREAS, besides, type Area } from "./question-areas.ts";
import { aptitudeOf, isChoiceProblem, missesOf, sectionName } from "./questions.ts";
import { screenOn } from "./screen-on.ts";
import { SetScreen } from "./set-player.tsx";
import { SideFolders } from "./side-folders.tsx";
import { fill } from "./text.ts";
import { langOf, shownIn, useTextLang } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { SheetIcon, Tick } from "./tools-icons.tsx";
import { VideoEmbed } from "./video-embed.tsx";
import { PageHead } from "./page-head.tsx";
import "./learn-tools.css";

/**
 * Aptitude (docs/learn/mock-v7, `ap-quant`): a card for each section, then the section's topics as folders
 * (question-area.tsx), with every question the site has and what staff wrote on a topic in the console ("Aptitude and
 * quizzes", TP7): its theory and cheat sheet, practice sets and mocks. A topic's own pages have its steps in the side bar;
 * the clock and the marking of a set are set-player.tsx's.
 *
 * Addresses: `aptitude`; `aptitude/quant` (a section); `aptitude/<topic>` and `aptitude/<topic>/cheat-sheet`, `/set-2`,
 * `/mock-1`; the questions one at a time (LearnAptitude.tsx): `aptitude/<section-topic>`, `aptitude/misses`,
 * `aptitude/quick`.
 */

const Questions = lazy(() => import("./LearnAptitude.tsx").then((m) => ({ default: m.Questions })));

export const AT = {
  eyebrow: "Aptitude",
  signedOut: ["You are not signed in, so the topics show without your progress."],
  resources: "Read",
  theory: "Theory",
  cheat: "Cheat sheet",
  setN: "Set {n}",
  mockN: "Mock {n}",
  stNew: "not taken",
  stOpen: "under way",
  stDone: "done, best {best}%",
  stTaken: "done",
  stSignedOut: "open",
  back: "Aptitude",
  backTo: "Back to {area}",
  menu: "In this topic",
  practiceSet: "Practice sets",
  mockTest: "Mock tests",
  done: "{done} of {total} handed in",
  noneTitle: "No aptitude questions here yet",
  noneQuestions: "When the site's team adds choice or number questions (a starter pack, or a bulk upload), they show here by topic.",
  toPractice: "Open DSA Problems",
  missingTitle: "This page is not here",
  missingBody: "It may have been renamed or taken down. Pick a topic from Aptitude.",
  noTheory: "The theory for this topic is on its way",
  noTheoryBody: "Its sets and mocks are open meanwhile.",
  nextStep: "Next: {name}",
  video: "Video: {topic}",
} as const;

const HOME: SetHome = { base: "aptitude", name: AT.eyebrow };

/** The page under `aptitude`: its sections, one topic's pages, or the questions of one one at a time. */
export function AptitudeHome({ sub }: { readonly sub: string | null }) {
  const hub = useAptitude();
  const { textLang } = useTextLang();
  const problems = useProblemSet("dsa", true, "questions");
  const online = useOnline();
  const { signedIn } = useLearnData();
  const csOn = screenOn(useSettings(), "core-cs");
  const sections = useMemo(() => aptitudeOf(problems.data?.problems ?? []), [problems.data]);
  const [first = "", second] = (sub ?? "").split("/") as [string | undefined, string | undefined];
  const topics = hub.data?.topics ?? [];
  // Heard from once is enough for the questions below: a read of it in the other language takes no question off the page.
  const heard = useRef(false);
  if (hub.data !== undefined || hub.isError) heard.current = true;
  const known = topics.find((t) => t.slug === first);
  if (known !== undefined) return <TopicScreen key={first} topic={known} part={second ?? "theory"} />;
  if (second !== undefined && hub.data !== undefined) return <Missing />;
  const beside = besides(sections, "aptitude", csOn, sectionName);
  const areas = [...APTITUDE_AREAS, ...beside];
  // "questions": the address of the questions one at a time, before they had a page each.
  const asked = first === "" || first === "questions" ? undefined : areas.find((a) => a.id === first);
  // An address that is no section is a topic's questions, the misses or ten at random, once the list says there is no such section.
  if (first !== "" && first !== "questions" && asked === undefined && second === undefined && (problems.data !== undefined || first === "misses" || first === "quick")) {
    // Not while the hub may still name it: a topic staff wrote opens on its theory.
    if (heard.current || first === "misses" || first === "quick") {
      return (
        <Suspense fallback={<Loading shape="list" />}>
          <Questions key={first} topic={first} home={HOME} />
        </Suspense>
      );
    }
  }
  const title = hub.data?.title === undefined || hub.data.title === "" ? AT.eyebrow : hub.data.title;
  const waiting = waitingForNetwork(problems) || (!heard.current && waitingForNetwork(hub));
  if (problems.data === undefined || !heard.current) {
    return (
      <div className="fo-page">
        <PageHead title={title} tone="pink" />
        {waiting ? <Offline waiting /> : problems.isError ? <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} /> : <Loading shape="cards" />}
      </div>
    );
  }
  const written = (area: Area) => topics.filter((x) => (area.written === undefined ? false : x.section === area.written));
  // A section staff made that is none of the three: its topics stand with the first.
  const other = topics.filter((x) => !APTITUDE_AREAS.some((a) => a.written === x.section));
  const counts = areaCounts(APTITUDE_AREAS, sections).filter((c, i) => c.of > 0 || written(c.area).length > 0 || (i === 0 && other.length > 0));
  const area = asked ?? counts[0]?.area ?? beside[0];
  const all = problems.data.problems.filter(isChoiceProblem);
  return (
    <div className="fo-page">
      {online ? null : <Offline />}
      <PageHead title={title} sub={hub.data?.subtitle === undefined || hub.data.subtitle === "" ? null : hub.data.subtitle} tone="pink">
        <QuickWays hub={hub.data} questions={all.length} mistakes={signedIn ? missesOf(all).length : 0} />
      </PageHead>
      {signedIn ? null : <SignedOutLine next="aptitude" text={AT.signedOut} />}
      {area === undefined ? (
        <Empty
          title={AT.noneTitle}
          body={AT.noneQuestions}
          headingLevel={2}
          action={
            <ScreenLink to="practice" className="ln-btn ln-btn-pri">
              {AT.toPractice}
            </ScreenLink>
          }
        />
      ) : (
        <>
          {counts.length === 0 ? null : <AreaCards label={QA.sections} areas={counts} base="aptitude" current={area.id} />}
          <AreaPage key={area.id} area={area} section={sections.find((x) => x.id === area.section)} written={area === APTITUDE_AREAS[0] ? [...written(area), ...other] : written(area)} listIn={shownIn(textLang, problems.isPlaceholderData)} base="aptitude" here={first === "" || first === "questions" ? (sub ?? "aptitude").replace(/^questions$/, "aptitude/questions") : `aptitude/${first}`} />
        </>
      )}
      <Besides areas={beside.filter((a) => a !== area)} base="aptitude" />
    </div>
  );
}

function Missing() {
  return (
    <Empty
      title={AT.missingTitle}
      body={AT.missingBody}
      headingLevel={2}
      action={
        <ScreenLink to="aptitude" className="ln-btn ln-btn-pri">
          {AT.back}
        </ScreenLink>
      }
    />
  );
}

const partOf = (s: SetCard) => `${s.kind === "mock" ? "mock" : "set"}-${s.number}`;
const stateWord = (s: SetCard) =>
  s.standing === null ? AT.stSignedOut : s.standing.open ? AT.stOpen : s.standing.taken > 0 ? s.standing.best === null ? AT.stTaken : fill(AT.stDone, { best: s.standing.best }) : AT.stNew;

/* ---------------- a topic ---------------- */

function TopicScreen({ topic, part }: { readonly topic: TopicCard; readonly part: string }) {
  const { setTitle } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  // While a paper is open the topic's steps step back: there is one thing to do.
  const [paper, setPaper] = useState(false);
  useEffect(() => {
    setTitle?.(topic.title);
    return () => setTitle?.(null);
  }, [topic.title, setTitle]);
  const handed = topic.sets.filter((s) => (s.standing?.taken ?? 0) > 0).length;
  const set = topic.sets.find((s) => partOf(s) === part);
  const area = APTITUDE_AREAS.find((a) => a.written === topic.section) ?? APTITUDE_AREAS[0]!;
  const home = `aptitude/${area.id}?at=${encodeURIComponent(topic.slug)}`;
  const { go } = useLearn();
  const back = useMemo(() => ({ label: fill(AT.backTo, { area: area.name }), go: () => go(home) }), [area.name, go, home]);
  const row = (to: string, name: string, here: boolean, mark: ReactNode, after?: ReactNode) => (
    <li key={to}>
      <ScreenLink to={to} className="sf-row" current={here}>
        {mark}
        <span className="sf-name">{name}</span>
        {after}
      </ScreenLink>
    </li>
  );
  const group = (kind: "set" | "mock") =>
    topic.sets
      .filter((s) => s.kind === kind)
      .map((s) =>
        row(
          `aptitude/${topic.slug}/${partOf(s)}`,
          fill(kind === "set" ? AT.setN : AT.mockN, { n: s.number ?? 0 }),
          partOf(s) === part,
          (s.standing?.taken ?? 0) > 0 ? <Tick aria-hidden="true" className="fo-ok" /> : <Timer aria-hidden="true" />,
          <span className="ln-sr">{stateWord(s)}</span>,
        ),
      );
  const heading = (name: string) => <li className="lg-tree-h">{name}</li>;
  return (
    <div className={`lg-topic${paper ? " lg-topic-paper" : ""}`}>
      {paper ? null : (
        <div className="fo-tools">
          <SideFolders title={topic.title} sub={signedIn && topic.sets.length > 0 ? fill(AT.done, { done: handed, total: topic.sets.length }) : AT.eyebrow} back={back}>
            <ul className="ln-tone ln-t-violet" aria-label={AT.menu}>
              {heading(AT.resources)}
              {row(`aptitude/${topic.slug}`, AT.theory, part === "theory", <BookOpen aria-hidden="true" />)}
              {topic.cheat ? row(`aptitude/${topic.slug}/cheat-sheet`, AT.cheat, part === "cheat-sheet", <SheetIcon aria-hidden="true" />) : null}
              {topic.sets.some((s) => s.kind === "set") ? heading(AT.practiceSet) : null}
              {group("set")}
              {topic.sets.some((s) => s.kind === "mock") ? heading(AT.mockTest) : null}
              {group("mock")}
            </ul>
          </SideFolders>
          <Crumb parts={[{ name: AT.eyebrow, to: "aptitude" }, { name: area.name, to: `aptitude/${area.id}` }, { name: topic.title, lang: langOf(topic.textLanguage) }]} />
        </div>
      )}
      <div className="lg-main">
        {online ? null : <Offline />}
        {set !== undefined ? (
          <SetScreen
            key={set.id}
            id={set.id}
            eyebrow={topic.title}
            onPaper={setPaper}
            back={
              <ScreenLink to={`aptitude/${topic.slug}`} className="ln-btn">
                {AT.theory}
              </ScreenLink>
            }
          />
        ) : part === "theory" || part === "cheat-sheet" ? (
          <Reading slug={topic.slug} cheat={part === "cheat-sheet"} next={topic.sets.find((s) => (s.standing?.taken ?? 0) === 0)} />
        ) : (
          <Missing />
        )}
      </div>
    </div>
  );
}

function Reading({ slug, cheat, next }: { readonly slug: string; readonly cheat: boolean; readonly next: SetCard | undefined }) {
  const topic = useTopic(slug);
  const settings = useSettings();
  if (topic.data === undefined) {
    if (waitingForNetwork(topic)) return <Offline waiting />;
    if (topic.isPending) return <Loading shape="doc" />;
    return isNotFound(topic.error) ? <Missing /> : <Failed error={topic.error} onRetry={() => void topic.refetch()} retrying={topic.isFetching} />;
  }
  const t: TopicPage = topic.data;
  const lang = langOf(t.textLanguage);
  return (
    <ReadBox
      tone="violet"
      from={cheat ? AT.cheat : AT.theory}
      title={t.title}
      lang={lang}
      heading="h1"
      side={<TextLangSwitch languages={t.textLanguages} served={t.textLanguage} compact />}
      foot={
        <>
          {!cheat && t.cheat ? (
            <ScreenLink to={`aptitude/${slug}/cheat-sheet`} className="ln-btn">
              <SheetIcon aria-hidden="true" />
              {AT.cheat}
            </ScreenLink>
          ) : null}
          <span className="ln-grow" />
          {next === undefined ? null : (
            <ScreenLink to={`aptitude/${slug}/${partOf(next)}`} className="ln-btn ln-btn-pri">
              {fill(AT.nextStep, { name: fill(next.kind === "mock" ? AT.mockN : AT.setN, { n: next.number ?? 0 }) })}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
        </>
      }
    >
      {t.summary === "" ? null : (
        <p className="lg-summary" lang={lang}>
          {t.summary}
        </p>
      )}
      {cheat ? (
        <div className="lg-cheat" data-content lang={lang}>
          {t.text.cheat.map((section, i) => (
            <Cheat key={`${i}-${section.title}`} section={section} />
          ))}
        </div>
      ) : (
        <>
          <VideoEmbed url={t.videoUrl} title={fill(AT.video, { topic: t.title })} hosts={settings.video.hosts} />
          {t.text.theory.trim() === "" ? (
            <Empty title={AT.noTheory} body={AT.noTheoryBody} headingLevel={2} />
          ) : (
            <div className="ln-md lg-theory" data-content lang={lang}>
              <MathText source={t.text.theory} headingBase={1} />
            </div>
          )}
        </>
      )}
    </ReadBox>
  );
}

/** One part of a cheat sheet, folding: open to begin with, so a print has all of it. */
function Cheat({ section }: { readonly section: CheatSection }) {
  return (
    <details className="ln-card lg-fold" open>
      <summary>
        <h2 className="ln-h3">{section.title}</h2>
      </summary>
      <div className="lg-fold-in">
        {section.type === "table" ? (
          <div className="lg-scroll" tabIndex={0} role="group" aria-label={section.title}>
            {/* The roles are written out: on a phone each row is a block, and a browser may then drop them. */}
            <table role="table">
              <thead role="rowgroup">
                <tr role="row">
                  {section.columns.map((c) => (
                    <th key={c} scope="col" role="columnheader">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {section.rows.map((row, i) => (
                  <tr key={i} role="row">
                    {row.map((cell, j) => (
                      <td key={j} role="cell" data-label={section.columns[j]}>
                        <MathLine text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : section.type === "list" ? (
          <ul className="lg-ticks">
            {section.items.map((item) => (
              <li key={item}>
                <Tick aria-hidden="true" />
                <MathLine text={item} />
              </li>
            ))}
          </ul>
        ) : section.type === "faq" ? (
          <dl className="lg-faq">
            {section.items.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>
                  <MathText source={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="ln-md">
            <MathText source={section.text} />
          </div>
        )}
      </div>
    </details>
  );
}
