import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { ConsoleError, type ConsoleClient, type ContentKey, type ContentProblem, type ContentUpload, type ContentUploadItem } from "../api.ts";
import { LearnAdminApi, type ContentDraftSaved, type ContentGateProblem, type ContentItemDetail } from "../learn-admin-api.ts";
import { Banner, SkeletonRows, StatBar } from "./kit.tsx";
import { Gate, NEEDS, type ContentCan } from "./content-kit.tsx";
import "./content-shared.css";

/**
 * What the bulk upload and the content manager (TP1 L6: P17, P26, P29a-lite) say alike: each gate's and type's name,
 * where an item stands, its languages (English and Hinglish; a missing Hinglish said, never only shown), an upload's
 * report with Publish, and the content manager's calls. A chunk of its own: only their lazy pages load it.
 */

export const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.detail ?? (error.problems[0]?.message ?? fallback)) : fallback;

/** The content manager's calls (learn-admin-api.ts), one client per console client. */
export function useLearnAdmin(client: ConsoleClient): LearnAdminApi {
  return useMemo(() => new LearnAdminApi(client), [client]);
}

/** An item's page as the API gives it (content-manager-routes.ts adds these to the seam's shape). */
export interface ItemPage extends ContentItemDetail {
  readonly problems: readonly ContentGateProblem[];
  /** The upload its latest version came from: Publish names it. */
  readonly uploadId: string;
  readonly publishedHash: string | null;
  readonly publishedAt: string | null;
  readonly publishedBy: string | null;
  /** The slug's last report: a later save that failed, or still waits, shows here. */
  readonly report: { readonly uploadId: string; readonly version: number; readonly hash: string; readonly status: string } | null;
  readonly places: readonly { readonly track: string; readonly module: string; readonly position: number | null }[];
  /** Why the JSON editor cannot save it as it is kept (a picture named by a file, hands-on tests in storage); null: it can. */
  readonly notEditable?: string | null;
}

/** An editor's save as the API answers it: its one-item upload, and that item's report so far. */
export interface SavedDraft extends ContentDraftSaved {
  readonly uploadId: string;
  readonly status: "pending" | "checking" | "passed" | "failed" | "skipped" | "unchanged";
  readonly problems: readonly ContentGateProblem[];
  readonly warnings: readonly string[];
}

export const itemPage = (api: LearnAdminApi, namespace: "problem" | "lesson", slug: string) => api.contentItem(namespace, slug) as Promise<ItemPage>;

/** Whether this browser is online now: a page that cannot load says so ("nothing is lost") in place of an error. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(() => typeof navigator === "undefined" || navigator.onLine !== false);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

/** Said in place of a page that could not load while offline. */
export function OfflineNote() {
  return (
    <Banner tone="warning" title="You are offline">
      <p>Nothing is lost. This page loads again when you are back online.</p>
    </Banner>
  );
}

/** Where an item stands, in a word: never published, live, or live with a newer draft. */
export const STATE_WORDS: Readonly<Record<string, string>> = { draft: "Draft", published: "Live", changed: "Live, newer draft" };
export const STATE_TONE: Readonly<Record<string, string>> = { draft: "pill info", published: "pill ok", changed: "pill warn" };

/** The content's two languages (owner, 16 Dec 2026): English and Hinglish, by their tags. */
export const HINGLISH = "hi-Latn";
export const LANGUAGE_NAMES: Readonly<Record<string, string>> = { en: "English", [HINGLISH]: "Hinglish" };
const SHORT: Readonly<Record<string, string>> = { en: "EN", [HINGLISH]: "HG" };

/** An item's languages as pills (EN, HG), its own first, and a dashed "Hinglish missing" when it has none (P26). */
export function LangPills({ languages }: { readonly languages: readonly string[] }) {
  return (
    <span className="lang-pills">
      {languages.map((l, i) => (
        <span key={l} className="pill lang-pill" title={`${LANGUAGE_NAMES[l] ?? l}${i === 0 ? ", its own language" : ""}`}>
          <span aria-hidden="true">{SHORT[l] ?? l}</span>
          <span className="visually-hidden">{LANGUAGE_NAMES[l] ?? l}</span>
        </span>
      ))}
      {languages.length > 0 && !languages.includes(HINGLISH) ? <span className="pill lang-pill missing">Hinglish missing</span> : null}
    </span>
  );
}

