import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Search, Users, WifiOff } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { ConsoleError, type ConsoleClient, type PracticeProblem as WholeProblem } from "../api.ts";
import { LearnAdminApi, type StaffPeerSolution } from "../learn-admin-api.ts";
import { Gate, type ContentCan } from "./content-kit.tsx";
import { ago, Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import "./PeerSolutions.css";

/**
 * Peer solutions (migration 0100; TUF-PARITY-PLAN §2 item 43): the accepted solutions learners listed for others, a
 * problem at a time, and the way to hide one, or show it again, with a reason (the audit log's `prep.solution_hidden`,
 * `prep.solution_shown` name who did it; the reason is sent with it for the server to keep). The tab shows while
 * Learn's settings let learners list them. Hiding and showing again is `can.review`'s (`content:review`, two-step
 * sign-in). A moderator who cannot read Learn's settings sees the tab whatever they say, so the status column says
 * only whether a moderator hid a solution, never that learners see it; if the solutions API answers 403 `off`, the page
 * says listing is off. Learners see a listed solution under their public name only; staff see who listed it.
 */

/** What the picker shows of a problem. */
type PracticeProblem = Pick<WholeProblem, "id" | "slug" | "title">;

const REASON_MIN = 10;
const SHOWN_AT_MOST = 8;

const failure = (error: unknown, fallback: string) => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);
const isOff = (error: unknown) => error instanceof ConsoleError && error.code === "off";
const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const subscribe = (change: () => void) => {
  window.addEventListener("online", change);
  window.addEventListener("offline", change);
  return () => {
    window.removeEventListener("online", change);
    window.removeEventListener("offline", change);
  };
};
/** Whether the browser has a network: a step taken offline would only fail. */
const useOnline = () => useSyncExternalStore(subscribe, () => navigator.onLine);

/** `listed`: pick from the problems that have solutions alone, for a Moderator, who does not read the problem bank. */
export function PeerSolutions({ client, can, listed = false }: { readonly client: ConsoleClient; readonly can: ContentCan; readonly listed?: boolean }) {
  const api = useMemo(() => new LearnAdminApi(client), [client]);
  const online = useOnline();
  const problems = useQuery<readonly PracticeProblem[]>({
    queryKey: listed ? ["practice", "peer-solutions", "problems"] : ["practice", "problems"],
    queryFn: () => (listed ? api.peerSolutionProblems() : client.practiceProblems()),
    ...(listed ? { retry: false } : {}),
  });
  const off = problems.isError && isOff(problems.error);
  const [picked, setPicked] = useState<PracticeProblem | null>(null);
  const solutions = useQuery({
    queryKey: ["practice", "peer-solutions", "of", picked?.id],
    queryFn: () => api.peerSolutions(picked!.id),
    enabled: picked !== null,
    retry: false,
  });
  const [said, setSaid] = useState<string | null>(null);

  return (
    <section className="card peer-solutions" aria-labelledby="ps-title">
      <div className="bar">
        <h2 id="ps-title" className="ps-title">
          Peer solutions
        </h2>
      </div>
      <p className="notice">
        Accepted solutions learners listed for others, a problem at a time. Learners see a listed one under their public name once the problem's editorial is open for them, never during a
        contest, and only while peer solutions are on in Learn settings. Hide one that copies, leaks or offends: it leaves Learn at once, and the audit log records who hid it.
      </p>
      {online ? null : (
        <Banner tone="warning" title="You are offline">
          Nothing is lost: what is on the page stays. Hiding or showing a solution waits until you are back online.
        </Banner>
      )}
      {said === null ? null : (
        <p className="notice" role="status">
          {said}
        </p>
      )}
      {off ? null : (
        <ProblemPicker
          listed={listed}
          problems={problems.data}
          error={problems.isError ? failure(problems.error, "The problems could not be read.") : null}
          onRetry={() => void problems.refetch()}
          picked={picked}
          onPick={(problem) => {
            setSaid(null);
            setPicked(problem);
          }}
        />
      )}
      {off ? (
        <PeerOff />
      ) : picked === null ? (
        problems.data === undefined ? null : listed && problems.data.length === 0 ? (
          <EmptyState icon={Users}>No learner has listed a solution yet.</EmptyState>
        ) : (
          <EmptyState icon={Users}>Pick a problem to see the solutions learners listed for it.</EmptyState>
        )
      ) : solutions.isError ? (
        isOff(solutions.error) ? (
          <PeerOff />
        ) : (
          <div className="ps-error">
            <p className="error" role="alert">
              {failure(solutions.error, "The solutions could not be read.")} Nothing is lost.
            </p>
            <button type="button" onClick={() => void solutions.refetch()}>
              Try again
            </button>
          </div>
        )
      ) : solutions.data === undefined ? (
        <SkeletonRows rows={3} columns={5} label="Loading solutions…" />
      ) : solutions.data.length === 0 ? (
        <EmptyState icon={Users} compact>
          No learner has listed a solution for {picked.title} yet.
        </EmptyState>
      ) : (
        <SolutionTable problem={picked} items={solutions.data} api={api} can={can} online={online} onDone={setSaid} />
      )}
    </section>
  );
}

