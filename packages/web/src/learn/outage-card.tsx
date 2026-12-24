import { useEffect } from "react";
import { AccountApi } from "./api-account.ts";
import { Alert, CircleCheck, Dated, Info } from "./account-parts.tsx";
import { useLearnQuery } from "./data.tsx";
import "./learn-help.css";

/**
 * The status notice above every page, while the `outageCard` feature is on (TP5, #67). Lane E's (docs/learn/launch/tp-all/SEAM.md):
 * what is not working now, the worst first, then "Fixed" for an hour. Asked for again each minute while the page is
 * open; a failed ask shows nothing, since the page itself may be fine.
 *
 * `line`: above a problem's panes, where height is short. One line each; what it says more opens under it.
 */
const AGAIN_MS = 60_000;
const LEVEL = { down: "Not working", slow: "Slow just now", notice: "Good to know" } as const;

export function OutageCard({ line = false }: { readonly line?: boolean }) {
  const { data, refetch } = useLearnQuery(["outages"], (c) => new AccountApi(c).outages(), { session: false, staleTime: AGAIN_MS });
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refetch();
    }, AGAIN_MS);
    return () => window.clearInterval(timer);
  }, [refetch]);
  if (data === undefined || data.length === 0) return null;
  return (
    <section className={line ? "le-outages le-outages-line" : "le-outages"} aria-label="Status" role="status">
      {data.map((o) => {
        const fixed = o.fixedAt !== null;
        const Icon = fixed ? CircleCheck : o.level === "notice" ? Info : Alert;
        const head = (
          <>
            <span className="le-tag">{fixed ? "Fixed" : LEVEL[o.level]}</span> <b>{o.title}</b>
          </>
        );
        const when = (
          <p className="ln-faint">
            {fixed ? "Fixed " : "Updated "}
            <Dated at={fixed ? o.fixedAt! : o.updatedAt} time />
          </p>
        );
        return (
          <div key={o.id} className={`le-outage le-o-${fixed ? "fixed" : o.level}`}>
            <Icon aria-hidden="true" />
            {line ? (
              <details className="ln-grow">
                <summary>{head}</summary>
                {o.body === "" ? null : <p>{o.body}</p>}
                {when}
              </details>
            ) : (
              <div className="ln-grow">
                <p>{head}</p>
                {o.body === "" ? null : <p>{o.body}</p>}
                {when}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
