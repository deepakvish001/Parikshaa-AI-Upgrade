import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Brain, Check, Database, FileText, Lightbulb, ListChecks, Lock, RotateCcw, Sigma, Table2, Timer, Zap } from "lucide-react";
import type { AptitudeHub, SetCard, TopicCard } from "@parikshaa/core/browser";
import { useAddress } from "./address.ts";
import { useTopic } from "./api-tools.ts";
import { Bar, toneClass } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEVEL_WORD } from "./course-parts.tsx";
import { Failed, Loading, useProblem, waitingForNetwork } from "./data.tsx";
import { FolderPage } from "./folder-page.tsx";
import { useMode } from "./folder-parts.tsx";
import { FR, ReadBox, ReadingSoon, Statement, type FolderCard } from "./folder-read.tsx";
import { folderTone, type FolderRow } from "./folders.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { MathText } from "./maths.tsx";
import { art } from "./page-head.tsx";
import { areaFolders, type Area } from "./question-areas.ts";
import { rightOf, type AptSection } from "./questions.ts";
import { langOf, servedIn, type TextLang } from "./text-lang.ts";
import { fill } from "./text.ts";
import { RichSourcesProvider, RichText, sourcesOf, useNear } from "./visuals.tsx";
import "./question-area.css";

/**
 * Aptitude and core CS as the approved mock has them (docs/learn/mock-v7, `ap-quant`, `cs-dbms`): a card for each section
 * or subject, then the one on show as folders of topics (folder-page.tsx), read (a topic's theory, and its questions with
 * how each is worked out) or practised (every question in a sheet, with what was right and wrong). What staff wrote for a
 * topic (theory, a cheat sheet, timed sets and mocks) is in its folder. An explanation keeps the API's rule: it is here once
 * the learner got the question right, or tried it three times.
 */

export const QA = {
  sections: "Sections",
  subjects: "Subjects",
  right: "{right} of {n} right",
  questions: "{n} questions",
  question: "1 question",
  practise: "Practise {n} questions",
  practiseOne: "Practise 1 question",
  also: "Also:",
  theory: "Theory",
  cheat: "Cheat sheet",
  set: "Set {n}",
  mock: "Mock {n}",
  papers: "More on {topic}",
  worked: "How it is worked out",
  closed: "How it is worked out opens once you get it right, or after three tries.",
  answer: "Answer it",
  none: "No questions here yet.",
  noneYet: "No questions yet",
  quick: "Quick 10",
  timed: "Timed mock, {n} min",
  mistakes: "{n} mistakes",
  mistake: "1 mistake",
} as const;

/** The cards on top: a section each, the one on show marked. */
export function AreaCards({ label, areas, base, current }: { readonly label: string; readonly areas: readonly { readonly area: Area; readonly right: number; readonly of: number }[]; readonly base: string; readonly current: string }) {
  return (
    <nav className="qa-areas" aria-label={label}>
      {areas.map(({ area, right, of }) => (
        <ScreenLink key={area.id} to={`${base}/${area.id}`} className={`vk-tint qa-area ${toneClass(area.tone)}`} current={area.id === current}>
          <img src={art(area.picture)} alt="" width="58" height="58" />
          <span className="ln-grow">
            <b>{area.name}</b> <span className="qa-line">{area.line}</span>
            <Bar done={right} of={of} />{" "}
            <small>{of === 0 ? QA.noneYet : fill(QA.right, { right, n: of })}</small>
          </span>
        </ScreenLink>
      ))}
    </nav>
  );
}

/** What else is here, quietly at the foot of the page: each by its own address. */
export function Besides({ areas, base }: { readonly areas: readonly Area[]; readonly base: string }) {
  if (areas.length === 0) return null;
  return (
    <p className="qa-also">
      {QA.also}{" "}
      {areas.map((a, i) => (
        <span key={a.id}>
          {i === 0 ? "" : ", "}
          <ScreenLink to={`${base}/${a.id}`}>{a.name}</ScreenLink>
        </span>
      ))}
    </p>
  );
}

const partOf = (s: SetCard) => `${s.kind === "mock" ? "mock" : "set"}-${s.number}`;

