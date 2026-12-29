import { useQuery } from "@tanstack/react-query";
import type { FriendReport } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/** Messages between friends in Battles that somebody reported (api learn-friends-routes.ts): the staff calls. */
const AT = "/practice-admin/friend-reports";
export const REPORTS_KEY = ["practice", "friend-reports"] as const;

export const useFriendReports = (client: ConsoleClient, open: boolean) =>
  useQuery({ queryKey: [...REPORTS_KEY, open], queryFn: async () => (await client.request<{ reports: readonly FriendReport[] }>(`${AT}?open=${open ? 1 : 0}`)).reports, retry: false });
export const decideReport = (client: ConsoleClient, id: string, decision: "fine" | "stopped"): Promise<void> => client.request(`${AT}/${encodeURIComponent(id)}/decide`, { method: "POST", body: JSON.stringify({ decision }) });
export const allowAgain = (client: ConsoleClient, learner: string): Promise<void> => client.request(`${AT}/allow/${encodeURIComponent(learner)}`, { method: "POST" });
