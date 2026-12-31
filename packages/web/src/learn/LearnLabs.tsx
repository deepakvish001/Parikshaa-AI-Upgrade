import { ArrowLeft, ArrowRight, Table2 } from "lucide-react";
import { useLabs } from "./api-labs.ts";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useMe, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Catalogue } from "./labs/Catalogue.tsx";
import { Tables } from "./labs/Tables.tsx";
import { NotebookPage } from "./notebook/NotebookPage.tsx";
import { NOTEBOOKS, notebookById } from "./notebook/notebooks.ts";
import { PageHead } from "./page-head.tsx";
import "./labs/labs.css";

/**
 * Labs (docs/learn/DATA-LABS.md): real tables in a notebook that runs in the browser. `labs/<lab>` is a lab, with
 * activities (labs/LabWork.tsx, a focus screen). Here: the catalogue of them, their tables (`labs/tables`), and the free
 * notebooks, `labs/notebook/<id>`.
 */
const FREE = "notebook/";

export function Labs({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const me = useMe();
  if (sub === null) return <Home />;
  if (sub === "tables") return <Tables />;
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
      <PageHead title="Labs" sub="Real tables, one step at a time. You write Python in a notebook that runs in your browser.">
        <ScreenLink to="labs/tables" className="ln-btn">
          <Table2 aria-hidden="true" />
          All the tables
        </ScreenLink>
      </PageHead>
      {labs.data !== undefined ? (
        <Catalogue labs={labs.data.labs} />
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