/** A topic's theory, cheat sheet, sets and mocks, as one line of buttons. */
function Papers({ card }: { readonly card: TopicCard }) {
  const links: readonly (readonly [to: string, name: string, icon: ReactNode, done: boolean])[] = [
    ...(card.theory ? [[`aptitude/${card.slug}`, QA.theory, <FileText key="t" aria-hidden="true" />, false] as const] : []),
    ...(card.cheat ? [[`aptitude/${card.slug}/cheat-sheet`, QA.cheat, <ListChecks key="c" aria-hidden="true" />, false] as const] : []),
    ...card.sets.map((s) => [`aptitude/${card.slug}/${partOf(s)}`, fill(s.kind === "mock" ? QA.mock : QA.set, { n: s.number ?? 0 }), (s.standing?.taken ?? 0) > 0 ? <Check key={s.id} aria-hidden="true" /> : <Timer key={s.id} aria-hidden="true" />, (s.standing?.taken ?? 0) > 0] as const),
  ];
  if (links.length === 0) return null;
  return (
    <nav className="qa-papers" aria-label={fill(QA.papers, { topic: card.title })}>
      {links.map(([to, name, mark, done]) => (
        <ScreenLink key={to} to={to} className={`ln-btn ln-btn-sm${done ? " qa-taken" : ""}`}>
          {mark}
          {name}
          {done ? (
            <>
              {" "}
              <span className="ln-sr">(done)</span>
            </>
          ) : null}
        </ScreenLink>
      ))}
    </nav>
  );
}

/** A topic's icon on its card: by its area. */
function TopicIcon({ area }: { readonly area: Area }) {
  return area.section === "aptitude-quant" ? <Sigma aria-hidden="true" /> : area.section === "aptitude-logical" ? <Brain aria-hidden="true" /> : area.section === "cs-dbms" || area.section === "sql-concept" ? <Database aria-hidden="true" /> : <Lightbulb aria-hidden="true" />;
}

/** One area as folders. `base`: the page it is on ("aptitude", "core-cs"); `here`: its own address. */
export function AreaPage({ area, section, written, listIn, base, here }: { readonly area: Area; readonly section: AptSection | undefined; readonly written: readonly TopicCard[]; readonly listIn: TextLang; readonly base: string; readonly here: string }) {
  const [mode, setMode] = useMode();
  const { groups, papers } = useMemo(
    () =>
      areaFolders(area, section, written, (p, topic): FolderRow => ({
        kind: "question",
        slug: p.slug,
        title: p.title,
        to: `${base}/${topic.slug}?q=${encodeURIComponent(p.slug)}`,
        difficulty: p.difficulty,
        status: p.status === "solved" ? "done" : p.status,
        counts: true,
        lang: langOf(servedIn(listIn, p.textLanguages)),
      })),
    [area, section, written, base, listIn],
  );
  const slugs = useMemo(() => new Map((section?.topics ?? []).map((t) => [t.key, t.slug])), [section]);
  const keyOf = (key: string) => key.replace(/-0$/, "");
  const card = (key: string) => papers.get(keyOf(key));
  if (groups.length === 0) return <p className="vk-box fo-none">{QA.none}</p>;
  return (
    <FolderPage
      name={area.name}
      here={here}
      groups={groups}
      asks
      mode={mode}
      onMode={setMode}
      icon={(_card: FolderCard) => <TopicIcon area={area} />}
      folderTop={(folder) => {
        const of = card(folder.key);
        return of === undefined ? null : (
          <div className="fo-top">
            <Papers card={of} />
          </div>
        );
      }}
      folderTo={(key, name) => {
        const slug = slugs.get(keyOf(key));
        return slug === undefined ? <span /> : (
          <ScreenLink to={`${base}/${slug}`} className="ln-btn ln-btn-sm" label={`Practise ${name}`}>
            Practise
          </ScreenLink>
        );
      }}
      reader={(spot, folder, foot) => {
        const of = card(folder.key);
        const n = folder.rows.length;
        return (
          <ReadBox
            tone={folderTone(spot.groupAt)}
            from={folder.name === null ? area.name : spot.group.name}
            title={folder.name ?? spot.group.name}
            side={n === 0 ? null : <span className="qa-n">{n === 1 ? QA.question : fill(QA.questions, { n })}</span>}
            foot={
              <>
                {foot.next}
                <span className="ln-grow" />
                {n === 0 ? null : (
                  <button type="button" className="ln-btn ln-btn-pri" onClick={foot.practise}>
                    <Table2 aria-hidden="true" />
                    {n === 1 ? QA.practiseOne : fill(QA.practise, { n })}
                  </button>
                )}
              </>
            }
          >
            {of === undefined ? null : <Papers card={of} />}
            {of?.theory === true ? <Theory slug={of.slug} /> : <ReadingSoon text={FR.soonTopic} />}
            {folder.rows.map((row, i) => (
              <Worked key={row.slug} row={row} n={i + 1} />
            ))}
          </ReadBox>
        );
      }}
    />
  );
}

/** What staff wrote on the topic, read before its questions. */
function Theory({ slug }: { readonly slug: string }) {
  const topic = useTopic(slug);
  if (topic.data === undefined) {
    if (waitingForNetwork(topic) || topic.isPending) return <Loading shape="doc" />;
    // Its own page says what went wrong; here the questions go on without it.
    return null;
  }
  return topic.data.text.theory.trim() === "" ? null : (
    <div className="ln-md" data-content lang={langOf(topic.data.textLanguage)}>
      <MathText source={topic.data.text.theory} headingBase={1} />
    </div>
  );
}

