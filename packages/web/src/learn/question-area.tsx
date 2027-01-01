import { useMemo, type ReactNode } from "react";
import { Brain, Check, Database, FileText, Lightbulb, ListChecks, RotateCcw, Sigma, Table2, Timer, Zap } from "lucide-react";
import type { AptitudeHub, SetCard, TopicCard } from "@parikshaa/core/browser";
import { useTopic } from "./api-tools.ts";
import { Bar, toneClass } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { Loading, waitingForNetwork } from "./data.tsx";
import { FolderPage } from "./folder-page.tsx";
import { useMode } from "./folder-parts.tsx";
import { FR, ReadBox, ReadingSoon, type FolderCard } from "./folder-read.tsx";
import { folderTone, type FolderRow } from "./folders.ts";
import { MathText } from "./maths.tsx";
import { art } from "./page-head.tsx";
import { areaFolders, type Area } from "./question-areas.ts";
import { rightOf, type AptSection } from "./questions.ts";
import { langOf, servedIn, type TextLang } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./question-area.css";

/**
 * Aptitude and core CS as the approved mock has them (docs/learn/mock-v7, `ap-quant`, `cs-dbms`): a card for each section
 * or subject, then the one on show as folders of topics (folder-page.tsx), read (a topic's theory, no question) or practised (every question in a sheet, with what was right and wrong). What staff wrote for a
 * topic (theory, a cheat sheet, timed sets and mocks) is in its folder.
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
  theories: "Theory of {n} topics",
  cheat: "Cheat sheet",
  set: "Set {n}",
  mock: "Mock {n}",
  papers: "More on {topic}",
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
/** `reading`: what is read alone, the cheat sheet, where the theory is on the page itself. */
function Papers({ card, reading = false }: { readonly card: TopicCard; readonly reading?: boolean }) {
  const links: readonly (readonly [to: string, name: string, icon: ReactNode, done: boolean])[] = [
    ...(card.theory && !reading ? [[`aptitude/${card.slug}`, QA.theory, <FileText key="t" aria-hidden="true" />, false] as const] : []),
    ...(card.cheat ? [[`aptitude/${card.slug}/cheat-sheet`, QA.cheat, <ListChecks key="c" aria-hidden="true" />, false] as const] : []),
    ...(reading ? [] : card.sets).map((s) => [`aptitude/${card.slug}/${partOf(s)}`, fill(s.kind === "mock" ? QA.mock : QA.set, { n: s.number ?? 0 }), (s.standing?.taken ?? 0) > 0 ? <Check key={s.id} aria-hidden="true" /> : <Timer key={s.id} aria-hidden="true" />, (s.standing?.taken ?? 0) > 0] as const),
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
      words={(folders) => {
        const theory = folders.filter((f) => card(f.key)?.theory === true).length;
        return theory === 0 ? FR.soon : folders.length === 1 ? QA.theory : fill(QA.theories, { n: theory });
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
            {of === undefined ? null : <Papers card={of} reading />}
            {of?.theory === true ? <Theory slug={of.slug} /> : <ReadingSoon text={n === 0 ? FR.soonAlone : fill(FR.soonTopic, { n: n === 1 ? QA.question : fill(QA.questions, { n }) })} />}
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

