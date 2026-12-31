import { ArrowLeft, ArrowRight, ChevronDown, Download, Table2 } from "lucide-react";
import { useState } from "react";
import type { LabTables } from "@parikshaa/core/browser";
import { LAB_SUBJECTS } from "@parikshaa/core/lab";
import { labPath, LabsApi, labSize, useLabTables } from "../api-labs.ts";
import { ScreenLink } from "../context.tsx";
import { Failed, Loading, Offline, useLearnData, waitingForNetwork } from "../data.tsx";
import { PageHead } from "../page-head.tsx";
import { Finder } from "../page-kit.tsx";
import { langOf } from "../text-lang.ts";

/** Every table of the labs (`labs/tables`): what its columns hold, where it comes from, its file, and the lab on it. */
type Table = LabTables["tables"][number];
const size = (bytes: number): string => (bytes < 1000 ? "1 KB" : bytes < 1_000_000 ? `${Math.round(bytes / 1000)} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`);
const has = (t: Table, words: string): boolean => [t.file, t.title, LAB_SUBJECTS[t.subject], ...t.columns.flatMap((c) => [c.name, c.what])].some((s) => s.toLowerCase().includes(words));

export function Tables() {
  const tables = useLabTables();
  const [find, setFind] = useState("");
  const shown = tables.data?.tables.filter((t) => has(t, find.trim().toLowerCase())) ?? [];
  return (
    <div className="vk-stack">
      <PageHead
        title="Tables"
        sub="The table of every lab: what is in it, and where it comes from."
        eyebrow={
          <ScreenLink to="labs" className="nb-back">
            <ArrowLeft aria-hidden="true" />
            Labs
          </ScreenLink>
        }
      >
        {tables.data === undefined ? null : <Finder label="Find a table" placeholder="Find a table or a column" value={find} onChange={setFind} />}
      </PageHead>
      {tables.data !== undefined ? (
        <>
          <p className="ln-sr" role="status">
            {find.trim() === "" ? "" : `${shown.length} of ${tables.data.tables.length} tables`}
          </p>
          {shown.length === 0 ? (
            <p>{tables.data.tables.length === 0 ? "No lab is here yet." : `No table has “${find.trim()}” in it.`}</p>
          ) : (
            <ul className="vk-box dl-list">
              {shown.map((t) => (
                <One key={`${t.lab} ${t.file}`} table={t} />
              ))}
            </ul>
          )}
        </>
      ) : waitingForNetwork(tables) ? (
        <Offline waiting />
      ) : tables.isError ? (
        <Failed error={tables.error} onRetry={() => void tables.refetch()} retrying={tables.isFetching} />
      ) : (
        <Loading shape="list" />
      )}
    </div>
  );
}

function One({ table: t }: { readonly table: Table }) {
  const { client } = useLearnData();
  const lang = langOf(t.textLanguage);
  return (
    <li>
      <details className="dl-table">
        <summary className="vk-row">
          <Table2 aria-hidden="true" />
          <span className="ln-grow">
            <code>{t.file}</code>{" "}
            <small>
              <span lang={lang} data-content>
                {t.title}
              </span>
              {`. ${labSize(t)}`}
            </small>
          </span>
          <ChevronDown aria-hidden="true" />
        </summary>
        <div className="dl-about">
          <dl>
            {t.columns.map((c) => (
              <div key={c.name}>
                <dt>
                  <code>{c.name}</code>
                </dt>
                <dd lang={lang} data-content>
                  {c.what}
                </dd>
              </div>
            ))}
          </dl>
          <p lang={lang} data-content>
            {t.note}
          </p>
          <div className="dl-row">
            <ScreenLink to={labPath(t.lab)} className="ln-btn">
              Open the lab <span className="ln-sr">{t.title}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
            <a className="ln-btn" href={new LabsApi(client).file(t.lab, t.file, t.version)} download={t.file}>
              <Download aria-hidden="true" />
              Download <span className="ln-sr">{t.file}</span> ({size(t.bytes)})
            </a>
          </div>
        </div>
      </details>
    </li>
  );
}