/** A question read, not answered: asked for as it comes near the screen, so a long topic is not all fetched at once. */
function Worked({ row, n }: { readonly row: FolderRow; readonly n: number }) {
  const { t } = useLearn();
  const box = useRef<HTMLElement>(null);
  const near = useNear(box, true);
  const noLevel = useDifficultyHidden();
  const [query] = useAddress();
  // Opened from the folders on this question: the browser is taken to it.
  const asked = query.get("read") === row.slug;
  useEffect(() => {
    if (asked) box.current?.scrollIntoView?.({ block: "start" });
  }, [asked]);
  return (
    <section
      className="qa-q"
      ref={box}
      aria-labelledby={`qa-${row.slug}`}
    >
      <h2 id={`qa-${row.slug}`}>
        <span aria-hidden="true">{n}</span>
        <span data-content lang={row.lang}>
          {row.title}
        </span>
      </h2>
      {row.difficulty === null || noLevel ? null : <span className={`pk-lv pk-lv-${row.difficulty}`}>{t(LEVEL_WORD[row.difficulty])}</span>}
      {near ? <WorkedText row={row} /> : <div className="qa-wait" aria-hidden="true" />}
    </section>
  );
}

function WorkedText({ row }: { readonly row: FolderRow }) {
  const problem = useProblem(row.slug);
  const sources = useMemo(() => (problem.data === undefined ? null : sourcesOf({ kind: "problem", slug: row.slug }, problem.data, { refetch: () => void problem.refetch() })), [problem.data, problem.refetch, row.slug]);
  if (problem.data === undefined || sources === null) {
    if (waitingForNetwork(problem) || problem.isPending) return <Loading shape="doc" />;
    return <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} headingLevel={3} />;
  }
  const { data } = problem;
  const lang = langOf(data.textLanguage);
  return (
    <RichSourcesProvider value={sources}>
      <Statement question={data.question} title={data.title} lang={lang} />
      {data.editorial !== null ? (
        <div className="qa-why" data-content lang={lang}>
          <h3 lang="en">{QA.worked}</h3>
          <div className="ln-md">
            <RichText source={data.editorial} copy={{ label: FR.copy, done: FR.copied }} />
          </div>
        </div>
      ) : (
        <p className="qa-shut">
          <Lock aria-hidden="true" />
          <span className="ln-grow">{data.editorialLocked ? QA.closed : ""}</span>
          <ScreenLink to={row.to} className="ln-btn ln-btn-sm" label={`${QA.answer}: ${row.title}`}>
            {QA.answer}
          </ScreenLink>
        </p>
      )}
    </RichSourcesProvider>
  );
}

/** Aptitude's three quick ways in: ten questions now, a timed mock where staff made one, and what was got wrong. */
export function QuickWays({ hub, questions, mistakes }: { readonly hub: AptitudeHub | undefined; readonly questions: number; readonly mistakes: number }) {
  // The first mock not taken yet, else the first: a paper of its own, against the server's clock.
  const mocks = (hub?.topics ?? []).flatMap((topic) => topic.sets.filter((s) => s.kind === "mock" && s.minutes !== null).map((s) => ({ topic, s })));
  const mock = mocks.find(({ s }) => (s.standing?.taken ?? 0) === 0) ?? mocks[0];
  return (
    <>
      {questions === 0 ? null : (
        <ScreenLink to="aptitude/quick" className="ln-btn qa-way">
          <Zap aria-hidden="true" className="qa-gold" />
          {QA.quick}
        </ScreenLink>
      )}
      {mock === undefined ? null : (
        <ScreenLink to={`aptitude/${mock.topic.slug}/${partOf(mock.s)}`} className="ln-btn qa-way">
          <Timer aria-hidden="true" className="qa-pink" />
          {fill(QA.timed, { n: mock.s.minutes! })}
        </ScreenLink>
      )}
      {mistakes === 0 ? null : (
        <ScreenLink to="aptitude/misses" className="ln-btn qa-way">
          <RotateCcw aria-hidden="true" className="qa-red" />
          {mistakes === 1 ? QA.mistake : fill(QA.mistakes, { n: mistakes })}
        </ScreenLink>
      )}
    </>
  );
}

/** How far the learner is in each area. */
export const areaCounts = (areas: readonly Area[], sections: readonly AptSection[]) =>
  areas.map((area) => {
    const all = (sections.find((s) => s.id === area.section)?.topics ?? []).flatMap((x) => x.problems);
    return { area, right: rightOf(all), of: all.length };
  });

