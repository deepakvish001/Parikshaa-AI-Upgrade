import { useId, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare } from "lucide-react";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { FriendReport, FriendReportReason } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { allowAgain, decideReport, REPORTS_KEY, useFriendReports } from "../friend-reports.ts";
import { ago, EmptyState, SkeletonRows } from "./kit.tsx";
import { failed, LoadFailed, when } from "./social-kit.tsx";

/**
 * Messages between friends in Battles that one of them reported. The moderator reads that message alone, as plain text,
 * and says it is fine or stops its writer from writing to anyone; each step is in the audit log.
 */
const REASON: Readonly<Record<FriendReportReason, string>> = { personal_details: "Personal details", rude: "Rude or hurtful", spam: "Spam or a trick", other: "Something else" };

export function FriendReports({ client }: { readonly client: ConsoleClient }) {
  const id = useId();
  const [view, setView] = useState<"open" | "decided">("open");
  return (
    <div className="lb-part">
      <p className="notice">Only the message somebody reported comes here, never the rest of what the two wrote. The one who wrote it is not told who reported it.</p>
      <Tabs label="Reported messages" idBase={id} items={[{ id: "open", label: "Waiting" }, { id: "decided", label: "Decided" }]} value={view} onChange={setView} />
      {(["open", "decided"] as const).map((v) => (
        <TabPanel key={v} idBase={id} id={v} value={view}>
          {v === view ? <List client={client} open={v === "open"} /> : null}
        </TabPanel>
      ))}
    </div>
  );
}

function List({ client, open }: { readonly client: ConsoleClient; readonly open: boolean }) {
  const { data, error, refetch } = useFriendReports(client, open);
  if (data === undefined) return error === null ? <SkeletonRows rows={3} columns={3} label="Loading…" /> : <LoadFailed error={error} what="The reports" onRetry={() => void refetch()} />;
  if (data.length === 0) return <EmptyState icon={MessageSquare}>{open ? "Nothing waits. A message a learner reports comes here." : "Nothing decided yet. What you decide is kept here for 180 days."}</EmptyState>;
  return (
    <ul className="lb-posts">
      {data.map((report) => (
        <Row key={report.id} client={client} report={report} />
      ))}
    </ul>
  );
}

function Row({ client, report }: { readonly client: ConsoleClient; readonly report: FriendReport }) {
  const queryClient = useQueryClient();
  const again = () => void queryClient.invalidateQueries({ queryKey: REPORTS_KEY });
  const decide = useMutation({ mutationFn: (decision: "fine" | "stopped") => decideReport(client, report.id, decision), onSettled: again });
  const allow = useMutation({ mutationFn: () => allowAgain(client, report.against!.id), onSettled: again });
  const { against } = report;
  const error = decide.error ?? allow.error;
  return (
    <li>
      <article className="lb-post" aria-label={`Message by ${against?.name ?? "a deleted account"}`}>
        <p className="lb-post-head">
          <strong>{against?.name ?? "A deleted account"}</strong>
          {against?.stopped === true ? <span className="pill warn">Stopped</span> : null}
          <span className="notice">
            wrote this{" "}
            <time dateTime={report.sentAt} title={when(report.sentAt)}>
              {ago(report.sentAt)}
            </time>
          </span>
        </p>
        <p className="lb-body">{report.text}</p>
        <p className="notice">
          <strong>{REASON[report.reason]}</strong>, reported by {report.reporter?.name ?? "a deleted account"} {ago(report.reportedAt)}
        </p>
        {error === null ? null : (
          <p className="error" role="alert">
            {failed(error, "That could not be saved. Try again.")}
          </p>
        )}
        <div className="row lb-steps">
          {report.decision === null ? (
            <>
              <button type="button" className="secondary" disabled={decide.isPending} onClick={() => decide.mutate("fine")}>
                It is fine
              </button>
              {against === null ? null : (
                <button type="button" className="danger" disabled={decide.isPending} onClick={() => decide.mutate("stopped")}>
                  Stop {against.name} from writing
                </button>
              )}
            </>
          ) : (
            <>
              <span className="notice">
                {report.decision === "fine" ? "Found fine" : "Its writer was stopped"} by {report.decidedBy}
              </span>
              {against?.stopped === true ? (
                <button type="button" className="secondary" disabled={allow.isPending} onClick={() => allow.mutate()}>
                  Let {against.name} write again
                </button>
              ) : null}
            </>
          )}
        </div>
      </article>
    </li>
  );
}
