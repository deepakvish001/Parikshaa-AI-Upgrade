import { useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { HireClient, type SignedIn } from "./client.ts";
import { readSession, saveSession, useToken } from "./session.ts";

/** What every page of Hire's has at hand: the client, already carrying the session, and signing in and out. */
export interface Hire {
  readonly client: HireClient;
  readonly signedIn: boolean;
  /** True after the server ended a session the page still had: the sign-in says so. */
  readonly ended: boolean;
  readonly signIn: (session: SignedIn) => void;
  /** Forget the session here. The server is told by `client.signOut()` or `signOutEverywhere()` first. */
  readonly forget: () => void;
}

const HireContext = createContext<Hire | null>(null);

export function useHire(): Hire {
  const hire = useContext(HireContext);
  if (hire === null) throw new Error("useHire outside HireProvider");
  return hire;
}

/** The candidate's own data in the query cache is under this, so that signing out can take it all away. */
export const MINE = "hire-mine";

/** What was typed into an application that is not sent yet (HireApply.tsx) is kept for the tab under this. */
export const DRAFTS = "parikshaa.hire.draft.";
export function dropDrafts(): void {
  try {
    for (const key of Object.keys(sessionStorage)) if (key.startsWith(DRAFTS)) sessionStorage.removeItem(key);
  } catch {
    // No storage, no drafts.
  }
}

export function HireProvider({ children }: { readonly children: ReactNode }) {
  const token = useToken();
  const queries = useQueryClient();
  const [ended, setEnded] = useState(false);

  const forget = useCallback(() => {
    saveSession(null);
    dropDrafts();
    queries.removeQueries({ queryKey: [MINE] });
  }, [queries]);

  const client = useMemo(
    () =>
      new HireClient({
        token,
        onSignedOut: () => {
          // An answer to an older session's call says nothing about the one signed in since.
          if (readSession()?.token !== token) return;
          setEnded(true);
          saveSession(null);
          queries.removeQueries({ queryKey: [MINE] });
        },
      }),
    [token, queries],
  );

  const signIn = useCallback(
    (session: SignedIn) => {
      queries.removeQueries({ queryKey: [MINE] });
      setEnded(false);
      saveSession({ token: session.token, kept: session.kept });
    },
    [queries],
  );

  const value = useMemo<Hire>(() => ({ client, signedIn: token !== null, ended, signIn, forget }), [client, token, ended, signIn, forget]);
  return <HireContext.Provider value={value}>{children}</HireContext.Provider>;
}
