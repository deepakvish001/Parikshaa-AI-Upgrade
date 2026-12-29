import { Suspense, useCallback, useEffect, useMemo, useState, type ComponentType } from "react";
import { lazy } from "../lazy-chunk.ts";
import { ApiError, ParikshaaClient, type Briefing, type CandidateState } from "../api.ts";
import type { Door, InviteGate as Gate } from "../components/InviteGate.tsx";
import { GateShell } from "../components/Chrome.tsx";
import { PreferencesProvider } from "../i18n.tsx";
import { useLook } from "../look.ts";
import { sebProof } from "./seb.ts";
import "./guide.css";

/**
 * The page Safe Exam Browser starts at (row 108): `/seb?entry=<way in>`. It
 * asks SEB for its proof, reads what the test is, and opens it through the
 * same steps as an invitation; then it is the test's own page, with the proof
 * on every request. The address stays as it is, since the proof is of it.
 * `/seb/quit` closes the program; a browser that is not SEB is shown that
 * there is nothing more to do.
 */

/** Only for a company's test at a level. */
const Watched = lazy(() => import("./Watched.tsx"));
const KEPT = "parikshaa.seb";

async function post<T>(path: string, body: object, proof: Readonly<Record<string, string>>): Promise<T> {
  const response = await fetch(`/api/safe-browser/${path}`, { method: "POST", headers: { "content-type": "application/json", ...proof }, body: JSON.stringify(body) });
  const answer = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) throw new ApiError(response.status, typeof answer["error"] === "string" ? answer["error"] : "request_failed", answer);
  return answer as T;
}

/** The attempt's client, that tells when the attempt is over. */
class SebClient extends ParikshaaClient {
  readonly #over: () => void;
  constructor(token: string, proof: Readonly<Record<string, string>>, over: () => void) {
    super(token, "/api", proof);
    this.#over = over;
  }
  override async state(): Promise<CandidateState> {
    const state = await super.state();
    if (state.state !== "in_progress") this.#over();
    return state;
  }
}

type Problem = "not_seb" | "gone" | "offline";
/** What the page says when the test does not open: one of ours, or the server's own words (a company's test that ended, or waits). */
type Shut = Problem | { readonly title: string; readonly note: string };
const PROBLEM: Readonly<Record<Problem, { readonly title: string; readonly note: string }>> = {
  not_seb: { title: "Open this in Safe Exam Browser", note: "This page works only there, with the settings made for you. Open the test again from where you started. If you are in Safe Exam Browser now, install its latest version and try once more." },
  gone: { title: "This way in was used or is too old", note: "Close Safe Exam Browser and open the test again from where you started. Your saved answers are there." },
  offline: { title: "Parikshaa could not be reached", note: "Check your connection, then try again." },
};
const problemOf = (error: unknown): Shut => {
  if (!(error instanceof ApiError)) return "offline";
  if (error.code === "safe_browser_required") return "not_seb";
  if (error.code === "entry_gone") return "gone";
  const words = error.detail["message"];
  return error.detail["problems"] !== undefined && typeof words === "string" ? { title: "Your test did not open", note: words } : "offline";
};

function kept(entry: string): string | null {
  try {
    const read = JSON.parse(sessionStorage.getItem(KEPT) ?? "null") as { entry?: string; token?: string } | null;
    return read?.entry === entry ? (read.token ?? null) : null;
  } catch {
    return null;
  }
}

/** The test's own page and the steps before it, which are in the site's first download: handed in, so that this file does not pull that one apart. */
export interface SafeBrowserParts {
  readonly App: ComponentType<{ client?: ParikshaaClient }>;
  readonly InviteGate: typeof Gate;
}

export default function SafeBrowser(parts: SafeBrowserParts) {
  useLook();
  return <PreferencesProvider>{window.location.pathname.startsWith("/seb/quit") ? <Said title="You are done here" note="You can close this window." /> : <Entry {...parts} entry={new URLSearchParams(window.location.search).get("entry") ?? ""} />}</PreferencesProvider>;
}

