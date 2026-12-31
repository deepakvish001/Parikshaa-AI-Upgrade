import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowUp, Check, CircleCheck, CircleX, FileCode, RotateCcw, Sparkles, X } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { lineDiff } from "@parikshaa/core/ai-work";
import { PROJECT_AGENT, withEdits, type ProjectChange, type ProjectLook, type ProjectTalk, type ProjectTalkShut, type ProjectTurn } from "@parikshaa/core/project-agent";
import type { WebFiles } from "@parikshaa/core/web";
import { ApiError } from "../../api.ts";
import type { ProjectsApi } from "../api-projects.ts";
import { useLearn } from "../context.tsx";
import { learnKey, useLearnData, useOnline } from "../data.tsx";
import { Diff } from "./diff.tsx";
import { plural } from "./project-parts.tsx";
import type { RunFiles } from "./run-files.ts";
import "../learn-sahayak.css";
import "./project-sahayak.css";

/**
 * Sahayak beside a project's files (docs/learn/PROJECTS-PLAN.md §7; the approved mock's panel): the learner asks, it
 * answers, and a change it proposes waits here for their yes or no and a line on why. Until the yes it is in no file. The
 * author's hints stay one press away. What was asked and answered is the server's: another tab shows the same talk.
 */
const EVERY_MS = 2_000;

const SHUT: Readonly<Record<ProjectTalkShut, string>> = {
  over: "This run is over.",
  explain: "Sahayak is closed now. Our answer is open, and what is left is to explain it in your own words.",
  test: "Sahayak is closed while your test or battle runs.",
  contest: "Sahayak is closed while a contest runs.",
  month: "Sahayak has done all it can for this site this month. It will be back next month.",
  spent: "Sahayak has done all it can here for now. The hints stay open.",
};
const PILLS = (file: string | null): readonly string[] => ["Why does a check fail?", "What should I do next?", ...(file === null ? [] : [`Explain ${file} to me`])];

export interface SahayakProps {
  readonly runId: string;
  readonly api: ProjectsApi;
  readonly work: RunFiles;
  /** Changes when what the run allows may have: its clock stopped, or our answer opened. */
  readonly stage: string;
  /** The learner's file open in the editor. */
  readonly file: string | null;
  readonly hints: ReactNode;
  /** A change went into this file. */
  readonly onPut: (path: string) => void;
}

export function ProjectSahayak(props: SahayakProps) {
  const [side, setSide] = useState<"ask" | "hints">("ask");
  return (
    <>
      <div className="kit-pane-h">
        <h2 className="pr-file-h ps-h">
          <Sparkles aria-hidden="true" />
          Sahayak
        </h2>
        <span className="ln-grow" />
        <Seg label="Help" items={[{ id: "ask", label: "Ask" }, { id: "hints", label: "Hints" }]} value={side} onChange={setSide} />
      </div>
      {side === "hints" ? props.hints : <Talk {...props} />}
    </>
  );
}

