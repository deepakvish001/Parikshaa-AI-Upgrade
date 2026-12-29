import { ArrowLeft, ArrowRight, Table2 } from "lucide-react";
import { Tag } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useMe, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { NotebookPage } from "./notebook/NotebookPage.tsx";
import { NOTEBOOKS, notebookById } from "./notebook/notebooks.ts";
import { PageHead } from "./page-head.tsx";

/** Labs (docs/learn/DATA-LABS.md): real tables in a notebook that runs in the browser. `labs/<notebook>` opens one. */
export function Labs({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const me = useMe();
  if (sub === null) return <Home />;
  const notebook = notebookById(sub);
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

function Home() {
  return (
    <div className="vk-stack">
      <PageHead title="Labs" sub="Real tables, in a notebook that runs Python in your browser." />
      <ul className="vk-cards" style={{ "--w": "340px" } as React.CSSProperties}>
        {NOTEBOOKS.map((n) => (
          <li key={n.id} className="vk-tint ln-tone ln-t-green nb-card">
            <p>
              <Tag tone="green">
                <Table2 aria-hidden="true" />
                {n.subject}
              </Tag>
              <Tag tone="green">{n.level}</Tag>
            </p>
            <h2>{n.title}</h2>
            <p>{n.line}</p>
            <ScreenLink to={`labs/${n.id}`} className="ln-btn ln-btn-pri">
              Open{" "}
              <span className="ln-sr">{n.title}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