function Said({ title, note, onAgain }: { readonly title: string; readonly note: string; readonly onAgain?: () => void }) {
  return (
    <GateShell width="narrow">
      <section className="gate-card seb-guide" aria-labelledby="seb-title">
        <h1 id="seb-title">{title}</h1>
        <p>{note}</p>
        {onAgain === undefined ? null : (
          <button type="button" onClick={onAgain}>
            Try again
          </button>
        )}
      </section>
    </GateShell>
  );
}

function Entry({ App, InviteGate, entry }: SafeBrowserParts & { readonly entry: string }) {
  const [proof, setProof] = useState<Readonly<Record<string, string>> | null>(null);
  /** Undefined until asked; null: it has begun, and is opened at once. */
  const [brief, setBrief] = useState<Briefing | null | undefined>(undefined);
  const [token, setToken] = useState(() => kept(entry));
  const [problem, setProblem] = useState<Shut | null>(null);
  /** The notice, by its hash, whose lines on how the test is watched they have read and agreed to. */
  const [told, setTold] = useState<string | null>(null);
  const [over, setOver] = useState(false);

  const opened = useCallback(
    (next: string) => {
      // This page's own, not the exam page's place: a token here is of no use without the proof beside it.
      sessionStorage.setItem(KEPT, JSON.stringify({ entry, token: next }));
      setToken(next);
    },
    [entry],
  );

  const begin = useCallback(async () => {
    setProblem(null);
    const said = await sebProof();
    setProof(said);
    if (kept(entry) !== null) return;
    try {
      const { briefing } = await post<{ briefing: Briefing | null }>("briefing", { entry }, said);
      if (briefing === null) opened((await post<{ token: string }>("open", { entry }, said)).token);
      else setBrief(briefing);
    } catch (error) {
      setProblem(problemOf(error));
    }
  }, [entry, opened]);
  useEffect(() => void begin(), [begin]);

  const door = useMemo<Door | null>(
    () =>
      proof === null || brief == null
        ? null
        : {
            brief: async () => (await post<{ briefing: Briefing }>("briefing", { entry }, proof)).briefing,
            open: (consent, camera) => {
              // At a level, agreeing is to the words that were shown, by their hash (hire-proctoring.ts testNoticeOf).
              const agreed = consent === undefined ? undefined : { ...consent, ...(brief.notice?.test === undefined ? {} : { noticeHash: brief.notice.hash }) };
              return post<{ token: string }>("open", { entry, ...(agreed === undefined ? {} : { consent: agreed }), ...(camera === undefined ? {} : { camera }) }, proof).catch((error: unknown) => {
                const said = error instanceof ApiError ? error.code : "";
                // The notice is another by now: read it, and be told, again.
                if (said === "consent_required" && brief.notice?.test !== undefined) setBrief(undefined), setTold(null), void begin();
                // The rest, but for ours and Hire's, the steps answer themselves (InviteGate).
                else if (problemOf(error) !== "offline") setProblem(problemOf(error));
                throw error;
              });
            },
          },
    [proof, brief, entry, begin],
  );
  const client = useMemo(() => (token === null || proof === null ? null : new SebClient(token, proof, () => setOver(true))), [token, proof]);

  if (problem !== null) return <Said {...(typeof problem === "string" ? PROBLEM[problem] : problem)} {...(problem === "offline" ? { onAgain: () => void begin() } : {})} />;
  if (client !== null) {
    return (
      <>
        <App client={client} />
        {over ? (
          <p className="seb-leave">
            <a className="button" href="/seb/quit">
              Close Safe Exam Browser
            </a>
          </p>
        ) : null}
      </>
    );
  }
  const watched = brief?.started === false ? brief.notice?.test : undefined;
  if (watched !== undefined && told !== brief!.notice!.hash) return <Suspense><Watched test={watched} onAgree={() => setTold(brief!.notice!.hash)} /></Suspense>;
  if (door !== null) return <InviteGate code={entry} door={door} onOpened={opened} onForget={() => setProblem("gone")} />;
  return <Said title="Opening your test…" note="Checking Safe Exam Browser. This takes a few seconds." />;
}
