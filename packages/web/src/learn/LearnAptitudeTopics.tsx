import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { Empty, Meter, Seg } from "@parikshaa/brand/kit";
import type { AptitudeHub, CheatSection, SetCard, TopicCard, TopicPage } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { useAptitude, useTopic } from "./api-tools.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { SignedOutLine } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, Timer } from "./icons.tsx";
import { MathLine, MathText } from "./maths.tsx";
import { SetScreen } from "./set-player.tsx";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { Back, SheetIcon, Tick } from "./tools-icons.tsx";
import { VideoEmbed } from "./video-embed.tsx";
import "./learn-tools.css";

/**
 * Aptitude by topic (TP7): a section's topics in a table, each with its theory and cheat sheet, four practice sets and
 * two mocks; a topic's own pages with its steps down the side. All of it is what staff wrote in the console
 * ("Aptitude and quizzes"); the clock and the marking are set-player.tsx's.
 *
 * Addresses: `aptitude`; `aptitude/<topic>` and `aptitude/<topic>/cheat-sheet`, `/set-2`, `/mock-1`;
 * `aptitude/questions`, the site's questions one at a time (LearnAptitude.tsx), with the addresses it had:
 * `aptitude/misses`, `aptitude/<section-topic>`. A site with no topic written yet has that page alone, as before.
 */

const Questions = lazy(() => import("./LearnAptitude.tsx").then((m) => ({ default: m.Aptitude })));

export const AT = {
  eyebrow: "Aptitude",
  signedOut: ["You are not signed in, so the topics show without your progress."],
  sections: "Section",
  views: "Show",
  cheats: "Cheat sheets",
  practice: "Practice",
  mocks: "Mocks",
  progress: "{done} / {total}",
  progressName: "Topics done in {section}",
  progressWords: "{done} of {total} topics done",
  topic: "Topic",
  resources: "Resources",
  sets: "Practice sets",
  mockTests: "Mock tests",
  open: "Open",
  openTopic: "Open {topic}",
  theory: "Theory",
  cheat: "Cheat sheet",
  readTheory: "{topic}: theory",
  readCheat: "{topic}: cheat sheet",
  setName: "{topic}, set {n}: {state}",
  mockName: "{topic}, mock {n}: {state}",
  setN: "Set {n}",
  mockN: "Mock {n}",
  stNew: "not taken",
  stOpen: "under way",
  stDone: "done, best {best}%",
  stTaken: "done",
  stSignedOut: "open",
  none: "None yet",
  noCheats: "No cheat sheet in this section yet",
  noMocks: "No mock in this section yet",
  noneBody: "It shows here as soon as it is published.",
  byQuestion: "Practise question by question",
  byQuestionBody: "Every choice and number question on the site, by tag, with no clock.",
  back: "Aptitude",
  menu: "In this topic",
  free: "Free",
  practiceSet: "Practice sets",
  mockTest: "Mock tests",
  done: "{done} / {total} handed in",
  missingTitle: "This page is not here",
  missingBody: "It may have been renamed or taken down. Pick a topic from Aptitude.",
  noTheory: "The theory for this topic is on its way",
  noTheoryBody: "Its sets and mocks are open meanwhile.",
  nextStep: "Next: {name}",
  video: "Video: {topic}",
} as const;