const PeerOff = () => (
  <EmptyState icon={EyeOff}>
    Peer solutions are off in Learn settings: learners can neither list a solution nor see one. Turn them on there; solutions listed before come back as they were.
  </EmptyState>
);

/** The problem whose solutions are shown, found by its title or slug. */
function ProblemPicker({
  listed,
  problems,
  error,
  onRetry,
  picked,
  onPick,
}: {
  /** Few enough to show before anything is typed. */
  readonly listed: boolean;
  readonly problems: readonly PracticeProblem[] | undefined;
  readonly error: string | null;
  readonly onRetry: () => void;
  readonly picked: PracticeProblem | null;
  readonly onPick: (problem: PracticeProblem) => void;
}) {
  const [q, setQ] = useState("");
  if (error !== null) {
    return (
      <div className="ps-error">
        <p className="error" role="alert">
          {error} Nothing is lost.
        </p>
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }
  if (problems === undefined) return <SkeletonRows rows={2} columns={2} label="Loading problems…" />;
  const words = q.trim().toLowerCase();
  const found = words === "" && !listed ? [] : problems.filter((p) => p.title.toLowerCase().includes(words) || p.slug.includes(words)).slice(0, SHOWN_AT_MOST);
  return (
    <div className="ps-picker">
      <label className="search">
        <Search aria-hidden="true" />
        <span className="visually-hidden">Find a problem by its title or slug</span>
        <input type="search" value={q} placeholder="Find a problem by its title or slug" onChange={(e) => setQ(e.target.value)} />
      </label>
      {picked === null ? null : (
        <p className="ps-picked">
          Showing <strong>{picked.title}</strong> <code>{picked.slug}</code>
        </p>
      )}
      {found.length === 0 && words === "" ? null : found.length === 0 ? (
        <p className="notice" role="status">
          No problem matches “{q.trim()}”.
        </p>
      ) : (
        <ul className="ps-found" aria-label="Problems found">
          {found.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="quiet"
                aria-current={picked?.id === p.id ? "true" : undefined}
                onClick={() => {
                  onPick(p);
                  setQ("");
                }}
              >
                {p.title} <code>{p.slug}</code>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SolutionTable({
  problem,
  items,
  api,
  can,
  online,
  onDone,
}: {
  readonly problem: PracticeProblem;
  readonly items: readonly StaffPeerSolution[];
  readonly api: LearnAdminApi;
  readonly can: ContentCan;
  readonly online: boolean;
  readonly onDone: (said: string) => void;
}) {
  const [asking, setAsking] = useState<StaffPeerSolution | null>(null);
  const hidden = items.filter((s) => s.hiddenAt !== null).length;
  return (
    <>
      <p className="ps-count">
        {items.length} listed for {problem.title}
        {hidden === 0 ? "" : `, ${hidden} hidden`}
      </p>
      <table className="ps-table">
        <thead>
          <tr>
            <th scope="col">Learner</th>
            <th scope="col">Language</th>
            <th scope="col">Listed</th>
            <th scope="col">Moderation</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((s) => (
            <tr key={s.id}>
              <td data-label="Learner">
                {s.learner}
                <details className="ps-code">
                  <summary>Code</summary>
                  <pre>
                    <code>{s.source}</code>
                  </pre>
                </details>
              </td>
              <td data-label="Language">{s.language}</td>
              <td data-label="Listed">
                <time dateTime={s.createdAt} title={when(s.createdAt)}>
                  {ago(s.createdAt)}
                </time>
              </td>
              <td data-label="Moderation">
                {s.hiddenAt === null ? (
                  <span className="pill tone-ok">Allowed</span>
                ) : (
                  <>
                    <span className="pill">Hidden</span>
                    <span className="ps-by">
                      {s.hiddenBy === null ? "" : `by ${s.hiddenBy}, `}
                      {ago(s.hiddenAt)}
                    </span>
                  </>
                )}
              </td>
              <td className="ps-actions">
                <Gate
                  allowed={online ? (can.review ?? "no") : "no"}
                  needs={online ? "Content reviewer, Moderator or Owner" : "a network connection"}
                  className="secondary"
                  aria-label={`${s.hiddenAt === null ? "Hide" : "Show again"}: ${s.learner}'s solution`}
                  onClick={() => setAsking(s)}
                >
                  {s.hiddenAt === null ? <EyeOff aria-hidden="true" className="inline-icon" /> : <Eye aria-hidden="true" className="inline-icon" />}
                  {s.hiddenAt === null ? "Hide" : "Show again"}
                </Gate>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {asking === null ? null : (
        <ReasonDialog
          solution={asking}
          problem={problem}
          api={api}
          onClose={(said) => {
            setAsking(null);
            if (said !== null) onDone(said);
          }}
        />
      )}
    </>
  );
}

/** Hide or show again: what happens, to whom, and the reason that goes in the audit log. */
function ReasonDialog({
  solution,
  problem,
  api,
  onClose,
}: {
  readonly solution: StaffPeerSolution;
  readonly problem: PracticeProblem;
  readonly api: LearnAdminApi;
  readonly onClose: (said: string | null) => void;
}) {
  const queryClient = useQueryClient();
  const hide = solution.hiddenAt === null;
  const [why, setWhy] = useState("");
  const short = why.trim().length < REASON_MIN;
  const save = useMutation({
    mutationFn: () => api.moderatePeerSolution(solution.id, hide, why.trim()),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["practice", "peer-solutions"] });
      onClose(hide ? `Hidden: ${solution.learner}'s solution has left Learn.` : `Allowed again: ${solution.learner}'s solution is listed again.`);
    },
  });
  const title = hide ? "Hide this solution" : "Show this solution again";
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!short) save.mutate();
  };
  return (
    <Dialog label={title} onClose={() => onClose(null)} dismissable={!save.isPending}>
      <form className="ps-dialog" onSubmit={submit}>
        <h2 className="dialog-title">{title}</h2>
        <dl className="ps-what">
          <dt>What happens</dt>
          <dd>
            {hide
              ? `${solution.learner}'s ${solution.language} solution to ${problem.title} leaves Learn at once. It is kept, and can be shown again.`
              : `${solution.learner}'s ${solution.language} solution to ${problem.title} is listed again, and shows on Learn while peer solutions are on.`}
          </dd>
          <dt>Who it affects</dt>
          <dd>Learners who open this problem's solutions. {solution.learner} is not told. The audit log records that you did it, and your reason.</dd>
        </dl>
        <label htmlFor="ps-why">Reason</label>
        <textarea id="ps-why" rows={3} maxLength={300} value={why} aria-describedby="ps-why-note" onChange={(e) => setWhy(e.target.value)} />
        <span id="ps-why-note" className="ps-note">
          {short ? `At least ${REASON_MIN} characters.` : "Say what you saw, for the team."}
        </span>
        {save.isError ? (
          <p className="error" role="alert">
            {failure(save.error, hide ? "The solution was not hidden." : "The solution was not shown again.")} Nothing changed; try again.
          </p>
        ) : null}
        <div className="row">
          <button type="submit" className={hide ? "danger" : undefined} disabled={short || save.isPending}>
            {hide ? "Hide solution" : "Show again"}
          </button>
          <button type="button" className="quiet" onClick={() => onClose(null)} disabled={save.isPending}>
            Cancel
          </button>
        </div>
      </form>
    </Dialog>
  );
}
