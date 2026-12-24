import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import { LANGUAGE_NAMES } from "../components/code-meta.ts";
import type { PeerSolution, Problem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isSecurityCheck, learnKey, Loading, Offline, useLearnData, useOnline, useSolutions, useSubmissions, waitingForNetwork } from "./data.tsx";
import { Lock, Users } from "./icons.tsx";
import { fill } from "./text.ts";

/**
 * The Solutions tab (TP1 L4b, #43): other learners' accepted code for a problem, newest first, a page at a time.
 * The site turns it on (Learn settings, `peerSolutions`; off until the owner says, for under-18 privacy), and the
 * workspace shows the tab only then. A solution opens on the editorial's rule (solved, or three wrong submissions;
 * never while a contest with it runs): before that the tab says how it opens and asks the API for nothing. A learner
 * shares one of their own accepted submissions on purpose ("Share my accepted solution"), and can take it back; only
 * a display name shows beside it. Staff can hide one (console, Peer solutions).
 */

export const SOL = {
  title: "Solutions",
  intro: "Accepted code other learners chose to share. Read one after you have tried: it teaches more then.",
  locked: "Other learners' solutions open with the editorial: once you solve this problem, or after {n} wrong submissions.",
  contest: "Other learners' solutions are closed while the contest runs.",
  off: "Learners' solutions are not open on this site.",
  none: "No one has shared a solution yet. Solve it and be the first.",
  share: "Share my accepted solution",
  sharing: "Sharing…",
  shareNote: "Your latest accepted code is shown under your display name. You can take it back at any time.",
  shared: "Shared with other learners.",
  unshare: "Take it back",
  unshared: "Taken back.",
  notPassed: "Only an accepted submission can be shared.",
  tooMany: "You have shared enough for today. Try again tomorrow.",
  signIn: "Sign in to share your solution",
  more: "Show older solutions",
  by: "{author} · {language}",
  likes: "{n} likes",
  code: "{author}'s solution",
} as const;

/** What an API refusal of the list means: locked, switched off, or nothing special. */
function refusal(error: unknown): "locked" | "off" | null {
  if (!(error instanceof ApiError) || error.status !== 403) return null;
  if (error.code === "off") return "off";
  return error.code === "editorial_locked" || error.code === "contest_running" ? "locked" : null;
}

export function Solutions({ problem }: { readonly problem: Problem }) {
  // The API's rule, read from the view first: a locked editorial (or a running contest) asks for nothing.
  if (problem.contest !== null) return <Locked text={SOL.contest} />;
  if (problem.editorialLocked) return <Locked text={fill(SOL.locked, { n: 3 })} />;
  return <Open problem={problem} />;
}