function Talk({ runId, api, work, stage, file, onPut }: SahayakProps) {
  const { site, notify } = useLearn();
  const { token } = useLearnData();
  const queryClient = useQueryClient();
  const online = useOnline();
  const id = useId();
  const key = learnKey(site, "projects", "talk", runId, token);
  const query = useQuery({ queryKey: key, queryFn: () => api.talk(runId), refetchInterval: (q) => (q.state.data?.turns.at(-1)?.state === "working" ? EVERY_MS : false) });
  const talk = query.data;
  const { refetch } = query;
  const was = useRef(stage);
  useEffect(() => {
    if (was.current !== stage) void refetch();
    was.current = stage;
  }, [stage, refetch]);
  const told = (next: ProjectTalk) => queryClient.setQueryData(key, next);
  /** Refused: another page may have asked, decided or saved. Both are read again; `run-files` asks which files to keep. */
  const again = () => {
    void queryClient.invalidateQueries({ queryKey: key });
    void queryClient.invalidateQueries({ queryKey: learnKey(site, "projects", "run", runId) });
  };

  const [draft, setDraft] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const ask = useMutation({
    mutationFn: async (text: string) => {
      await work.flush();
      return api.ask(runId, text, work.saves());
    },
    onSuccess: (next) => (told(next), setDraft("")),
    onError: again,
  });
  const decide = useMutation({
    mutationFn: async ({ change, n, yes, reason }: { readonly change: ProjectChange; readonly n: number; readonly yes: boolean; readonly reason: string }) => {
      await work.flush();
      const got = await api.decide(runId, n, yes, reason, work.saves());
      if (yes) {
        work.took(got.files, got.saves, (mine) => {
          const text = withEdits(mine[change.path], change.edits);
          return text === null ? null : { ...mine, [change.path]: text };
        });
        onPut(change.path);
        notify({ tone: "ok", text: `It is in ${change.path} now. Run the checks.` });
      }
      return got.talk;
    },
    onSuccess: told,
    onError: again,
  });

  const last = talk?.turns.at(-1);
  const working = last?.state === "working" || ask.isPending;
  const waits = last?.change != null && last.change.said === null;
  // The newest of the talk is in sight as it comes.
  const end = useRef<HTMLDivElement>(null);
  const at = `${talk?.turns.length}/${last?.state}/${last?.looked.length}/${last?.change?.said}/${ask.isPending}`;
  useEffect(() => {
    const scroll = end.current?.parentElement;
    if (scroll != null) scroll.scrollTop = scroll.scrollHeight;
  }, [at]);

  if (talk === undefined) {
    return (
      <div className="ps-talk">
        {query.isError ? (
          <div className="ln-notice ln-notice-error" role="alert">
            <span className="ln-grow">Sahayak did not open. Check your connection.</span>
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => void query.refetch()}>
              Try again
            </button>
          </div>
        ) : (
          <p className="ln-faint" role="status">
            Opening…
          </p>
        )}
      </div>
    );
  }
  const none = talk.left === 0;
  const can = online && !working && !waits && !none && !work.conflict && !work.tooLarge;
  const send = (event: FormEvent | KeyboardEvent) => {
    event.preventDefault();
    if (can && draft.trim() !== "") ask.mutate(draft.trim());
  };
  return (
    <>
      <div className="ps-talk" tabIndex={0} role="log" aria-label="Talk with Sahayak">
        {talk.turns.length === 0 && !ask.isPending ? (
          <div className="ls-msg">
            <p>{talk.mode === "changes" ? "I can read your files, run the checks you see, and suggest changes. Nothing goes into a file until you say yes." : "I can read your files, run the checks you see, and explain. In this project you write all the code yourself."}</p>
            <p className="ln-faint ls-small">I cannot see the hidden checks, and I can be wrong. Run the checks after every change.</p>
          </div>
        ) : null}
        {talk.turns.map((turn) => (
          <Turn key={turn.n} turn={turn} newest={turn === last} files={work.files} busy={decide.isPending || !online || work.conflict} onSay={(yes, reason) => decide.mutate({ change: turn.change!, n: turn.n, yes, reason })} {...(turn === last && can && talk.shut === null ? { onAgain: () => ask.mutate(turn.ask) } : {})} />
        ))}
        {ask.isPending ? (
          <>
            <p className="ls-me">{ask.variables}</p>
            <Working looked={[]} />
          </>
        ) : null}
        {ask.isError || decide.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {whyNot(ask.error ?? decide.error)}
          </p>
        ) : null}
        <div ref={end} />
      </div>
      {talk.shut !== null ? (
        <p className="ln-notice ln-notice-info ps-shut" role="status">
          {SHUT[talk.shut]}
        </p>
      ) : (
        <>
          {working || waits || none ? null : (
            <div className="ls-acts" role="group" aria-label="Things to ask">
              {PILLS(file).map((text) => (
                <button key={text} type="button" className="ls-chip" onClick={() => (setDraft(text), box.current?.focus())}>
                  {text}
                </button>
              ))}
            </div>
          )}
          <form className="ls-compose" onSubmit={send}>
            <div className="ls-inp">
              <label className="ln-sr" htmlFor={`${id}-q`}>
                Ask Sahayak
              </label>
              <textarea
                ref={box}
                id={`${id}-q`}
                rows={1}
                maxLength={PROJECT_AGENT.askLength}
                value={draft}
                placeholder={waits ? "Accept or reject the change first" : talk.mode === "changes" ? "Say what to change, and how you will check it" : "Ask about your code"}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && (event.ctrlKey || event.metaKey) && (event.stopPropagation(), send(event))}
                aria-describedby={`${id}-left`}
                aria-keyshortcuts="Control+Enter"
              />
              <button type="submit" className="ls-go" aria-label="Send" disabled={!can || draft.trim() === ""}>
                <ArrowUp aria-hidden="true" />
              </button>
            </div>
            <p className="ln-faint ls-small" id={`${id}-left`}>
              {none ? "Your messages for this run or for today are used. The hints stay open." : `${plural(talk.left, "message")} left`}
            </p>
          </form>
        </>
      )}
    </>
  );
}

function whyNot(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.code === "change_moved") return "You have changed that part of the file since. Reject this change and ask again.";
    if (error.code === "changed_elsewhere") return "Something changed on another page or device. Look at it, then try again.";
    if (error.code === "not_yet") return "Your last message is not done yet.";
    if (error.code === "limit_reached") return "Your messages for this run or for today are used.";
    if (error.status === 429) return "Too many messages in a short while. Wait a few minutes.";
    if (error.status === 403 || error.code === "unavailable") return "Sahayak is closed just now.";
  }
  return "That did not go through. Check your connection and try again.";
}