/** What each gate checks, in a reviewer's words: the report names the gate before what it found. */
export const GATE_WORDS: Record<string, string> = {
  file: "The file",
  manifest: "The manifest",
  schema: "Format",
  rules: "Rules",
  duplicate: "Duplicate",
  version: "Version",
  generator: "Test generator",
  constraints: "Constraints",
  reference: "Reference solution",
  wrong: "Wrong solution",
  starter: "Starter code",
  solver: "Answer solver",
  code: "Code example",
  "hands-on": "Hands-on task",
  // Gates the launch plan adds (docs/learn/launch/PLAN.md D16): the language rules L1–L15, the dry-run visual
  // (gate 12), pictures (gate 13, at intake), the time-limit rule and the mutation gate (gate 10).
  language: "Language",
  visual: "Dry-run visual",
  media: "Pictures",
  "time-limit": "Time limit",
  mutation: "Mutation test",
  runner: "Code runner",
  store: "Saving",
  internal: "The check itself",
};

export const TYPE_WORDS: Record<string, string> = {
  // The content manager's list says a problem's type short (dsa, sql).
  dsa: "DSA problem",
  sql: "SQL problem",
  "dsa-problem": "DSA problem",
  "sql-problem": "SQL problem",
  "web-problem": "Web problem",
  mcq: "MCQ",
  lesson: "Lesson",
  project: "Project",
  "system-design": "System design",
};

/** Kinds Learn has no page for yet: they pass and stay drafts (handoff §5, Kadam 3/4). */
export const NOT_ON_LEARN: Record<string, string> = {
  project: "Stays a draft: Learn has no page for projects yet.",
  "system-design": "Stays a draft: Learn has no page for system design cases yet.",
};

type Show = "all" | "failed" | "passed" | "language";

/** Where an item stands now: what its badge says, and whether it may be published from this upload. */
export type Standing = { readonly badge: string; readonly tone: "ok" | "bad" | "info" | "brand" | "live" | "plain"; readonly note: string | null; readonly publishable: boolean };

export function standingOf(item: ContentUploadItem, uploadId: string): Standing {
  const c = item.current;
  if (c !== null && c.publishedVersion === item.version && c.publishedHash === item.hash) {
    return { badge: "Published", tone: "ok", note: "Live on Learn.", publishable: false };
  }
  switch (item.status) {
    case "pending":
      return { badge: "Waiting", tone: "brand", note: null, publishable: false };
    case "checking":
      return { badge: "Checking", tone: "live", note: "On the code runner now.", publishable: false };
    case "failed":
      return { badge: "Failed", tone: "bad", note: "Not kept. Fix what is listed and upload it again.", publishable: false };
    case "skipped":
      return { badge: "Skipped", tone: "plain", note: "This version, with the same content, was uploaded before; nothing changed.", publishable: false };
    case "passed": {
      if (c === null || c.version !== item.version || c.hash !== item.hash || c.uploadId !== uploadId) {
        return { badge: "Replaced", tone: "plain", note: "A later upload changed this item; publish it from that upload.", publishable: false };
      }
      const later = NOT_ON_LEARN[item.type];
      if (later !== undefined) return { badge: "Draft", tone: "info", note: later, publishable: false };
      return {
        badge: "Draft",
        tone: "info",
        note: c.publishedVersion === null ? "Passed every check. Learn shows it once it is published." : `Passed every check. Version ${c.publishedVersion} stays live until this one is published.`,
        publishable: true,
      };
    }
  }
}

