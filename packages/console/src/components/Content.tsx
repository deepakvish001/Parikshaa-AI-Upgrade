import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { FilePlus2, Files, SearchX } from "lucide-react";
import { PHONE_QUERY, useMedia } from "@parikshaa/brand/kit";
import type { ConsoleClient } from "../api.ts";
import type { ContentItemFilter, ContentItemRow, ContentItemState } from "../learn-admin-api.ts";
import { Gate, NEEDS, type ContentCan } from "./content-kit.tsx";
import { failure, LangPills, OfflineNote, Pager, STATE_TONE, STATE_WORDS, Toolbar, TYPE_WORDS, useLearnAdmin, useOnline, when } from "./content-shared.tsx";
import { Banner, EmptyState, FigureStrip, SkeletonRows } from "./kit.tsx";

/** A content item's address in the content manager: its namespace (`problem`: DSA, SQL, MCQ and the rest; `lesson`) and slug. */
export interface ContentRef {
  readonly ns: string;
  readonly slug: string;
}

/** A ContentRef's namespace as the API takes it. */
export const namespaceOf = (item: ContentRef): "problem" | "lesson" => (item.ns === "lesson" ? "lesson" : "problem");

type TypeFilter = NonNullable<ContentItemFilter["type"]>;
const TYPES: readonly (readonly [TypeFilter, string])[] = [
  ["dsa", "DSA problems"],
  ["sql", "SQL problems"],
  ["web", "Web problems"],
  ["mcq", "MCQs"],
  ["lesson", "Lessons"],
];
const STATES: readonly (readonly [ContentItemState, string])[] = [
  ["draft", "Draft (never published)"],
  ["published", "Live"],
  ["changed", "Live, with a newer draft"],
];
const PAGE = 50;

