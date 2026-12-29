import { useEffect, useRef, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import type { FriendsBell } from "@parikshaa/core/browser";
import { learnKey, useLearnData, useMe } from "./data.tsx";

/**
 * What is new for the learner (migration 0112), beside the entries it is under: reports the desk answered, and discussions
 * others replied in. The numbers come with who is signed in (`GET /me`), which the side bar reads anyway.
 */
export function useNews(): (screen: string) => number {
  const news = useMe().data?.news ?? null;
  const bell = useBell();
  return (screen) => (screen === "battles" ? (bell === null ? 0 : bell.asks + bell.unread + (bell.invite === null ? 0 : 1)) : news === null ? 0 : screen === "reports" ? news.reports : screen === "posts" ? news.posts : 0);
}

/** What friends in Battles want of the learner, as battles/Bell.tsx last heard it: this reads nothing itself. */
export const bellKey = (site: string, token: string | null) => learnKey(site, "battles", "bell", token);
export function useBell(): FriendsBell | null {
  const { site, token } = useLearnData();
  return useQuery<FriendsBell>({ queryKey: bellKey(site, token), queryFn: () => Promise.reject(new Error("Asked by battles/Bell.tsx")), enabled: false }).data ?? null;
}

/** A count beside an entry, or (`corner`) small, on the corner of an icon; said to a screen reader as "3 new". Nothing for none. */
export function NewCount({ n, corner = false }: { readonly n: number; readonly corner?: boolean }): ReactNode {
  if (n === 0) return null;
  return (
    <>
      {" "}
      <span className={corner ? "ln-new ln-new-corner" : "ln-new"} aria-hidden="true">
        {n > 99 ? "99+" : n}
      </span>
      <span className="ln-sr">{n} new</span>
    </>
  );
}

const AGAIN_MS = 60_000;
const IDLE_MS = 2 * AGAIN_MS;

/**
 * Reads a conversation again each minute while somebody is at it (a key, a tap or a scroll in the last two), so an answer
 * that comes meanwhile is on the page, and read, before a message about it would go. A page left open reads nothing.
 */
export function useWhileReading(on: boolean, readAgain: () => unknown): void {
  const again = useRef(readAgain);
  useEffect(() => {
    again.current = readAgain;
  });
  useEffect(() => {
    if (!on) return;
    let last = Date.now();
    const here = () => {
      last = Date.now();
    };
    const signs = ["pointerdown", "keydown", "scroll", "pointermove"] as const;
    for (const sign of signs) document.addEventListener(sign, here, { passive: true, capture: true });
    const timer = setInterval(() => {
      if (document.visibilityState === "visible" && Date.now() - last < IDLE_MS) again.current();
    }, AGAIN_MS);
    return () => {
      clearInterval(timer);
      for (const sign of signs) document.removeEventListener(sign, here, { capture: true });
    };
  }, [on]);
}
