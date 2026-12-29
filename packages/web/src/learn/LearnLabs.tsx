import { ArrowLeft, ArrowRight, Table2 } from "lucide-react";
import type { LabCard, LabLevel, LabSubject } from "@parikshaa/core/browser";
import { Bar, Tag } from "./box.tsx";
import { labPath, useLabs } from "./api-labs.ts";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useMe, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { NotebookPage } from "./notebook/NotebookPage.tsx";
import { NOTEBOOKS, notebookById } from "./notebook/notebooks.ts";
import { PageHead } from "./page-head.tsx";
import { langOf } from "./text-lang.ts";
import "./labs/labs.css";

/**
 * Labs (docs/learn/DATA-LABS.md): real tables in a notebook that runs in the browser. `labs/<lab>` is a lab, with
 * activities (labs/LabWork.tsx, a focus screen); `labs/notebook/<id>` a free notebook, here.
 */
const FREE = "notebook/";
const SUBJECTS: Readonly<Record<LabSubject, string>> = { python: "Python", sql: "SQL", numpy: "NumPy", pandas: "pandas", charts: "Charts", statistics: "Statistics", ml: "Machine learning" };
const LEVELS: Readonly<Record<LabLevel, string>> = { L0: "Start", L1: "Basic", L2: "Medium", L3: "Hard", L4: "Expert" };

export function Labs({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const me = useMe();
  if (sub === null) return <Home />;
  const notebook = sub.startsWith(FREE) ? notebookById(sub.slice(FREE.length)) : undefined;
  if (notebook === undefined)
    return (
      <div className="vk-stack">
        <PageHead
          title="This lab is not here"
          sub="It may have moved."
          eyebrow={
            <ScreenLink to="labs" className="nb-back">
              <ArrowLeft aria-hidden="true" />
              Labs
            </ScreenLink>
          }
        />
      </div>
    );
  // Whose cells these are comes first: the ones on this device may be another learner's.
  if (signedIn && (me.data === undefined || me.data === null))
    return (
      <div className="vk-stack">
        <PageHead title={notebook.title} />
        {waitingForNetwork(me) ? <Offline waiting /> : me.isError ? <Failed error={me.error} onRetry={() => void me.refetch()} retrying={me.isFetching} /> : <Loading shape="doc" />}
      </div>
    );
  const learner = signedIn ? me.data!.id : null;
  return <NotebookPage key={`${notebook.id} ${learner ?? ""}`} notebook={notebook} learner={learner} />;
}

const WIDE = { "--w": "340px" } as React.CSSProperties;

function Home() {
  const labs = useLabs();
  return (
    <div className="vk-stack">
      <PageHead title="Labs" sub="Real tables, one step at a time. You write Python in a notebook that runs in your browser." />
      {labs.data !== undefined ? (
        labs.data.labs.length === 0 ? null : (
          <ul className="vk-cards" style={WIDE}>
            {labs.data.labs.map((l) => (
              <Card key={l.slug} lab={l} />
            ))}
          </ul>
        )
      ) : waitingForNetwork(labs) ? (
        <Offline waiting />
      ) : labs.isError ? (
        <Failed error={labs.error} onRetry={() => void labs.refetch()} retrying={labs.isFetching} />
      ) : (
        <Loading shape="cards" />
      )}
      <h2 className="dl-free">Free notebooks</h2>
      <ul className="vk-cards" style={WIDE}>
        {NOTEBOOKS.map((n) => (
          <li key={n.id} className="vk-tint ln-tone ln-t-green nb-card">
            <h3>{n.title}</h3>
            <p>{n.line}</p>
            <ScreenLink to={`labs/${FREE}${n.id}`} className="ln-btn">
              Open{" "}
              <span className="ln-sr">{`${n.title}, the free notebook`}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ lab: l }: { readonly lab: LabCard }) {
  const lang = langOf(l.textLanguage);
  const finished = l.done === l.activities;
  return (
    <li className="vk-tint ln-tone ln-t-pink nb-card">
      <p>
        <Tag tone="pink">
          <Table2 aria-hidden="true" />
          {SUBJECTS[l.subject]}
        </Tag>
        <Tag tone="pink">{LEVELS[l.level]}</Tag>
      </p>
      <h2 lang={lang} data-content>
        {l.title}
      </h2>
      <p lang={lang} data-content>
        {l.summary}
      </p>
      <div className="dl-count">
        <span>{l.done === null ? `${l.activities} activities, about ${l.minutes} minutes` : `${l.done} of ${l.activities} activities done`}</span>
        {l.done === null ? null : <Bar done={l.done} of={l.activities} />}
      </div>
      <ScreenLink to={labPath(l.slug)} className="ln-btn ln-btn-pri">
        {l.done === null ? "Start" : finished ? "Open" : "Go on"}{" "}
        <span className="ln-sr">{l.title}</span>
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </li>
  );
}