/** The search box's words, once they have stopped changing for a moment. */
function useSettled(value: string, ms = 300): string {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setSettled(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return settled;
}

/**
 * The content manager (P17, P26): every lesson, problem and question the uploads and the editor keep, newest change
 * first, with its languages (a missing Hinglish said in words), its state and what learners see. Counts at the top
 * (each one a filter), then search, type, state and "Missing Hinglish"; a page at a time. On a phone each row is a
 * labelled card. Reading needs `content:read`; a new item `content:edit`.
 */
export function Content({
  client,
  can,
  onOpen,
  onNew,
}: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  /** Open an item's page. */
  readonly onOpen: (item: ContentRef) => void;
  /** Start a new item: its editor with nothing in it. */
  readonly onNew: () => void;
}) {
  const api = useLearnAdmin(client);
  const online = useOnline();
  const phone = useMedia(PHONE_QUERY);
  const [q, setQ] = useState("");
  const [type, setType] = useState<TypeFilter | "">("");
  const [state, setState] = useState<ContentItemState | "">("");
  const [missing, setMissing] = useState(false);
  // The cursors of the pages up to this one (a keyset: no page numbers to jump to).
  const [cursors, setCursors] = useState<readonly (string | null)[]>([null]);
  const search = useSettled(q.trim());
  const filter: ContentItemFilter = {
    ...(type === "" ? {} : { type }),
    ...(state === "" ? {} : { state }),
    ...(missing ? { lang: "missing-hi-Latn" as const } : {}),
    ...(search === "" ? {} : { q: search.slice(0, 80) }),
    limit: PAGE,
  };
  const filterKey = JSON.stringify(filter);
  // A new filter starts again at the first page.
  useEffect(() => setCursors([null]), [filterKey]);
  const after = cursors[cursors.length - 1] ?? null;
  const summary = useQuery({ queryKey: ["content", "items", "summary"], queryFn: () => api.contentItemSummary() });
  const list = useQuery({
    queryKey: ["content", "items", filterKey, after],
    queryFn: () => api.contentItems(after === null ? filter : { ...filter, after }),
    placeholderData: keepPreviousData,
  });
  const filtered = type !== "" || state !== "" || missing || search !== "";
  const clear = () => {
    setQ("");
    setType("");
    setState("");
    setMissing(false);
  };
  /** A figure's filter, alone. */
  const only = (set: () => void) => () => {
    clear();
    set();
  };

  const counts = summary.data?.counts ?? [];
  const count = (pick: (state: ContentItemState) => boolean) => counts.filter((c) => pick(c.state)).reduce((n, c) => n + c.n, 0);
  const rows = list.data?.items ?? [];
  const open = (r: ContentItemRow) => onOpen({ ns: r.namespace, slug: r.slug });
  const name = (r: ContentItemRow) => (r.title === "" ? r.slug : r.title);
  const next = list.data?.next ?? null;

  return (
    <section className="card prep-card content-list" aria-label="Content">
      <div className="bar">
        <strong>Content</strong>
        <span className="grow" />
        <Gate allowed={can.edit} needs={NEEDS.edit} onClick={onNew}>
          <FilePlus2 aria-hidden="true" className="inline-icon" /> New item
        </Gate>
      </div>
      <p className="notice">
        Every lesson, problem and question that uploads and the editor keep: its languages, its state and what learners see. Open one to read it, edit it in English or Hinglish, and
        publish it.
      </p>
      {summary.data === undefined ? null : (
        <FigureStrip
          label="Content at a glance"
          line={[{ label: "Items", value: count(() => true) }]}
          figures={[
            // Each figure counts exactly what its filter lists, and opens that filter alone (the others are cleared).
            { label: "Live", value: count((s) => s === "published"), onOpen: only(() => setState("published")) },
            { label: "Live, newer draft", value: count((s) => s === "changed"), onOpen: only(() => setState("changed")) },
            { label: "Drafts", value: count((s) => s === "draft"), onOpen: only(() => setState("draft")) },
            {
              label: "Hinglish missing",
              value: summary.data.missingHinglish,
              ...(summary.data.missingHinglish > 0 ? { tone: "attention" as const } : {}),
              onOpen: only(() => setMissing(true)),
            },
          ]}
        />
      )}

      <Toolbar label="Find content" search={{ label: "Search by title or address", placeholder: "Title or address", value: q, onChange: setQ }}>
        <label className="select">
          Type
          <select value={type} onChange={(e) => setType(e.target.value as TypeFilter | "")}>
            <option value="">All</option>
            {TYPES.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="select">
          State
          <select value={state} onChange={(e) => setState(e.target.value as ContentItemState | "")}>
            <option value="">All</option>
            {STATES.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="chip" aria-pressed={missing} onClick={() => setMissing((m) => !m)}>
          Missing Hinglish
        </button>
      </Toolbar>

      {list.data === undefined && !online ? (
        <OfflineNote />
      ) : list.data === undefined && list.isError ? (
        <Banner tone="danger" title="The list could not be loaded">
          <p>{failure(list.error, "The server did not answer.")} Nothing is lost.</p>
          <button type="button" onClick={() => void list.refetch()}>
            Try again
          </button>
        </Banner>
      ) : list.data === undefined ? (
        <SkeletonRows rows={6} columns={5} label="Loading the content…" />
      ) : rows.length === 0 && cursors.length === 1 ? (
        filtered ? (
          <EmptyState icon={SearchX} action={{ label: "Clear the filters", onClick: clear }}>
            No item matches these filters.
          </EmptyState>
        ) : (
          <EmptyState icon={Files} action={can.edit === "yes" ? { label: "New item", onClick: onNew, icon: FilePlus2 } : undefined}>
            No content yet. Upload a bundle in Bulk upload, or write a new item here: each one shows here with its languages and state.
          </EmptyState>
        )
      ) : (
        <>
          {phone ? (
            <ul className="content-cards" aria-label="Content items">
              {rows.map((r) => (
                <li key={`${r.namespace}:${r.slug}`}>
                  <button type="button" className="link" onClick={() => open(r)}>
                    {name(r)}
                  </button>
                  <dl>
                    <dt>Type</dt>
                    <dd>{TYPE_WORDS[r.type] ?? r.type}</dd>
                    <dt>Address</dt>
                    <dd className="mono">{r.slug}</dd>
                    <dt>Languages</dt>
                    <dd>
                      <LangPills languages={r.languages} />
                    </dd>
                    <dt>State</dt>
                    <dd>
                      <span className={STATE_TONE[r.state]}>{STATE_WORDS[r.state]}</span> version {r.version}
                    </dd>
                    <dt>Changed</dt>
                    <dd>{when(r.updatedAt)}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          ) : (
            <div className="scroll">
              <table className="content-table">
                <caption className="visually-hidden">Content items, newest change first</caption>
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Type</th>
                    <th scope="col">Languages</th>
                    <th scope="col">State</th>
                    <th scope="col">Changed</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={`${r.namespace}:${r.slug}`}>
                      <td>
                        <button type="button" className="link" onClick={() => open(r)}>
                          {name(r)}
                        </button>
                        <div className="notice mono">{r.slug}</div>
                      </td>
                      <td>{TYPE_WORDS[r.type] ?? r.type}</td>
                      <td>
                        <LangPills languages={r.languages} />
                      </td>
                      <td>
                        <span className={STATE_TONE[r.state]}>{STATE_WORDS[r.state]}</span>
                        <div className="notice">
                          version {r.version}
                          {r.state === "changed" && r.publishedVersion !== null ? `, ${r.publishedVersion} live` : ""}
                        </div>
                      </td>
                      <td>{when(r.updatedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Pager
            label="Pages of content"
            page={cursors.length}
            shown={rows.length}
            onPrevious={cursors.length > 1 ? () => setCursors((c) => c.slice(0, -1)) : null}
            onNext={next === null ? null : () => setCursors((c) => [...c, next])}
          />
        </>
      )}
    </section>
  );
}
