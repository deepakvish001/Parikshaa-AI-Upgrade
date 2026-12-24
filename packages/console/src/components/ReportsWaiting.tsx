import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ConsoleClient } from "../api.ts";
import { LearnSocialApi } from "../learn-social-api.ts";
import { ago, Banner } from "./kit.tsx";

/**
 * A moderator's line on Home (TP2-PLAN §12.10): how many reported posts wait and since when, while the discussion is
 * on. Nothing while there are none; and nothing when it cannot be read, since Moderation says why.
 */
export function ReportsWaiting({ client, onOpen }: { readonly client: ConsoleClient; readonly onOpen: () => void }) {
  const api = useMemo(() => new LearnSocialApi(client), [client]);
  const summary = useQuery({ queryKey: ["practice", "social", "summary"], queryFn: () => api.summary(), retry: false });
  const waiting = summary.data;
  if (waiting === undefined || !waiting.on || waiting.open === 0) return null;
  return (
    <Banner
      tone="warning"
      title={waiting.open === 1 ? "1 reported post is waiting" : `${waiting.open} reported posts are waiting`}
      action={
        <button type="button" className="secondary" onClick={onOpen}>
          Open Moderation
        </button>
      }
    >
      {waiting.oldestAt === null ? null : `The oldest was reported ${ago(waiting.oldestAt)}.`}
    </Banner>
  );
}
