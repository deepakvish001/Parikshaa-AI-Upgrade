import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Seg } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import { Chevron, Dated } from "./account-parts.tsx";
import { AccountApi, useReport, useReports, type Report } from "./api-account.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, learnKey, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { useWhileReading } from "./news.tsx";
import { PageHead } from "./page-head.tsx";
import { Nothing } from "./page-parts.tsx";
import { STATUS, TOPIC } from "./report-words.ts";
import { ReportProblem } from "./report-problem.tsx";
import "./learn-help.css";

/**
 * My reports (TP5, #67): what the learner reported, where each stands and the replies to it (`GET /reports`), and one
 * report's messages at `reports/<id>`. Opening one marks its news as read; writing on a closed one opens it again.
 */
const W = {
  title: "My reports",
  sub: "What you reported, where it stands, and our replies.",
  signIn: "Sign in to see your reports",
  show: "Show",
  all: "All",
  waiting: "Waiting",
  done: "Done",
  none: "Nothing reported yet",
  noneBody: "When something looks wrong on a problem or a lesson, use “Report a problem” at its foot. Our reply comes here.",
  noneHere: "None of your reports are here.",
  news: "New reply",
  general: "Something else",
  you: "You",
  team: "Our team",
  open: "Open the page",
  reply: "Write back",
  replyHint: "Add what may help us, or say if it is still wrong.",
  reopen: "Writing back opens this report again.",
  send: "Send",
  missing: "There is no such report",
  missingBody: "It may belong to another account.",
  failed: "That did not go through. What you wrote is still here; try again.",
  many: "That is a lot at once. Try again in a few minutes.",
} as const;

const tone = (r: Report) => (r.status === "fixed" ? " le-tag-ok" : r.status === "in_progress" ? " le-tag-pen" : "");
const waits = (r: Report) => r.status === "open" || r.status === "in_progress";
const nameOf = (r: Report) => r.ref?.title ?? W.general;