export const keyOf = (item: ContentKey) => `${item.namespace}:${item.slug}`;
export const when = (iso: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
export const megabytes = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(bytes < 1024 * 1024 ? 2 : 1)} MB`;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;


export function Problems({ problems, label }: { problems: readonly ContentProblem[]; label: string }) {
  return (
    <ul className="problems" aria-label={label}>
      {problems.map((p, i) => (
        <li key={i}>
          <strong>{GATE_WORDS[p.gate] ?? p.gate}:</strong> {p.message}
        </li>
      ))}
    </ul>
  );
}

export function UploadReport({ client, id, publish: may, pollMs }: { client: ConsoleClient; id: string; publish: ContentCan["publish"]; pollMs: number }) {
  const queryClient = useQueryClient();
  const [show, setShow] = useState<Show>("all");
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const report = useQuery({
    queryKey: ["content", "upload", id],
    queryFn: () => client.contentUpload(id),
    // Still on the runner: look again every few seconds.
    refetchInterval: (query) => (query.state.data?.state === "checking" ? pollMs : false),
  });
  const publish = useMutation({
    mutationFn: (items: readonly ContentKey[]) => client.publishContent(id, items),
    onSuccess: () => {
      setPicked(new Set());
      void queryClient.invalidateQueries({ queryKey: ["content"] });
      void queryClient.invalidateQueries({ queryKey: ["practice", "problems"] });
      void queryClient.invalidateQueries({ queryKey: ["prep"] });
    },
  });

  if (report.isPending) return <SkeletonRows rows={4} columns={3} label="Loading the report…" />;
  if (report.isError) {
    return (
      <p className="error" role="alert">
        {failure(report.error, "The report could not be loaded.")}
      </p>
    );
  }
  const u: ContentUpload = report.data;
  const standing = new Map(u.items.map((i) => [i.position, standingOf(i, u.id)]));
  const publishable = u.items.filter((i) => standing.get(i.position)?.publishable === true);
  const chosen = publishable.filter((i) => picked.has(keyOf(i)));
  // P26: an item read with no Hinglish (one that could not be read names no language, so it is not counted).
  const lacking = (i: ContentUploadItem) => (i.languages ?? []).length > 0 && !(i.languages ?? []).includes(HINGLISH);
  const counts: Record<Show, number> = { all: u.items.length, failed: u.counts.failed, passed: u.counts.passed, language: u.items.filter(lacking).length };
  const shown = u.items.filter((i) => show === "all" || (show === "language" ? lacking(i) : i.status === show));
  const done = u.counts.total - u.counts.pending - u.counts.checking;
  const toggle = (item: ContentUploadItem) =>
    setPicked((now) => {
      const next = new Set(now);
      if (next.has(keyOf(item))) next.delete(keyOf(item));
      else next.add(keyOf(item));
      return next;
    });

  return (
    <section className="card prep-card content-report" aria-label={`Report: ${u.title}`}>
      <div className="bar">
        <strong>{u.title}</strong>
        <span className="notice">
          {u.fileName}, {megabytes(u.bytes)}, uploaded {when(u.createdAt)} by {u.createdBy.name}
        </span>
      </div>
      {u.state === "checking" ? (
        <>
          <div className="progress" role="progressbar" aria-label="Checked on the code runner" aria-valuemin={0} aria-valuemax={u.counts.total} aria-valuenow={done}>
            <span style={{ width: `${u.counts.total === 0 ? 0 : (done / u.counts.total) * 100}%` }} />
          </div>
          <p className="notice">
            Checking on the code runner: {done} of {plural(u.counts.total, "item")} done. This report updates by itself; you can leave and come back.
          </p>
        </>
      ) : (
        <p className="notice">
          Checked: {u.counts.passed} passed, {u.counts.failed} failed{u.counts.skipped > 0 ? `, ${u.counts.skipped} skipped` : ""}.
          {u.published > 0 ? ` ${u.published} live on Learn.` : ""}
        </p>
      )}
      <StatBar
        label="Items"
        segments={[
          { id: "passed", label: "Passed", value: u.counts.passed },
          { id: "failed", label: "Failed", value: u.counts.failed },
          { id: "skipped", label: "Skipped", value: u.counts.skipped },
          { id: "waiting", label: "Waiting", value: u.counts.pending + u.counts.checking },
        ]}
      />
      {u.problems.length > 0 ? (
        <Banner tone="danger" title="The bundle itself has problems">
          <Problems problems={u.problems} label="Problems with the bundle" />
        </Banner>
      ) : null}

      <div className="chips" role="group" aria-label="Show">
        {(
          [
            ["all", "All"],
            ["failed", "Failed"],
            ["passed", "Passed"],
            ["language", "Missing a language"],
          ] as const
        ).map(([name, label]) => (
          <button key={name} type="button" className="chip" aria-pressed={show === name} onClick={() => setShow(name)}>
            {label} <span className="chip-count">{counts[name]}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="notice">{show === "language" ? "Every item has English and Hinglish." : show === "failed" ? "No item failed." : show === "passed" ? (u.state === "checking" ? "None has passed yet." : "No item passed.") : "This bundle has no items."}</p>
      ) : (
        <ul className="content-items" aria-label="Items">
          {shown.map((item) => {
            const s = standing.get(item.position)!;
            const name = item.title === "" ? item.slug : item.title;
            return (
              <li key={item.position} className="content-item">
                <div className="content-item-head">
                  {may === "yes" && s.publishable ? (
                    <label className="content-item-name">
                      <input type="checkbox" checked={picked.has(keyOf(item))} onChange={() => toggle(item)} />
                      <strong>{name}</strong>
                    </label>
                  ) : (
                    <strong className="content-item-name">{name}</strong>
                  )}
                  <span className="content-item-tags">
                    {item.languages === undefined ? null : <LangPills languages={item.languages} />}
                    <span className={s.tone === "plain" ? "pill content-state" : `pill content-state ${s.tone}`}>{s.badge}</span>
                  </span>
                </div>
                <p className="notice content-item-meta">
                  {TYPE_WORDS[item.type] ?? item.type}, <span className="mono">{item.slug}</span>, version {item.version}
                  {s.note === null ? "" : `. ${s.note}`}
                </p>
                {item.problems.length > 0 ? <Problems problems={item.problems} label={`What failed in ${name}`} /> : null}
                {item.warnings.length > 0 ? (
                  <details>
                    <summary>{plural(item.warnings.length, "note")} for the reviewer</summary>
                    <ul>
                      {item.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      {publishable.length > 0 ? (
        <div className="row content-publish">
          {may === "yes" ? (
            <button type="button" disabled={chosen.length === 0 || publish.isPending} onClick={() => publish.mutate(chosen.map((i) => ({ namespace: i.namespace, slug: i.slug })))}>
              Publish selected ({chosen.length})
            </button>
          ) : null}
          {/* Who may publish, and the second factor it needs, stay in sight on the one button that would (P06). */}
          <Gate
            allowed={may}
            needs={NEEDS.publish}
            className="quiet"
            disabled={publish.isPending}
            onClick={() => publish.mutate(publishable.map((i) => ({ namespace: i.namespace, slug: i.slug })))}
          >
            Publish all passed ({publishable.length})
          </Gate>
        </div>
      ) : null}
      {publish.isPending ? <p className="notice">Publishing…</p> : null}
      {publish.isSuccess ? (
        <Banner tone={publish.data.refused.length > 0 ? "warning" : "success"} title={`Published ${plural(publish.data.published.length, "item")}.`}>
          {publish.data.published.length > 0 ? <p>Learners see them now, in their tracks.</p> : null}
          {publish.data.refused.length > 0 ? (
            <ul aria-label="Not published">
              {publish.data.refused.map((r) => (
                <li key={keyOf(r)}>
                  <span className="mono">{r.slug}</span>: {r.message}
                </li>
              ))}
            </ul>
          ) : null}
          {(publish.data.stageTests?.retired ?? []).length > 0 ? <p>Stage tests closed, as this upload names them no more: {publish.data.stageTests!.retired!.join(", ")}.</p> : null}
          {(publish.data.stageTests?.warnings ?? []).length > 0 ? (
            <ul aria-label="Stage tests left out">
              {publish.data.stageTests!.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          ) : null}
        </Banner>
      ) : null}
      {publish.isError ? (
        <p className="error" role="alert">
          {failure(publish.error, "Those items could not be published. Try again.")}
        </p>
      ) : null}
    </section>
  );
}

/**
 * A list's search and filters in one row (mock akit `Toolbar`), here and not in content-kit.tsx so the practice chunk does not grow: a labelled search box, then the list's own labelled
 * selects and filter buttons. Wraps on a narrow screen. Not ContestKit's (contest files stay as they are).
 */
export function Toolbar({
  label,
  search,
  children,
}: {
  readonly label: string;
  readonly search: { readonly label: string; readonly value: string; readonly placeholder?: string; readonly onChange: (value: string) => void };
  readonly children?: ReactNode;
}) {
  return (
    <div className="filter-toolbar" role="search" aria-label={label}>
      <label className="search">
        <span className="visually-hidden">{search.label}</span>
        <Search aria-hidden="true" className="inline-icon" />
        <input type="search" value={search.value} placeholder={search.placeholder} onChange={(e) => search.onChange(e.target.value)} />
      </label>
      {children}
    </div>
  );
}

/**
 * Pages of a list read a page at a time (a keyset: no total, no jumping): which page this is, how many it shows, and
 * the previous and next pages. Each button says where it goes; one with nowhere to go is switched off.
 */
export function Pager({
  label,
  page,
  shown,
  onPrevious,
  onNext,
}: {
  readonly label: string;
  readonly page: number;
  readonly shown: number;
  readonly onPrevious: (() => void) | null;
  readonly onNext: (() => void) | null;
}) {
  return (
    <nav className="pager" aria-label={label}>
      <span className="notice">
        Page {page}, {shown} shown
      </span>
      <span className="grow" />
      <button type="button" className="quiet" disabled={onPrevious === null} onClick={() => onPrevious?.()}>
        <ChevronLeft aria-hidden="true" className="inline-icon" /> Previous
      </button>
      <button type="button" className="quiet" disabled={onNext === null} onClick={() => onNext?.()}>
        Next <ChevronRight aria-hidden="true" className="inline-icon" />
      </button>
    </nav>
  );
}