const looks = (looked: readonly ProjectLook[]): string => {
  const read = [...new Set(looked.flatMap((l) => (l.did === "read" && l.what !== undefined ? [l.what] : [])))];
  const ran = looked.filter((l) => l.did === "run").at(-1);
  return [read.length === 0 ? "" : `Read ${read.join(", ")}`, ran === undefined ? "" : `Ran the checks: ${ran.passed} of ${ran.of} passed`].filter((x) => x !== "").join(". ");
};

function Working({ looked }: { readonly looked: readonly ProjectLook[] }) {
  const last = looked.at(-1);
  return (
    <p className="ls-thinking" role="status">
      <Sparkles aria-hidden="true" />
      {last?.did === "run" ? `The checks ran: ${last.passed} of ${last.of} passed…` : last?.did === "read" ? `Read ${last.what}…` : "Looking at your files…"}
    </p>
  );
}

function Turn({ turn, newest, files, busy, onSay, onAgain }: { readonly turn: ProjectTurn; readonly newest: boolean; readonly files: WebFiles; readonly busy: boolean; readonly onSay: (yes: boolean, reason: string) => void; readonly onAgain?: () => void }) {
  const did = looks(turn.looked);
  return (
    <>
      <p className="ls-me" data-content>
        {turn.ask}
      </p>
      {turn.state === "working" ? (
        <Working looked={turn.looked} />
      ) : turn.state === "failed" ? (
        <div className="ls-msg">
          <p>No answer came. This message was not counted.</p>
          {newest && onAgain !== undefined ? (
            <button type="button" className="ln-btn ln-btn-sm" onClick={onAgain}>
              <RotateCcw aria-hidden="true" />
              Ask again
            </button>
          ) : null}
        </div>
      ) : (
        <div className="ls-msg">
          {did === "" ? null : <p className="ln-faint ls-small">{did}</p>}
          {turn.answer === "" ? null : (
            <div className="ps-said" data-content>
              <Markdown source={turn.answer} headingBase={3} />
            </div>
          )}
          {turn.change === null ? null : <Change change={turn.change} files={files} busy={busy} onSay={onSay} />}
        </div>
      )}
    </>
  );
}

function Change({ change, files, busy, onSay }: { readonly change: ProjectChange; readonly files: WebFiles; readonly busy: boolean; readonly onSay: (yes: boolean, reason: string) => void }) {
  const id = useId();
  const [reason, setReason] = useState("");
  const { path, edits, why, said } = change;
  const before = files[path];
  const after = said === null ? withEdits(before, edits) : null;
  // While it waits, what it does to the file as it is now; once decided, what it was.
  const parts = after !== null ? [{ find: before ?? "", replace: after }] : edits;
  const lines = parts.flatMap((p) => lineDiff(p.find, p.replace));
  const count = (kind: "+" | "-") => lines.filter((l) => l.kind === kind && l.text !== "").length;
  const ready = !busy && reason.trim().length >= PROJECT_AGENT.reasonLeast;
  return (
    <section className={`ps-change${said === null ? "" : ` ps-${said}`}`} aria-label={`Change to ${path}`}>
      <p className="ps-file">
        <FileCode aria-hidden="true" />
        <b>{path}</b>
        <span className="ln-grow" />
        <span className="ps-plus" aria-label={`${plural(count("+"), "line")} more`}>+{count("+")}</span>
        <span className="ps-minus" aria-label={`${plural(count("-"), "line")} less`}>-{count("-")}</span>
      </p>
      <p data-content>{why}</p>
      <div className="ps-diff">
        {parts.map((p, i) => (
          <Diff key={i} before={p.find} after={p.replace} label={`What changes in ${path}`} />
        ))}
      </div>
      {said !== null ? (
        <p className="ps-verdict">
          {said === "accepted" ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
          <span data-content>
            <b>You said {said === "accepted" ? "yes" : "no"}</b>: {change.reason}
          </span>
        </p>
      ) : (
        <>
          {after === null ? <p className="ls-small">You have changed this part of the file since, so it does not fit any more. Reject it and ask again.</p> : null}
          <label htmlFor={`${id}-why`}>Yes or no, and why?</label>
          <input id={`${id}-why`} className="ln-input" value={reason} maxLength={PROJECT_AGENT.reasonLength} placeholder="One line in your own words" autoComplete="off" onChange={(event) => setReason(event.target.value)} />
          <div className="ps-acts">
            <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!ready || after === null} onClick={() => onSay(true, reason.trim())}>
              <Check aria-hidden="true" />
              Accept
            </button>
            <button type="button" className="ln-btn ln-btn-sm" disabled={!ready} onClick={() => onSay(false, reason.trim())}>
              <X aria-hidden="true" />
              Reject
            </button>
          </div>
        </>
      )}
    </section>
  );
}
