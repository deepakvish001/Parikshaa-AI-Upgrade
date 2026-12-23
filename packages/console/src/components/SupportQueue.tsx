import { useId, useState, type FormEvent } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Inbox } from "lucide-react";
import type { ReportKind, ReportStatus, ReportTopic } from "@parikshaa/core/browser";
import { LearnSupportApi, type DeskReport, type DeskThread, type QueueFilter } from "../learn-support-api.ts";
import { EmptyState, SkeletonRows, ago } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { OutageAdmin } from "./OutageAdmin.tsx";
import { DeskOnly, failure, isStale, when } from "./support-kit.tsx";
import "./learn-support.css";

/**
 * The "Reports" page (lane E, TUF-PARITY-PLAN #62; docs/learn/launch/tp-all/SEAM.md): what learners report, oldest waiting first, with a
 * reply that reaches the learner under My reports, a note only the desk sees, who has taken it and where it stands.
 * Above it, the status notice every learner sees while something is down. The desk's (`support:manage`).
 */
const KEY = ["practice", "learn-reports"];
export const STATUS_WORDS: Readonly<Record<ReportStatus, string>> = { open: "New", in_progress: "Being looked at", fixed: "Fixed", closed: "Closed" };
const STATUS_TONE: Readonly<Record<ReportStatus, string>> = { open: "pill tone-warn", in_progress: "pill", fixed: "pill tone-ok", closed: "pill" };
const TOPIC_WORDS: Readonly<Record<ReportTopic, string>> = { content: "Text or example", tests: "Test case", code: "Running code", display: "How it looks", account: "Account or progress", other: "Something else" };
const KIND_WORDS: Readonly<Record<ReportKind, string>> = { problem: "Problem", lesson: "Lesson", other: "General" };
const ALL: QueueFilter = { status: "waiting", kind: "", mine: false, ref: "", q: "" };

export function SupportQueue({ client, can }: LaneTabProps) {
  const support = can.desk?.support ?? "no";
  return (
    <DeskOnly allowed={support}>
      <div className="le-admin">
        <OutageAdmin client={client} />
        <Queue client={client} />
      </div>
    </DeskOnly>
  );
}

function Queue({ client }: Pick<LaneTabProps, "client">) {
  const api = new LearnSupportApi(client);
  const id = useId();
  const [filter, setFilter] = useState<QueueFilter>(ALL);
  const [typed, setTyped] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const queue = useInfiniteQuery({ queryKey: [...KEY, "queue", filter], queryFn: ({ pageParam }) => api.queue(filter, pageParam), initialPageParam: null as string | null, getNextPageParam: (last) => last.next });
  const counts = queue.data?.pages[0]?.counts;
  const rows = queue.data?.pages.flatMap((p) => p.reports) ?? [];
  const narrow = (part: Partial<QueueFilter>) => {
    setFilter({ ...filter, ...part });
    setOpen(null);
  };
  const plain = filter.kind === "" && !filter.mine && filter.ref === "" && filter.q === "";
  return (
    <>
      <section className="card" aria-labelledby={id}>
        <div className="bar">
          <h2 id={id}>Reports from learners</h2>
          {counts === undefined ? null : <span className="pill">{counts.open + counts.in_progress} waiting</span>}
        </div>
        <form
          className="row le-filters"
          role="search"
          aria-label="Reports"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            narrow({ q: typed });
          }}
        >
          <label>
            Standing
            <select value={filter.status} onChange={(event) => narrow({ status: event.target.value as QueueFilter["status"] })}>
              <option value="waiting">Waiting</option>
              {(Object.keys(STATUS_WORDS) as ReportStatus[]).map((s) => (
                <option key={s} value={s}>
                  {STATUS_WORDS[s]}
                  {counts === undefined ? "" : ` (${counts[s]})`}
                </option>
              ))}
              <option value="done">Fixed or closed</option>
            </select>
          </label>
          <label>
            About
            <select value={filter.kind} onChange={(event) => narrow({ kind: event.target.value as QueueFilter["kind"] })}>
              <option value="">Anything</option>
              {(Object.keys(KIND_WORDS) as ReportKind[]).map((k) => (
                <option key={k} value={k}>
                  {KIND_WORDS[k]}
                </option>
              ))}
            </select>
          </label>
          <label className="le-grow">
            Search
            <input type="search" value={typed} maxLength={100} placeholder="Words, a title, a name or an email" onChange={(event) => setTyped(event.target.value)} />
          </label>
          <button type="submit" className="secondary">
            Search
          </button>
          <label className="check">
            <input type="checkbox" checked={filter.mine} onChange={(event) => narrow({ mine: event.target.checked })} /> Taken by me
          </label>
        </form>
        {filter.ref === "" ? null : (
          <p className="notice">
            Only reports on one {filter.kind === "lesson" ? "lesson" : "problem"}.{" "}
            <button type="button" className="quiet" onClick={() => narrow({ ref: "", kind: "" })}>
              Show all
            </button>
          </p>
        )}
        {queue.isError ? (
          <>
            <p className="error" role="alert">
              {failure(queue.error, "The reports could not be read.")}
            </p>
            <button type="button" onClick={() => void queue.refetch()}>
              Try again
            </button>
          </>
        ) : queue.data === undefined ? (
          <SkeletonRows rows={4} columns={5} label="Loading reports…" />
        ) : rows.length === 0 ? (
          <EmptyState icon={Inbox} compact>
            {plain ? (filter.status === "waiting" ? "Nothing waits. New reports show here, the oldest first." : "No reports stand here.") : "No report matches."}
          </EmptyState>
        ) : (
          <>
            <Rows rows={rows} open={open} onOpen={setOpen} />
            {queue.hasNextPage ? (
              <button type="button" className="secondary" disabled={queue.isFetchingNextPage} onClick={() => void queue.fetchNextPage()}>
                {queue.isFetchingNextPage ? "Loading…" : "Show more"}
              </button>
            ) : null}
          </>
        )}
      </section>
      {open === null ? null : <Thread key={open} client={client} id={open} onClose={() => setOpen(null)} onSame={(r) => narrow({ status: "waiting", kind: r.kind, ref: r.ref?.id ?? "", mine: false, q: "" })} />}
    </>
  );
}