export function Reports({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const config = useSettings();
  if (!signedIn) {
    return (
      <div className="pp-page">
        <PageHead title={W.title} sub={W.sub} tone="red" picture="chat" />
        <SignedOut title={W.signIn} />
      </div>
    );
  }
  if (sub !== null) return <Thread key={sub} id={sub} />;
  return (
    <div className="pp-page">
      <PageHead title={W.title} sub={W.sub} tone="red" picture="chat">
        {config.features.reportProblem ? <ReportProblem kind="other" className="ln-btn ln-btn-pri" /> : null}
      </PageHead>
      <List />
    </div>
  );
}

function List() {
  const reports = useReports();
  const online = useOnline();
  const [show, setShow] = useState<"all" | "waiting" | "done">("all");
  if (reports.data === undefined) {
    if (waitingForNetwork(reports)) return <Offline waiting />;
    if (reports.isPending) return <Loading />;
    return <Failed error={reports.error} onRetry={() => void reports.refetch()} retrying={reports.isFetching} />;
  }
  if (reports.data.length === 0) return <Nothing picture="judge" title={W.none} body={W.noneBody} />;
  const rows = reports.data.filter((r) => show === "all" || waits(r) === (show === "waiting"));
  return (
    <>
      {online ? null : <Offline />}
      <Seg
        className="pp-seg le-start"
        label={W.show}
        items={[
          { id: "all", label: W.all },
          { id: "waiting", label: W.waiting },
          { id: "done", label: W.done },
        ]}
        value={show}
        onChange={setShow}
      />
      {rows.length === 0 ? (
        <p className="pp-card">{W.noneHere}</p>
      ) : (
        <ul className="hc-reports">
          {rows.map((r) => (
            <li key={r.id}>
              <ScreenLink to={`reports/${r.id}`} className="pp-card le-row le-row-a">
                <span className="ln-grow le-clip">
                  <b>{nameOf(r)}</b>
                  <span className="ln-faint le-one">{r.body}</span>
                  <span className="ln-faint">
                    {TOPIC[r.topic]} · <Dated at={r.createdAt} />
                  </span>
                </span>
                <span className="le-tags">
                  {r.unread ? <span className="le-tag le-tag-red">{W.news}</span> : null}
                  <span className={`le-tag${tone(r)}`}>{STATUS[r.status]}</span>
                </span>
                <Chevron className="le-row-ic" aria-hidden="true" />
              </ScreenLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Thread({ id }: { readonly id: string }) {
  const { site, setTitle } = useLearn();
  const { client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const thread = useReport(id);
  const [text, setText] = useState("");
  /** The news on the page is as of then; null, nothing new. */
  const upTo = thread.data?.report.unread === true ? thread.data.report.updatedAt : null;
  useWhileReading(thread.data !== undefined, () => thread.refetch());
  // Once shown, it is read: the list says so from then on.
  useEffect(() => {
    if (upTo === null) return;
    void new AccountApi(client)
      .seen(id, upTo)
      .then(() => Promise.all([queryClient.invalidateQueries({ queryKey: learnKey(site, "reports") }), queryClient.invalidateQueries({ queryKey: learnKey(site, "me") })]))
      .catch(() => undefined);
  }, [upTo, client, id, queryClient, site]);
  const name = thread.data === undefined ? null : nameOf(thread.data.report);
  useEffect(() => {
    setTitle?.(name);
    return () => setTitle?.(null);
  }, [name, setTitle]);
  const reply = useMutation({
    mutationFn: () => new AccountApi(client).reply(id, text.trim()),
    onSuccess: () => {
      setText("");
      return queryClient.invalidateQueries({ queryKey: learnKey(site, "reports") });
    },
  });
  if (thread.data === undefined) {
    return (
      <div className="pp-page">
        <PageHead title={W.title} tone="red" picture="chat" />
        {waitingForNetwork(thread) ? <Offline waiting /> : thread.isPending ? <Loading shape="doc" /> : isNotFound(thread.error) ? <Nothing picture="search" title={W.missing} body={W.missingBody} /> : <Failed error={thread.error} onRetry={() => void thread.refetch()} retrying={thread.isFetching} />}
      </div>
    );
  }
  const { report, messages } = thread.data;
  return (
    <div className="pp-page">
      <PageHead title={nameOf(report)} content={report.ref !== null} tone="red" picture="chat">
        <span className={`le-tag${tone(report)}`}>{STATUS[report.status]}</span>
        <span>{TOPIC[report.topic]}</span>
        {report.ref === null || report.kind === "other" ? null : <ScreenLink to={`${report.kind === "problem" ? "problems" : "lessons"}/${encodeURIComponent(report.ref.slug)}`}>{W.open}</ScreenLink>}
      </PageHead>
      {online ? null : <Offline />}
      <ol className="hc-thread">
        {[{ id: "first", author: "learner" as const, body: report.body, at: report.createdAt }, ...messages].map((m) => (
          <li key={m.id} className={`hc-msg hc-msg-${m.author}`}>
            <p className="hc-msg-h">
              <b>{m.author === "learner" ? W.you : W.team}</b> <Dated at={m.at} time />
            </p>
            <p className="le-text">{m.body}</p>
          </li>
        ))}
      </ol>
      <form
        className="pp-card le-form hc-reply"
        onSubmit={(event) => {
          event.preventDefault();
          if (text.trim() !== "" && !reply.isPending) reply.mutate();
        }}
      >
        <label className="ln-field">
          <span>{W.reply}</span>
          <textarea className="ln-input" rows={3} maxLength={4000} value={text} onChange={(event) => setText(event.target.value)} aria-describedby="le-reply-hint" />
        </label>
        <p className="ln-faint le-note" id="le-reply-hint">
          {waits(report) ? W.replyHint : W.reopen}
        </p>
        {reply.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {reply.error instanceof ApiError && reply.error.status === 429 ? W.many : W.failed}
          </p>
        ) : null}
        <button type="submit" className="ln-btn ln-btn-pri le-start" disabled={!online || text.trim() === "" || reply.isPending}>
          {W.send}
        </button>
      </form>
    </div>
  );
}
