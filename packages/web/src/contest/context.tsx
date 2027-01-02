import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { leaveDevice } from "../learn/ide-desk.ts";
import { cameFromGoogle, loadToken, PracticeClient, saveToken, watchSession, type Learner } from "../practice/client.ts";
import { ContestClient } from "./client.ts";
import { useLook } from "../look.ts";
import { contestHref, takeHandOff } from "./routes.ts";

/**
 * What every contest page shares (docs/learn/CONTEST.md §3.1): the site, the learner's session (kept where the
 * practice site keeps it, so signing in here signs in to Learn too, and back), the contest client, the page's own
 * address and a way to move between pages without a reload, and the theme (dark unless the learner chose paper, as
 * Learn: DESIGN-SYSTEM §3).
 */

export interface ContestScope {
  readonly site: string;
  readonly baseUrl: string;
  /** The learner's session (`pl_…`); null signed out. */
  readonly token: string | null;
  readonly signedIn: boolean;
  /** The contest's routes, as this learner. */
  readonly client: ContestClient;
  /** The practice site's own: signing in and up, who is signed in. */
  readonly practice: PracticeClient;
  signIn(token: string): void;
  signOut(): void;
  /** The address now. */
  readonly pathname: string;
  readonly search: string;
  /** Go to a page of the site: `contest/<slug>`. */
  navigate(path: string, options?: { readonly replace?: boolean }): void;
  href(path: string): string;
  /** For a link: a plain click moves without a reload; a new tab still works. */
  follow(path: string): (event: ReactMouseEvent<HTMLAnchorElement>) => void;
  readonly theme: "dark" | "light";
  setTheme(theme: "dark" | "light"): void;
  /** Drawn inside Learn's shell: no frame of its own (parts.tsx Frame). */
  readonly embedded: boolean;
}

const Scope = createContext<ContestScope | null>(null);

export function useContest(): ContestScope {
  const scope = useContext(Scope);
  if (scope === null) throw new Error("useContest outside ContestProvider");
  return scope;
}

/** Learn's key, so the theme chosen in Learn is the contest's too. */
const THEME_KEY = "parikshaa.learn.theme";