function Locked({ text }: { readonly text: string }) {
  return (
    <div className="lw-locked">
      <Lock aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

function Open({ problem }: { readonly problem: Problem }) {
  // Each page's `before`: the first page has none, each "Show older" adds the last page's `next`.
  const [pages, setPages] = useState<readonly (string | undefined)[]>([undefined]);
  const first = useSolutions(problem.slug, undefined);
  const why = first.isError ? refusal(first.error) : null;
  if (why === "off") return <Locked text={SOL.off} />;
  if (why === "locked") return <Locked text={fill(SOL.locked, { n: 3 })} />;
  return (
    <div className="lw-sols">
      <p className="ln-faint lw-small">{SOL.intro}</p>
      <ShareMine problem={problem} />
      {pages.map((before, i) => (
        <Page key={before ?? "first"} slug={problem.slug} before={before} last={i === pages.length - 1} onMore={(next) => setPages([...pages, next])} />
      ))}
    </div>
  );
}

function Page({ slug, before, last, onMore }: { readonly slug: string; readonly before: string | undefined; readonly last: boolean; readonly onMore: (next: string) => void }) {
  const page = useSolutions(slug, before);
  if (waitingForNetwork(page)) return <Offline waiting />;
  if (page.isPending) return <Loading shape="list" />;
  if (page.isError) return <Failed error={page.error} onRetry={() => void page.refetch()} retrying={page.isFetching} headingLevel={3} />;
  if (before === undefined && page.data.solutions.length === 0) return <Empty title={SOL.none} headingLevel={3} />;
  return (
    <>
      <ol className="lw-subs lw-sol-list">
        {page.data.solutions.map((s) => (
          <SolutionRow key={s.id} solution={s} />
        ))}
      </ol>
      {last && page.data.next !== null ? (
        <button type="button" className="ln-btn ln-btn-sm lw-sol-more" onClick={() => onMore(page.data.next!)}>
          {SOL.more}
        </button>
      ) : null}
    </>
  );
}

function SolutionRow({ solution }: { readonly solution: PeerSolution }) {
  const [open, setOpen] = useState(false);
  const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const name = fill(SOL.code, { author: solution.author });
  return (
    <li className="lw-sub">
      <button type="button" className="lw-sub-row" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Users aria-hidden="true" />
        <span className="lw-sub-main">
          <b>{solution.author}</b>
          <span className="ln-faint lw-small">
            {LANGUAGE_NAMES[solution.language] ?? solution.language}
            {solution.up === null ? "" : ` · ${fill(SOL.likes, { n: solution.up })}`}
          </span>
        </span>
        <time className="ln-faint lw-small ln-dated" dateTime={solution.createdAt}>
          {when.format(new Date(solution.createdAt))}
        </time>
      </button>
      {open ? (
        <div className="lw-sub-code">
          <pre tabIndex={0} aria-label={name} data-content>
            {solution.source}
          </pre>
        </div>
      ) : null}
    </li>
  );
}

/** Where this device keeps the id of the solution the learner shared on a problem, so "Take it back" survives a reload. */
export const sharedKey = (site: string, problem: string) => `parikshaa.learn.shared.${site}.${problem}`;

/**
 * The shared solution's id, kept on this device: the API's list does not say which solution is the learner's own
 * (TP1 L4b asks for a `mine` flag on it), so this is how a reload still offers "Take it back" and not a second share.
 */
function useSharedId(site: string, problem: string): readonly [string | null, (id: string | null) => void] {
  const key = sharedKey(site, problem);
  const [id, setId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  });
  const save = (next: string | null) => {
    setId(next);
    try {
      if (next === null) localStorage.removeItem(key);
      else localStorage.setItem(key, next);
    } catch {
      // A private window: for this page only.
    }
  };
  return [id, save];
}

/** "Share my accepted solution": the learner's latest accepted submission, on purpose; taken back the same way. */
function ShareMine({ problem }: { readonly problem: Problem }) {
  const { site, notify } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const mine = useSubmissions(signedIn ? problem.slug : null);
  const [shared, setShared] = useSharedId(site, problem.slug);
  const refresh = () => queryClient.invalidateQueries({ queryKey: learnKey(site, "solutions", problem.slug) });
  const share = useMutation({
    mutationFn: (submission: string) => client.shareSolution(problem.slug, submission),
    onSuccess: async (solution) => {
      setShared(solution.id);
      notify({ tone: "ok", text: SOL.shared });
      await refresh();
    },
  });
  const unshare = useMutation({
    mutationFn: (id: string) => client.deleteSolution(problem.slug, id),
    onSuccess: async () => {
      setShared(null);
      notify({ tone: "ok", text: SOL.unshared });
      await refresh();
    },
    // Already gone (taken back elsewhere, or hidden by staff), or not this account's: nothing left to take back here.
    onError: (error) => {
      if (error instanceof ApiError && !isSecurityCheck(error) && (error.status === 403 || error.status === 404)) {
        setShared(null);
        unshare.reset();
        void refresh();
      }
    },
  });
  if (!signedIn) {
    return (
      <p>
        <ScreenLink to={`signin?next=${encodeURIComponent(`problems/${problem.slug}`)}`} className="ln-btn ln-btn-sm">
          {SOL.signIn}
        </ScreenLink>
      </p>
    );
  }
  const accepted = (mine.data ?? []).find((s) => s.status === "passed" && !s.inContest);
  if (accepted === undefined && shared === null) return null;
  const refused = share.error instanceof ApiError ? (share.error.status === 422 ? SOL.notPassed : share.error.status === 429 ? SOL.tooMany : null) : null;
  return (
    <div className="lw-sol-share">
      {shared === null && accepted !== undefined ? (
        <>
          <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={share.isPending || !online} onClick={() => share.mutate(accepted.id)}>
            {share.isPending ? SOL.sharing : SOL.share}
          </button>
          <p className="ln-faint lw-small">{SOL.shareNote}</p>
        </>
      ) : (
        <p className="ln-notice ln-notice-ok">
          <span className="ln-grow">{SOL.shared}</span>
          <button type="button" className="ln-btn ln-btn-sm" disabled={unshare.isPending || !online} onClick={() => shared && unshare.mutate(shared)}>
            {SOL.unshare}
          </button>
        </p>
      )}
      {refused !== null ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {refused}
        </p>
      ) : share.isError ? (
        <Failed error={share.error} onRetry={() => accepted && share.mutate(accepted.id)} headingLevel={3} />
      ) : unshare.isError ? (
        <Failed error={unshare.error} onRetry={() => unshare.mutate(shared ?? "")} headingLevel={3} />
      ) : null}
    </div>
  );
}