function Rows({ rows, open, onOpen }: { readonly rows: readonly DeskReport[]; readonly open: string | null; readonly onOpen: (id: string) => void }) {
  return (
    <div className="le-scroll" tabIndex={0} role="region" aria-label="Reports">
      <table>
        <thead>
          <tr>
            <th scope="col">Report</th>
            <th scope="col">What</th>
            <th scope="col">Learner</th>
            <th scope="col">Standing</th>
            <th scope="col">Sent</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={r.id === open ? "le-on" : undefined}>
              <th scope="row">
                <button type="button" className="quiet le-open" aria-expanded={r.id === open} onClick={() => onOpen(r.id)}>
                  {r.ref?.title ?? "General"}
                </button>
                <span className="le-line">{r.body}</span>
              </th>
              <td>
                {KIND_WORDS[r.kind]} · {TOPIC_WORDS[r.topic]}
                {r.same === 0 ? null : <span className="pill tone-warn">{r.same + 1} on this</span>}
              </td>
              <td>{r.learner.name}</td>
              <td>
                <span className={STATUS_TONE[r.status]}>{STATUS_WORDS[r.status]}</span> {r.waiting && r.status === "in_progress" ? <span className="pill tone-warn">They wrote back</span> : null}
                {r.assigned === null ? null : <small>{r.assigned.name}</small>}
              </td>
              <td title={when(r.createdAt)}>{ago(r.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Thread({ client, id, onClose, onSame }: { readonly client: LaneTabProps["client"]; readonly id: string; readonly onClose: () => void; readonly onSame: (r: DeskReport) => void }) {
  const api = new LearnSupportApi(client);
  const queryClient = useQueryClient();
  const heading = useId();
  const key = [...KEY, "one", id];
  const thread = useQuery({ queryKey: key, queryFn: () => api.report(id) });
  const [text, setText] = useState("");
  const [internal, setInternal] = useState(false);
  const kept = (next: DeskThread) => {
    queryClient.setQueryData(key, next);
    return queryClient.invalidateQueries({ queryKey: [...KEY, "queue"] });
  };
  const update = useMutation({
    mutationFn: (change: { readonly status?: ReportStatus; readonly assigned?: "me" | null }) => api.update(id, { ...change, version: thread.data!.report.version }),
    onSuccess: kept,
    onError: (error) => (isStale(error) ? queryClient.invalidateQueries({ queryKey: KEY }) : undefined),
  });
  const reply = useMutation({
    mutationFn: () => api.reply(id, text.trim(), internal),
    onSuccess: (next) => {
      setText("");
      return kept(next);
    },
  });
  if (thread.data === undefined) {
    return (
      <section className="card" aria-label="Report">
        {thread.isError ? (
          <>
            <p className="error" role="alert">
              {failure(thread.error, "This report could not be read.")}
            </p>
            <button type="button" onClick={() => void thread.refetch()}>
              Try again
            </button>
          </>
        ) : (
          <SkeletonRows rows={3} columns={1} label="Loading the report…" />
        )}
      </section>
    );
  }
  const { report: r, messages } = thread.data;
  const busy = update.isPending || reply.isPending;
  return (
    <section className="card" aria-labelledby={heading}>
      <div className="bar">
        <h2 id={heading}>{r.ref?.title ?? "General report"}</h2>
        <span className={STATUS_TONE[r.status]}>{STATUS_WORDS[r.status]}</span>
        <span className="grow" />
        <button type="button" className="secondary" onClick={onClose}>
          Close
        </button>
      </div>
      <dl className="le-facts">
        <div>
          <dt>From</dt>
          <dd>
            {r.learner.name} ({r.learner.email})
          </dd>
        </div>
        <div>
          <dt>About</dt>
          <dd>
            {KIND_WORDS[r.kind]} · {TOPIC_WORDS[r.topic]}
            {r.ref === null ? "" : ` · ${r.ref.slug}`}
          </dd>
        </div>
        <div>
          <dt>Browser</dt>
          <dd>{r.device ?? "Not sent"}</dd>
        </div>
        <div>
          <dt>Taken by</dt>
          <dd>{r.assigned?.name ?? "No one yet"}</dd>
        </div>
      </dl>
      {r.same === 0 ? null : (
        <p className="notice">
          {r.same === 1 ? "One more report is" : `${r.same} more reports are`} open on this {r.kind}.{" "}
          <button type="button" className="quiet" onClick={() => onSame(r)}>
            Show them
          </button>
        </p>
      )}
      <ol className="le-thread">
        {[{ id: "first", author: "learner" as const, body: r.body, at: r.createdAt, internal: false, staffName: null }, ...messages].map((m) => (
          <li key={m.id} className={m.internal ? "le-note" : m.author === "staff" ? "le-ours" : undefined}>
            <p>
              <b>{m.author === "learner" ? r.learner.name : (m.staffName ?? "Staff")}</b> <small>{when(m.at)}</small> {m.internal ? <span className="pill">Only the desk sees this</span> : null}
            </p>
            <p className="le-text">{m.body}</p>
          </li>
        ))}
      </ol>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (text.trim() !== "") reply.mutate();
        }}
      >
        <fieldset disabled={busy}>
          <label>
            {internal ? "Note for the desk" : "Reply to the learner"}
            <textarea rows={4} maxLength={4000} value={text} onChange={(event) => setText(event.target.value)} />
          </label>
          <label className="check">
            <input type="checkbox" checked={internal} onChange={(event) => setInternal(event.target.checked)} /> Only for the desk (the learner never sees it)
          </label>
          {reply.isError ? (
            <p className="error" role="alert">
              {failure(reply.error, "That was not sent. It is still in the box.")}
            </p>
          ) : null}
          <div className="row">
            <button type="submit" disabled={text.trim() === ""}>
              {internal ? "Save note" : "Send reply"}
            </button>
            <label className="le-inline">
              Standing
              <select value={r.status} onChange={(event) => update.mutate({ status: event.target.value as ReportStatus })}>
                {(Object.keys(STATUS_WORDS) as ReportStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {STATUS_WORDS[s]}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className="secondary" onClick={() => update.mutate({ assigned: r.assigned === null ? "me" : null })}>
              {r.assigned === null ? "Take it" : "Let it go"}
            </button>
          </div>
          {update.isError ? (
            <p className="error" role="alert">
              {failure(update.error, "The report was not changed.")}
            </p>
          ) : null}
        </fieldset>
      </form>
    </section>
  );
}