function storedTheme(): "dark" | "light" {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function useAddress(): { readonly pathname: string; readonly search: string } {
  const read = () => ({ pathname: window.location.pathname, search: window.location.search });
  const [address, setAddress] = useState(read);
  useEffect(() => {
    const onPop = () => setAddress(read());
    window.addEventListener("popstate", onPop);
    window.addEventListener("parikshaa:contest-navigate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("parikshaa:contest-navigate", onPop);
    };
  }, []);
  return address;
}

export function ContestProvider({ site, baseUrl = "/api", embedded = false, onGo, children }: { readonly site: string; readonly baseUrl?: string; readonly embedded?: boolean; /** Inside Learn's shell: go to one of the pages the shell draws; false for any other, which a load opens. */ readonly onGo?: (path: string, replace: boolean) => boolean; readonly children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => {
    // Google's sign-in, come back to the site's root for us (routes.ts): keep it as the practice site does.
    const back = embedded ? null : takeHandOff(site);
    // Only one this browser set out for: a link may carry somebody else's.
    if (back?.session != null && cameFromGoogle(site)) saveToken(site, back.session);
    return loadToken(site);
  });
  const [theme, setThemeState] = useState(storedTheme);
  const { pathname, search } = useAddress();
  useLook();

  useLayoutEffect(() => {
    if (embedded) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    return () => root.removeAttribute("data-theme");
  }, [theme, embedded]);

  const setTheme = useCallback((next: "dark" | "light") => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // This page only.
    }
  }, []);

  const signIn = useCallback(
    (next: string) => {
      saveToken(site, next);
      // Learn's shell read its session when it opened: a load gives it this one.
      if (embedded) return window.location.reload();
      setToken(next);
      void queryClient.invalidateQueries({ queryKey: ["contest", site] });
    },
    [queryClient, site, embedded],
  );
  const signOut = useCallback(() => {
    void new PracticeClient(site, token, baseUrl).signOut().catch(() => undefined);
    saveToken(site, null);
    forgetAttempts();
    leaveDevice(site, queryClient.getQueryData<Learner | null>(contestKey(site, "me", token))?.id ?? null);
    setToken(null);
    queryClient.removeQueries({ queryKey: ["contest", site] });
  }, [queryClient, site, token, baseUrl]);

  // Not from under a contest being written: that tab has the attempt's own key, and goes on with it.
  const writing = embedded || pathname.endsWith("/live");
  useEffect(() => (writing ? undefined : watchSession(site, token)), [writing, site, token]);

  const navigate = useCallback(
    (path: string, options: { readonly replace?: boolean } = {}) => {
      const to = contestHref(site, path);
      // Inside Learn's shell (the list, §8.4 #1) the contest app is not mounted: PracticeRoot chose Learn at load, and
      // only a load of the contest's address brings the contest app.
      if (embedded) {
        if (onGo?.(path, options.replace === true) === true) return;
        if (options.replace === true) window.location.replace(to);
        else window.location.assign(to);
        return;
      }
      if (options.replace === true) window.history.replaceState(null, "", to);
      else window.history.pushState(null, "", to);
      window.dispatchEvent(new Event("parikshaa:contest-navigate"));
      window.scrollTo?.(0, 0);
    },
    [site, embedded, onGo],
  );

  const value = useMemo<ContestScope>(() => {
    const client = new ContestClient(site, { learner: () => token }, baseUrl);
    const practice = new PracticeClient(site, token, baseUrl);
    return {
      site,
      baseUrl,
      token,
      signedIn: token !== null,
      client,
      practice,
      signIn,
      signOut,
      pathname,
      search,
      navigate,
      href: (path) => contestHref(site, path),
      follow: (path) => (event) => {
        // Embedded, the link's own load opens the contest app (navigate above), but for a page the shell draws.
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (embedded) {
          if (onGo?.(path, false) === true) event.preventDefault();
          return;
        }
        event.preventDefault();
        navigate(path);
      },
      theme,
      setTheme,
      embedded,
    };
  }, [site, baseUrl, token, signIn, signOut, pathname, search, navigate, theme, setTheme, embedded, onGo]);
  return <Scope.Provider value={value}>{children}</Scope.Provider>;
}

/** Where a tab keeps the attempt it entered (ContestLive.tsx): this tab's, and only for the learner who entered. */
export const attemptSessionKey = (slug: string) => `parikshaa.contest.${slug}.attempt`;

/** Signing out: no attempt this tab entered outlives the session, so whoever signs in next cannot go on with it. */
export function forgetAttempts(): void {
  try {
    const keys = Array.from({ length: sessionStorage.length }, (_, i) => sessionStorage.key(i)).filter((k): k is string => k !== null && k.startsWith("parikshaa.contest.") && k.endsWith(".attempt"));
    for (const key of keys) sessionStorage.removeItem(key);
  } catch {
    // Nothing kept.
  }
}

/** An attempt handed in: its code is with the server, and none of it stays on the device (ContestWorkspace.tsx keeps it while it runs). */
export function forgetCode(attemptId: string): void {
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(`parikshaa.contest.${attemptId}.code.`)) localStorage.removeItem(key);
  } catch {
    // Nothing kept.
  }
}

/** A query's key under this site's contest data: signing out drops them all. */
export const contestKey = (site: string, ...parts: readonly unknown[]) => ["contest", site, ...parts] as const;

/** Who is signed in: null signed out, or when the session has ended (the page then offers sign-in again). */
export function useMe(): { readonly me: Learner | null; readonly loading: boolean } {
  const { site, practice, token } = useContest();
  const query = useQuery({ queryKey: contestKey(site, "me", token), queryFn: () => practice.me(), enabled: token !== null, staleTime: 60_000 });
  return { me: query.data ?? null, loading: token !== null && query.isPending };
}

/** Whether the browser says it is online, following it as it changes. */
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

/** A reference to quote to support for a failure: the time, and the server's code where there is one. */
export function referenceOf(error: unknown): string {
  const code = typeof error === "object" && error !== null && "code" in error && typeof (error as { code: unknown }).code === "string" ? (error as { code: string }).code : "network";
  return `Reference ${code} · ${new Date().toISOString().slice(0, 19).replace("T", " ")} UTC`;
}
