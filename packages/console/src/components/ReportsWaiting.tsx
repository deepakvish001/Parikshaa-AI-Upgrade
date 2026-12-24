import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ConsoleClient } from "../api.ts";
import { LearnSocialApi } from "../learn-social-api.ts";
import { ago, Banner } from "./kit.tsx";

/**
 * A moderator's line on Home (TP2-PLAN §12.10): how many reported posts (while the discussion is on), reported write-ups
 * and unread stories wait, all on the Moderation page, and since when. Nothing while there are none; and nothing when it
 * cannot be read, since Moderation says why.
 */
export function ReportsWaiting({ client, onOpen }: { readonly client: ConsoleClient; readonly onOpen: () => void }) {
  const api = useMemo(() => new LearnSocialApi(client), [client]);
  const summary = useQuery({ queryKey: ["practice", "social", "summary"], queryFn: () => api.summary(), retry: false });
  const s = summary.data;
  if (s === undefined) return null;
  // During a deploy an older server says nothing of the last two.
  const kinds = ([[s.on ? s : undefined, "reported post", "reported posts"], [s.writeUps, "reported write-up", "reported write-ups"], [s.stories, "new story", "new stories"]] as const).flatMap(([w, one, many]) =>
    w === undefined || w.open === 0 ? [] : [{ ...w, words: `${w.open} ${w.open === 1 ? one : many}` }],
  );
  if (kinds.length === 0) return null;
  const oldest = kinds.flatMap((k) => (k.oldestAt === null ? [] : [k.oldestAt])).sort((a, b) => Date.parse(a) - Date.parse(b))[0];
  return (
    <Banner
      tone="warning"
      title={`${new Intl.ListFormat("en-GB").format(kinds.map((k) => k.words))} ${kinds.length === 1 && kinds[0]!.open === 1 ? "is" : "are"} waiting`}
      action={
        <button type="button" className="secondary" onClick={onOpen}>
          Open Moderation
        </button>
      }
    >
      {oldest === undefined ? null : `The oldest came ${ago(oldest)}.`}
    </Banner>
  );
}