/** The page under `aptitude`: by topic where the site has topics, else question by question as before. */
export function AptitudeHome({ sub }: { readonly sub: string | null }) {
  const hub = useAptitude();
  const questions = (topic: string | null) => (
    <Suspense fallback={<Loading shape="list" />}>
      <Questions key={topic ?? ""} topic={topic} />
    </Suspense>
  );
  const [first, second] = (sub ?? "").split("/") as [string, string | undefined];
  // A site with no topic, once known to be one, stays one: a later read that fails (another language, no network) must
  // not take away the questions on show.
  const without = useRef(false);
  // A server without topics, or the screen forced on for a look: the questions, as before.
  if (hub.data !== undefined) without.current = hub.data.topics.length === 0;
  else if (isNotFound(hub.error) || (hub.error instanceof ApiError && hub.error.code === "off")) without.current = true;
  if (without.current) return questions(sub === "questions" ? null : sub);
  if (hub.data === undefined) {
    return (
      <div className="ln-stack">
        <h1 className="ln-page-h1">{AT.eyebrow}</h1>
        {waitingForNetwork(hub) ? <Offline waiting /> : hub.isPending ? <Loading shape="list" /> : <Failed error={hub.error} onRetry={() => void hub.refetch()} retrying={hub.isFetching} />}
      </div>
    );
  }
  if (first === "questions") return questions(null);
  const known = hub.data.topics.find((t) => t.slug === first);
  if (known !== undefined) return <TopicScreen key={first} topic={known} part={second ?? "theory"} />;
  if (sub !== null) return second === undefined ? questions(sub) : <Missing />;
  return <Hub hub={hub.data} />;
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

/* ---------------- the hub ---------------- */

type View = "cheats" | "practice" | "mocks";

function Hub({ hub }: { readonly hub: AptitudeHub }) {
  const { signedIn } = useLearnData();
  const online = useOnline();
  const id = useId();
  const [sectionId, setSection] = useState(hub.sections[0]?.id ?? "");
  const [view, setView] = useState<View>("practice");
  const section = hub.sections.find((s) => s.id === sectionId) ?? hub.sections[0]!;
  const inSection = hub.topics.filter((t) => t.section === section.id);
  const topics = view === "cheats" ? inSection.filter((t) => t.cheat) : view === "mocks" ? inSection.filter((t) => t.sets.some((s) => s.kind === "mock")) : inSection;
  const done = inSection.filter((t) => t.done).length;
  return (
    <div className="ln-stack lg-page">
      {online ? null : <Offline />}
      <header className="lg-head">
        <p className="ln-eyebrow">{AT.eyebrow}</p>
        <h1 className="ln-page-h1">{hub.title}</h1>
        {hub.subtitle === "" ? null : <p className="lg-lead">{hub.subtitle}</p>}
      </header>
      {signedIn ? null : <SignedOutLine next="aptitude" text={AT.signedOut} />}
      {hub.sections.length < 2 ? null : <Seg label={AT.sections} value={section.id} onChange={setSection} items={hub.sections.map((s) => ({ id: s.id, label: s.title }))} className="lg-seg" />}
      <section className="ln-card lg-topics" aria-labelledby={`${id}-h`}>
        <div className="lg-topics-h">
          <h2 className="ln-h3" id={`${id}-h`}>
            {section.title}
          </h2>
          <Seg<View> label={AT.views} value={view} onChange={setView} items={[{ id: "cheats", label: AT.cheats }, { id: "practice", label: AT.practice }, { id: "mocks", label: AT.mocks }]} />
          {signedIn ? (
            <span className="lg-progress">
              <Meter label={fill(AT.progressName, { section: section.title })} value={done} max={Math.max(1, inSection.length)} valueText={fill(AT.progressWords, { done, total: inSection.length })} size="thin" tone="tick" />
              <span className="lg-num lg-small" aria-hidden="true">
                {fill(AT.progress, { done, total: inSection.length })}
              </span>
            </span>
          ) : null}
        </div>
        {topics.length === 0 ? (
          <Empty title={view === "cheats" ? AT.noCheats : AT.noMocks} body={AT.noneBody} headingLevel={3} />
        ) : (
          <Topics topics={topics} view={view} />
        )}
      </section>
      <ScreenLink to="aptitude/questions" className="ln-card ln-card-pad lg-more">
        <span className="ln-grow">
          <b>{AT.byQuestion}</b>
          <span className="ln-faint">{AT.byQuestionBody}</span>
        </span>
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </div>
  );
}

function Topics({ topics, view }: { readonly topics: readonly TopicCard[]; readonly view: View }) {
  const cols = view === "cheats" ? [AT.cheat] : view === "mocks" ? [AT.mockTests] : [AT.resources, AT.sets, AT.mockTests];
  return (
    <table className="lg-table">
      <thead>
        <tr>
          <th scope="col">{AT.topic}</th>
          {cols.map((c) => (
            <th scope="col" key={c}>
              {c}
            </th>
          ))}
          <th scope="col">
            <span className="ln-sr">{AT.open}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {topics.map((t) => (
          <tr key={t.slug}>
            <th scope="row" lang={langOf(t.textLanguage)}>
              <span className="lg-topic-name">
                {t.done ? <Tick aria-hidden="true" className="lg-ok" /> : null}
                {t.title}
              </span>
            </th>
            {view === "practice" ? (
              <td data-label={AT.resources}>
                <span className="lg-dots">
                  {t.theory ? <Doc to={`aptitude/${t.slug}`} name={fill(AT.readTheory, { topic: t.title })} icon={<BookOpen aria-hidden="true" />} /> : null}
                  {t.cheat ? <Doc to={`aptitude/${t.slug}/cheat-sheet`} name={fill(AT.readCheat, { topic: t.title })} icon={<SheetIcon aria-hidden="true" />} /> : null}
                  {t.theory || t.cheat ? null : <span className="ln-faint lg-small">{AT.none}</span>}
                </span>
              </td>
            ) : null}
            {view === "cheats" ? (
              <td data-label={AT.cheat}>
                <Doc to={`aptitude/${t.slug}/cheat-sheet`} name={fill(AT.readCheat, { topic: t.title })} icon={<SheetIcon aria-hidden="true" />} />
              </td>
            ) : null}
            {view === "practice" ? <Dots topic={t} kind="set" label={AT.sets} /> : null}
            {view === "cheats" ? null : <Dots topic={t} kind="mock" label={AT.mockTests} />}
            <td className="lg-go">
              <ScreenLink to={`aptitude/${t.slug}`} className="ln-icon-btn" label={fill(AT.openTopic, { topic: t.title })}>
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Doc = ({ to, name, icon }: { readonly to: string; readonly name: string; readonly icon: ReactNode }) => (
  <ScreenLink to={to} className="ln-icon-btn" label={name}>
    {icon}
  </ScreenLink>
);

const partOf = (s: SetCard) => `${s.kind === "mock" ? "mock" : "set"}-${s.number}`;
const stateWord = (s: SetCard) =>
  s.standing === null ? AT.stSignedOut : s.standing.open ? AT.stOpen : s.standing.taken > 0 ? s.standing.best === null ? AT.stTaken : fill(AT.stDone, { best: s.standing.best }) : AT.stNew;
const stateClass = (s: SetCard) => (s.standing?.open === true ? " lg-dot-open" : (s.standing?.taken ?? 0) > 0 ? " lg-dot-done" : "");

function Dots({ topic, kind, label }: { readonly topic: TopicCard; readonly kind: "set" | "mock"; readonly label: string }) {
  const sets = topic.sets.filter((s) => s.kind === kind);
  return (
    <td data-label={label}>
      <span className="lg-dots">
        {sets.length === 0 ? <span className="ln-faint lg-small">{AT.none}</span> : null}
        {sets.map((s) => (
          <ScreenLink key={s.id} to={`aptitude/${topic.slug}/${partOf(s)}`} className={`lg-dot${stateClass(s)}`} label={fill(kind === "set" ? AT.setName : AT.mockName, { topic: topic.title, n: s.number ?? 0, state: stateWord(s) })}>
            {s.number}
          </ScreenLink>
        ))}
      </span>
    </td>
  );
}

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
  const back = (
    <ScreenLink to="aptitude" className="ln-btn ln-btn-sm ln-btn-ghost lg-back">
      <Back aria-hidden="true" />
      {AT.back}
    </ScreenLink>
  );
  const link = (to: string, name: string, here: boolean, after?: ReactNode) => (
    <li>
      <ScreenLink to={to} className="lg-step" current={here}>
        <span className="ln-grow">{name}</span>
        {after}
      </ScreenLink>
    </li>
  );
  const group = (kind: "set" | "mock") =>
    topic.sets
      .filter((s) => s.kind === kind)
      .map((s) => (
        <li key={s.id}>
          <ScreenLink to={`aptitude/${topic.slug}/${partOf(s)}`} className="lg-step" current={partOf(s) === part}>
            <span className="ln-grow">{fill(kind === "set" ? AT.setN : AT.mockN, { n: s.number ?? 0 })}</span>
            {(s.standing?.taken ?? 0) > 0 ? <Tick aria-hidden="true" className="lg-ok" /> : s.standing?.open === true ? <Timer aria-hidden="true" /> : null}
            <span className="ln-sr">{stateWord(s)}</span>
          </ScreenLink>
        </li>
      ));
  return (
    <div className={`lg-topic${paper ? " lg-topic-paper" : ""}`}>
      {paper ? null : (
        <nav className="lg-side" aria-label={AT.menu}>
          {back}
          <p className="lg-side-name">
            <span lang={langOf(topic.textLanguage)}>{topic.title}</span> <span className="ln-badge ln-tone-tick">{AT.free}</span>
          </p>
          <div className="lg-side-in">
            <p className="ln-eyebrow">{AT.resources}</p>
            <ul>
              {link(`aptitude/${topic.slug}`, AT.theory, part === "theory")}
              {topic.cheat ? link(`aptitude/${topic.slug}/cheat-sheet`, AT.cheat, part === "cheat-sheet") : null}
            </ul>
            {topic.sets.some((s) => s.kind === "set") ? (
              <>
                <p className="ln-eyebrow">{AT.practiceSet}</p>
                <ul>{group("set")}</ul>
              </>
            ) : null}
            {topic.sets.some((s) => s.kind === "mock") ? (
              <>
                <p className="ln-eyebrow">{AT.mockTest}</p>
                <ul>{group("mock")}</ul>
              </>
            ) : null}
          </div>
          {signedIn && topic.sets.length > 0 ? <p className="lg-side-foot lg-num ln-faint">{fill(AT.done, { done: handed, total: topic.sets.length })}</p> : null}
        </nav>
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
    <article className="lg-read">
      <header className="lg-read-h">
        <div className="ln-grow">
          <p className="ln-eyebrow">{cheat ? AT.cheat : AT.theory}</p>
          <h1 className="ln-page-h1" lang={lang}>
            {t.title}
          </h1>
          {t.summary === "" ? null : (
            <p className="lg-lead" lang={lang}>
              {t.summary}
            </p>
          )}
        </div>
        <TextLangSwitch languages={t.textLanguages} served={t.textLanguage} />
      </header>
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
      <div className="lg-read-foot">
        {!cheat && t.cheat ? (
          <ScreenLink to={`aptitude/${slug}/cheat-sheet`} className="ln-btn">
            <SheetIcon aria-hidden="true" />
            {AT.cheat}
          </ScreenLink>
        ) : null}
        {next === undefined ? null : (
          <ScreenLink to={`aptitude/${slug}/${partOf(next)}`} className="ln-btn ln-btn-pri">
            {fill(AT.nextStep, { name: fill(next.kind === "mock" ? AT.mockN : AT.setN, { n: next.number ?? 0 }) })}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        )}
      </div>
    </article>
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
