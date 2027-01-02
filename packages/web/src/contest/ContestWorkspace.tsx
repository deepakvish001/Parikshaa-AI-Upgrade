import { Suspense, useEffect, useId, useMemo, useRef, useState, type ComponentProps, type ComponentType, type FormEvent, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Camera, CircleAlert, CircleCheck, CircleX, CodeXml, Copy, FileText, Lock, Monitor, Play, Send, Smartphone, Sparkles, Timer, Wifi } from "lucide-react";
import { FirstTime, FocusBar, OfflineBanner, PaneHead, Panes, Seg, useMedia, usePanes } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog, TabPanel, Tabs } from "@parikshaa/brand/ui";
import { limitsFor, type CandidateCodeQuestion, type ProctoringPolicy } from "@parikshaa/core/browser";
import { ApiError, type RunOutcome } from "../api.ts";
import { diffOp, TimelineSender } from "../code-timeline.ts";
import { LANGUAGE_NAMES, memory, readCodeAnswer, splitStem, starterIn } from "../components/code-meta.ts";
import { PlainCode } from "../components/PlainCode.tsx";
import type { AttemptProblem, CandidateWarning, Clarification, ContestAttempt, ContestClient, ContestVerdict, OwnSubmission, PublicBoard, Verdict } from "./client.ts";
import { BoardView } from "./ContestBoard.tsx";
import { contestKey, useContest } from "./context.tsx";
import { ComputerOnly, LOBBY_MIN_WIDTH } from "./Lobby.tsx";
import { McqDock } from "./ContestMcqs.tsx"; // contest CB (MCQs)
import { AutoSubmitOverlay, CameraOffOverlay, EyeLostBanner, FullscreenOverlay, PausedOverlay, SecondScreenOverlay, ShareStoppedOverlay, TabSwitchDialog, WarningDialog } from "./overlays.tsx";
import { Badge, codeOf, count, cx } from "./parts.tsx";
import { PageCode } from "./PageCode.tsx";
import type { ProctorView } from "./proctor-seam.ts";
import { clockOf, leftInWords, timeOf, useServerNow } from "./time.ts";
import "./contest-workspace.css";

/**
 * L9, the live workspace (docs/learn/CONTEST.md §2.1 step 5, §3.1; mock `ContestLiveScreen`): opened like Learn's
 * problem workspace, full screen and watched. The focus bar holds the way out (which asks first), the contest's name
 * with the learner's rank or "Board frozen", the clock (amber under 15 minutes, red under 5), the panes' toggles, the
 * proctoring pill and Finish. Below, the problems, the statement (English or Hinglish) and the code, with Run and
 * Submit; under the code, the test case, the result, the learner's submissions, the board and the messages (the
 * invigilators' announcements and warnings, and questions to them). Sahayak is shown, locked, for the contest.
 *
 * Submit judges one submission at a time: the button waits ("Judging…") until the verdict comes, also when the judge
 * is busy and the submission waits in line (timed as when it was sent). A verdict tells only what the contest's
 * feedback allows: of a hidden test never its input, output, time or memory (§5.5).
 */

const loadEditor = () => import("../components/CodeEditor.tsx");
type EditorProps = ComponentProps<Awaited<ReturnType<typeof loadEditor>>["CodeEditor"]>;
/** Where the editor never comes, a plain text box: a lost download must not end the contest's page, and the camera and the share with it. */
const Plain = (props: EditorProps) => <PlainCode {...props} className="ct-plain" />;
const CodeEditor = lazy<ComponentType<EditorProps>>(() => loadEditor().then((m) => ({ default: m.CodeEditor })), Plain);

/**
 * Fetch the code editor ahead, from the lobby: at the start every learner opens the workspace at once, and nothing
 * then waits on a download. A failure here is left for the workspace's own load to retry.
 */
export function preloadEditor(): void {
  void loadEditor().catch(() => undefined);
}

type PaneId = "list" | "stmt" | "code" | "ai";
type DrawerTab = "testcase" | "result" | "submissions" | "board" | "messages";

export interface WorkspaceProps {
  readonly slug: string;
  /** The contest's client with this attempt's token and the tab's device id. */
  readonly client: ContestClient;
  readonly attempt: ContestAttempt;
  readonly policy: ProctoringPolicy;
  readonly proctor: ProctorView;
  /** Something else covers the page (another device took the contest): the workspace waits, inert. */
  readonly blocked: boolean;
  readonly onRefresh: () => void;
  readonly onAttemptError: (error: unknown) => void;
  readonly onLetter: (letter: string) => void;
  /** Leave for the contest's page (the proctoring has counted it first, ContestLive.tsx). */
  readonly onLeave: () => Promise<void> | void;
  readonly onFinished: () => void;
  /**
   * The exits from full screen reached the contest's limit, and ContestLive submits it: "busy" while it goes, "waiting"
   * while it waits for the network to try again. The workspace is covered meanwhile.
   */
  readonly autoSubmit?: "no" | "busy" | "waiting";
  /** Filled by the workspace: send the code's edits that wait, before an automatic submit. */
  readonly flushCode?: { current: (() => Promise<void>) | null };
}

/** A verdict as a learner reads it. */
export const VERDICT_WORD: Readonly<Record<Verdict, string>> = {
  pending: "Judging…",
  accepted: "Accepted",
  partial: "Partly correct",
  wrong_answer: "Wrong answer",
  time_limit: "Time limit exceeded",
  memory_limit: "Memory limit exceeded",
  runtime_error: "Runtime error",
  compile_error: "Compile error",
  judge_error: "Judge error: it is judged again, at no cost to you",
  samples_passed: "Passes the examples; the rest shows with the results",
};

const STATUS_WORD: Readonly<Record<string, string>> = { A: "accepted", W: "wrong answer", T: "time limit", M: "memory limit", R: "runtime error", E: "judge error" };

/** A verdict's line: "Wrong answer on test 23", "Accepted · 100 points". */
export function verdictLine(v: Pick<ContestVerdict, "verdict" | "firstFailed" | "score">): string {
  const word = VERDICT_WORD[v.verdict];
  if (v.firstFailed != null && v.verdict !== "accepted" && v.verdict !== "compile_error" && v.verdict !== "pending") return `${word} on test ${v.firstFailed}`;
  if (v.score != null && v.verdict !== "pending") return `${word} · ${v.score} points`;
  return word;
}

const toneOf = (v: Verdict): "tick" | "red" | "coin" | "plain" => (v === "accepted" ? "tick" : v === "pending" || v === "judge_error" || v === "samples_passed" ? "plain" : v === "partial" ? "coin" : "red");

/** A problem's name: its statement's first paragraph, as the exam writes it. */
export const titleOf = (problem: AttemptProblem): string => {
  const stem = problem.question?.stem ?? "";
  return splitStem(stem).title.trim() || `Problem ${problem.letter}`;
};

function bodyOf(stem: string, title: string): string {
  const split = splitStem(stem);
  return split.title.trim().toLowerCase() === title.trim().toLowerCase() ? split.body : stem;
}

interface Kept {
  readonly language: string;
  readonly source: string;
}

const keptKey = (attemptId: string, letter: string) => `parikshaa.contest.${attemptId}.code.${letter}`;

function loadKept(attemptId: string, letter: string, question: CandidateCodeQuestion, languages: readonly string[]): Kept {
  try {
    const kept = JSON.parse(localStorage.getItem(keptKey(attemptId, letter)) ?? "null") as Kept | null;
    if (kept !== null && typeof kept.source === "string" && languages.includes(kept.language)) return kept;
  } catch {
    // A fresh start.
  }
  const language = languages.includes(question.language) ? question.language : (languages[0] ?? question.language);
  return { language, source: starterIn(question, language) };
}

const hasKept = (attemptId: string, letter: string): boolean => {
  try {
    return localStorage.getItem(keptKey(attemptId, letter)) !== null;
  } catch {
    return false;
  }
};

function saveKept(attemptId: string, letter: string, kept: Kept): void {
  try {
    localStorage.setItem(keptKey(attemptId, letter), JSON.stringify(kept));
  } catch {
    // Full or private: the server's draft keeps it.
  }
}

const FIRST_KEY = "parikshaa.contest.workspace-seen";

/** A change this soon after a paste in the editor is the paste's (CodeAnswer's window). */
const PASTE_MS = 300;

/**
 * The code after the language changes: the new language's starter only where the learner has written nothing (the
 * editor empty, or the old language's starter as it was); anything they wrote stays, as in Learn and the exam.
 */
function switchedSource(question: CandidateCodeQuestion, code: Kept, language: string): string {
  const untouched = code.source.trim() === "" || code.source === starterIn(question, code.language);
  return untouched ? starterIn(question, language) : code.source;
}

/** Why Run or Submit was refused, in the learner's words. */
function refusalOf(error: unknown): string {
  const code = codeOf(error);
  if (code === null) return "No network: your code is saved on this device. Try again when the network is back.";
  return (
    {
      judging: "Your last submission is still being judged. One at a time.",
      judge_budget_spent: "This contest's judge time for you is used up. Ask the invigilator: they can add more.",
      contest_paused: "The contest is paused. Run and Submit wait until it resumes.",
      contest_not_started: "The contest has not started yet.",
      submit_limit: "No submissions left on this problem.",
      run_limit: "No runs left on this problem.",
      attempt_closed: "The contest has ended for you.",
      too_many_requests: "Too fast: wait a moment, then try again.",
    }[code] ?? (error instanceof ApiError && error.status === 429 ? "Too fast: wait a moment, then try again." : "That did not work. Try again in a moment.")
  );
}

export function ContestWorkspace({ slug, client, attempt, policy, proctor, blocked, onRefresh, onAttemptError, onLetter, onLeave, onFinished, autoSubmit = "no", flushCode }: WorkspaceProps) {
  const { site, theme } = useContest();
  const queryClient = useQueryClient();
  const narrow = useMedia(`(max-width: ${LOBBY_MIN_WIDTH - 1}px)`);
  const problems = attempt.problems.filter((p) => p.question?.kind === "code");
  const [letter, setLetterState] = useState(problems[0]?.letter ?? "A");
  const problem = problems.find((p) => p.letter === letter) ?? problems[0];
  const question = problem?.question as CandidateCodeQuestion | undefined;
  const languages = useMemo(() => (question === undefined ? [] : attempt.contest.languages.filter((l) => question.languages.includes(l))), [attempt.contest.languages, question]);
  const setLetter = (next: string) => {
    setLetterState(next);
    onLetter(next);
  };
  useEffect(() => onLetter(letter), []); // eslint-disable-line react-hooks/exhaustive-deps

  // --- code, kept on the device and as the server's draft -----------------------------------------------------------
  const [codes, setCodes] = useState<Readonly<Record<string, Kept>>>(() =>
    Object.fromEntries(problems.map((p) => [p.letter, loadKept(attempt.attemptId, p.letter, p.question as CandidateCodeQuestion, attempt.contest.languages.filter((l) => (p.question as CandidateCodeQuestion).languages.includes(l)))])),
  );
  // A device that took the contest over (or a cleared browser) starts from what the attempt holds.
  useEffect(() => {
    let gone = false;
    client.savedCode().then(
      (saved) => {
        if (gone) return;
        setCodes((was) => {
          const next = { ...was };
          for (const p of problems) {
            const q = p.question as CandidateCodeQuestion | null;
            if (q === null || hasKept(attempt.attemptId, p.letter)) continue;
            const found = saved.find((s) => s.questionId === q.id);
            if (found === undefined) continue;
            const read = readCodeAnswer(found.answer, q);
            if (attempt.contest.languages.includes(read.language)) next[p.letter] = read;
          }
          return next;
        });
      },
      () => undefined,
    );
    return () => {
      gone = true;
    };
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client]);
  const code = codes[letter] ?? (question === undefined ? { language: "python", source: "" } : loadKept(attempt.attemptId, letter, question, languages));
  const timeline = useMemo(() => new TimelineSender((questionId, ops) => client.timeline(questionId, ops)), [client]);
  const lastText = useRef<Record<string, string>>({});
  // When a paste last reached the editor: the change it makes is marked so, as the exam's editor does (CodeAnswer), so
  // the server never reads pasted text as typing faster than a person types (§6.2, typing_burst).
  const pastedAt = useRef(0);
  const draftTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const timer = setInterval(() => void timeline.flush(), 5000);
    if (flushCode !== undefined) flushCode.current = () => timeline.flush();
    return () => {
      clearInterval(timer);
      if (flushCode !== undefined) flushCode.current = null;
      void timeline.flush();
    };
  }, [timeline, flushCode]);
  const edit = (next: Kept) => {
    if (question === undefined) return;
    const before = lastText.current[letter] ?? code.source;
    const now = Date.now();
    const op = next.language !== code.language ? { t: now, at: 0, del: 0, ins: next.source, reset: true } : diffOp(before, next.source, now);
    if (op !== null) timeline.record(question.id, op.reset !== true && now - pastedAt.current < PASTE_MS ? { ...op, paste: true } : op);
    lastText.current[letter] = next.source;
    setCodes((was) => ({ ...was, [letter]: next }));
    saveKept(attempt.attemptId, letter, next);
    // Each problem's draft on its own timer, so moving to another problem does not drop this one's.
    const id = question.id;
    clearTimeout(draftTimers.current.get(id));
    draftTimers.current.set(id, setTimeout(() => void client.saveDraft(id, JSON.stringify(next)).catch(onAttemptError), 4000));
  };

  // --- what the server says ----------------------------------------------------------------------------------------
  const beat = proctor.beat;
  const now = useServerNow();
  const endsAt = Date.parse(beat?.endsAt ?? attempt.endsAt);
  const left = Math.max(0, (endsAt - now) / 1000);
  const paused = beat?.paused ?? attempt.paused;
  const submissions = useQuery({ queryKey: contestKey(site, "own-submissions", attempt.attemptId), queryFn: () => client.submissions(), refetchInterval: 30_000 });
  const [boardPage, setBoardPage] = useState(1);
  const board = useQuery({ queryKey: contestKey(site, "attempt-board", attempt.attemptId, boardPage, beat?.boardVersion ?? "0"), queryFn: () => client.attemptBoard(boardPage), placeholderData: keepPreviousData });
  const clarifications = useQuery({ queryKey: contestKey(site, "clarifications", attempt.attemptId, beat?.clarifications ?? 0), queryFn: () => client.clarifications(), placeholderData: keepPreviousData });
  const announcements = useQuery({ queryKey: contestKey(site, "announcements", attempt.attemptId, beat?.announcements ?? 0), queryFn: () => client.announcements(), placeholderData: keepPreviousData });
  const [acked, setAcked] = useState<ReadonlySet<string>>(new Set());
  const warnings = useMemo(() => {
    const all = new Map<string, CandidateWarning>();
    for (const w of [...attempt.warnings, ...(beat?.warnings ?? [])]) all.set(w.id, w);
    return [...all.values()];
  }, [attempt.warnings, beat?.warnings]);
  const unread = warnings.find((w) => w.ackedAt === null && !acked.has(w.id)) ?? null;
  const [acking, setAcking] = useState(false);
  const ack = async (warning: CandidateWarning) => {
    setAcking(true);
    try {
      await client.ackWarning(warning.id);
    } catch (error) {
      onAttemptError(error);
    }
    setAcked((was) => new Set([...was, warning.id]));
    setAcking(false);
  };

  // --- Run and Submit ----------------------------------------------------------------------------------------------
  const [tab, setTab] = useState<DrawerTab>("testcase");
  const [runs, setRuns] = useState<Readonly<Record<string, RunOutcome | null>>>({});
  const [running, setRunning] = useState(false);
  const [verdicts, setVerdicts] = useState<Readonly<Record<string, ContestVerdict>>>({});
  const [judging, setJudging] = useState<{ readonly letter: string; readonly id: string | null } | null>(null);
  const [actionProblem, setActionProblem] = useState<string | null>(null);
  const [inputs, setInputs] = useState<Readonly<Record<string, string>>>({});
  const [custom, setCustom] = useState(false);
  const stopped = paused || left <= 0 || !proctor.online;

  const run = async () => {
    if (question === undefined || running || stopped) return;
    setRunning(true);
    setActionProblem(null);
    setTab("result");
    try {
      const outcome = await client.run({ letter, language: code.language, source: code.source, ...(custom ? { input: inputs[letter] ?? "" } : {}) });
      setRuns((was) => ({ ...was, [letter]: outcome }));
    } catch (error) {
      onAttemptError(error);
      setActionProblem(refusalOf(error));
    }
    setRunning(false);
  };

  const submit = async () => {
    if (question === undefined || judging !== null || stopped) return;
    setJudging({ letter, id: null });
    setActionProblem(null);
    setTab("result");
    try {
      const verdict = await client.submit({ letter, language: code.language, source: code.source });
      setVerdicts((was) => ({ ...was, [verdict.letter]: verdict }));
      if (verdict.queued || verdict.verdict === "pending") setJudging({ letter: verdict.letter, id: verdict.submissionId });
      else setJudging(null);
      void submissions.refetch();
    } catch (error) {
      onAttemptError(error);
      setActionProblem(refusalOf(error));
      setJudging(null);
    }
  };

  // A submission waiting in line: ask after it until it is judged.
  useEffect(() => {
    if (judging?.id == null) return;
    const { letter: at, id } = judging;
    const timer = setInterval(() => {
      client.submissions(at).then((list) => {
        const found = list.find((s) => s.submissionId === id);
        if (found === undefined || found.verdict === "pending") return;
        setVerdicts((was) => {
          const before = was[at];
          return { ...was, [at]: { ...found, queued: false, submitsLeft: before?.submitsLeft ?? 0 } as ContestVerdict };
        });
        setJudging(null);
        void submissions.refetch();
      }, onAttemptError);
    }, 4000);
    return () => clearInterval(timer);
    // While this one waits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [judging?.id]);

  // --- finishing ---------------------------------------------------------------------------------------------------
  const [finishing, setFinishing] = useState<"no" | "ask" | "busy" | "failed">("no");
  const [leaving, setLeaving] = useState<"no" | "ask" | "busy">("no");
  const finish = async () => {
    setFinishing("busy");
    await timeline.flush();
    // The server refuses events on a submitted attempt: what waits goes first.
    await proctor.flush();
    try {
      await client.finish();
      onFinished();
    } catch (error) {
      onAttemptError(error);
      if (codeOf(error) === "attempt_closed") onFinished();
      else setFinishing("failed");
    }
  };
  // The automatic submit at the limit is ContestLive's (it also runs in the lobby, after a reload).
  const limit = policy.fullscreen?.autoSubmitAfter ?? null;
  const leave = async () => {
    setLeaving("busy");
    await timeline.flush();
    await onLeave();
    setLeaving("no");
  };

  // Back, while the contest runs, asks as Leave does: the page stays until the learner says so (§6.3).
  useEffect(() => {
    const here = window.location.href;
    window.history.pushState(window.history.state, "", here);
    const onPop = () => {
      window.history.pushState(window.history.state, "", here);
      setLeaving((was) => (was === "no" ? "ask" : was));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const timeUp = left <= 0;
  useEffect(() => {
    if (timeUp) {
      void timeline.flush();
      onRefresh();
    }
  }, [timeUp, timeline, onRefresh]);

  // --- what covers the page ------------------------------------------------------------------------------------------
  const [fullscreenRefused, setFullscreenRefused] = useState(false);
  const [reshareRefused, setReshareRefused] = useState(false);
  const [cameraRefused, setCameraRefused] = useState(false);
  const outOfFullscreen = policy.fullscreen?.enforce === true && !proctor.fullscreen;
  // A classroom's limit of tabs left: after each one, how many are left before the contest is submitted.
  const tabLimit = policy.tabSwitchAutoSubmitAfter ?? null;
  const tabs = proctor.tabSwitches ?? 0;
  const [tabsSeen, setTabsSeen] = useState(tabs);
  const tabWarning = tabLimit !== null && tabs > tabsSeen && tabs < tabLimit;
  const overlay: ReactNode =
    blocked ? null
    : autoSubmit !== "no" ? <AutoSubmitOverlay waiting={autoSubmit === "waiting"} reason={tabLimit !== null && tabs >= tabLimit ? "tabs" : "fullscreen"} />
    : paused ? <PausedOverlay />
    : outOfFullscreen ? (
      <FullscreenOverlay
        exits={proctor.exits}
        limit={limit}
        refused={fullscreenRefused}
        onReturn={() => void proctor.enterFullscreen().then((ok) => setFullscreenRefused(!ok))}
      />
    )
    : proctor.screenShare === "off" ? <ShareStoppedOverlay refused={reshareRefused} onReshare={() => void proctor.reshare().then((ok) => setReshareRefused(!ok))} />
    : proctor.camera === "off" ? <CameraOffOverlay refused={cameraRefused} onRetry={() => void proctor.restartCamera().then((ok) => setCameraRefused(!ok))} />
    : policy.singleScreen === "require" && proctor.secondScreen ? <SecondScreenOverlay />
    : tabWarning ? <TabSwitchDialog n={tabs} limit={tabLimit} onAck={() => setTabsSeen(tabs)} />
    : unread !== null ? <WarningDialog warning={unread} busy={acking} onAck={() => void ack(unread)} />
    : null;
  const covered = blocked || overlay !== null || finishing !== "no" || leaving !== "no" || timeUp;

  // --- panes ---------------------------------------------------------------------------------------------------------
  const { open, toggle } = usePanes<PaneId>({ list: true, stmt: true, code: true, ai: false });
  const [textLang, setTextLang] = useState<"en" | "hiLatn">("en");
  const [firstTime, setFirstTime] = useState(() => {
    try {
      return localStorage.getItem(FIRST_KEY) === null;
    } catch {
      return false;
    }
  });
  const closeFirst = () => {
    setFirstTime(false);
    try {
      localStorage.setItem(FIRST_KEY, "1");
    } catch {
      // Shown again next time.
    }
  };

  if (narrow) return <ComputerOnly />;

  const own = submissions.data ?? [];
  const standing = board.data?.mine ?? null;
  const sub = board.data?.frozen === true ? "Board frozen" : standing === null ? `${attempt.contest.scoring === "icpc" ? "ICPC" : "IOI"} scoring` : `Rank ${count(standing.rank)} / ${count(board.data?.total ?? 0)} · ${attempt.contest.scoring === "icpc" ? `${standing.solved} solved` : `${standing.score ?? 0} pts`}`;
  const verdict = verdicts[letter];
  const ownHere = own.filter((s) => s.letter === letter);
  const submitsLeft = verdict?.submitsLeft ?? problem?.submitsLeft ?? attempt.contest.maxSubmitsPerProblem;
  const paneDefs = [
    { id: "list" as const, label: "Problems", icon: <FileText aria-hidden="true" /> },
    { id: "stmt" as const, label: "Statement", icon: <BookOpen aria-hidden="true" /> },
    { id: "code" as const, label: "Code", icon: <CodeXml aria-hidden="true" /> },
    { id: "ai" as const, label: "Sahayak", icon: <Sparkles aria-hidden="true" />, tone: "ai" as const },
  ];

  return (
    <>
      <div className={cx("ct-ws", outOfFullscreen && "ct-ws-blur")} inert={covered || undefined}>
        <FocusBar
          back={{ href: `/practice/${site}/contest/${slug}`, label: "Leave the contest", onNavigate: (event) => {
            event.preventDefault();
            setLeaving("ask");
          } }}
          title={attempt.contest.title}
          sub={sub}
          center={<Clock left={left} />}
          right={
            <>
              <span className="ct-pane-toggles" role="group" aria-label="Panes">
                {paneDefs.map((pane) => (
                  <button key={pane.id} type="button" className={cx("ct-icon-btn", open[pane.id] && "ct-on")} aria-pressed={open[pane.id]} aria-label={pane.label} title={pane.label} onClick={() => toggle(pane.id)}>
                    {pane.icon}
                  </button>
                ))}
              </span>
              <ProctorPill proctor={proctor} policy={policy} eye={beat?.eye?.state ?? attempt.eye?.state ?? null} />
              <button type="button" className="ct-btn ct-btn-sm" onClick={() => setFinishing("ask")}>
                Finish
              </button>
            </>
          }
        />
        {proctor.online ? null : <OfflineBanner title="No network.">Your code is saved on this device. Run and Submit wait for the network; the clock keeps running.</OfflineBanner>}
        {policy.thirdEye != null && (beat?.eye?.state ?? attempt.eye?.state) === "lost" ? <EyeLostBanner lastPhotoAgo={agoOf(beat?.eye?.lastPhotoAt ?? attempt.eye?.lastPhotoAt ?? null, now)} /> : null}
        {firstTime ? (
          <FirstTime
            floating
            label="First visit"
            title="The contest's workspace"
            steps={["Pick a problem on the left; its statement opens beside the code.", "Run tries your code on the examples or your own input. Submit judges it: one at a time.", "The pill at the top shows what is watched. Stay in full screen until you finish."]}
            onClose={closeFirst}
            skip={{ label: "Got it", onSelect: closeFirst }}
          />
        ) : null}
        <Panes
          className="ct-panes"
          open={open}
          toggle={toggle}
          tabsLabel="Panes"
          panes={[
            {
              ...paneDefs[0]!,
              weight: 0.16,
              min: 210,
              content: (
                <>
                  <PaneHead onClose={() => toggle("list")} closeLabel="Hide the problems">
                    <h2 className="ct-pane-title">Problems</h2>
                  </PaneHead>
                  <ProblemList problems={problems} letter={letter} own={own} onPick={setLetter} />
                  <TopNow board={board.data ?? null} />
                </>
              ),
            },
            {
              ...paneDefs[1]!,
              weight: 0.32,
              min: 280,
              content: (
                <>
                  <PaneHead onClose={() => toggle("stmt")} closeLabel="Hide the statement">
                    <h2 className="ct-pane-title" data-content>
                      {problem === undefined ? "Statement" : `${problem.letter}. ${titleOf(problem)}`}
                    </h2>
                  </PaneHead>
                  {problem === undefined || question === undefined ? (
                    <p className="ct-pad ct-muted">No problems in this contest.</p>
                  ) : outOfFullscreen ? (
                    <p className="ct-pad ct-muted">The statement is hidden while you are out of full screen.</p>
                  ) : (
                    <Statement problem={problem} question={question} language={code.language} textLang={textLang} onTextLang={setTextLang} onCopy={proctor.allowPaste} />
                  )}
                </>
              ),
            },
            {
              ...paneDefs[2]!,
              weight: 0.52,
              min: 360,
              content: (
                <div className="ct-code">
                  <PaneHead onClose={() => toggle("code")} closeLabel="Hide the code">
                    <span className="ct-file-tab">
                      <CodeXml aria-hidden="true" />
                      {letter}.{extOf(code.language)}
                    </span>
                    <label className="ct-lang">
                      <span className="ct-sr">Language</span>
                      <select value={code.language} onChange={(e) => question !== undefined && edit({ language: e.target.value, source: switchedSource(question, code, e.target.value) })}>
                        {languages.map((l) => (
                          <option key={l} value={l}>
                            {LANGUAGE_NAMES[l] ?? l}
                          </option>
                        ))}
                      </select>
                    </label>
                  </PaneHead>
                  <div className="ct-editor" data-content onPasteCapture={() => (pastedAt.current = Date.now())}>
                    <Suspense fallback={<p className="ct-pad ct-muted">Loading the editor…</p>}>
                      <CodeEditor
                        value={code.source}
                        language={code.language}
                        label={`Code for problem ${letter}`}
                        disabled={question === undefined || left <= 0}
                        onChange={(source) => edit({ language: code.language, source })}
                        dark={theme === "dark"}
                        onRunShortcut={() => void run()}
                        onSubmitShortcut={() => void submit()}
                      />
                    </Suspense>
                  </div>
                  <div className="ct-statusbar">
                    {judging !== null ? (
                      <span className="ct-inline" role="status">
                        Judging{judging.letter === letter ? "" : ` ${judging.letter}`}…{verdicts[judging.letter]?.queued === true ? " The judge is busy: it waits in line, timed as when you sent it." : ""}
                      </span>
                    ) : verdict !== undefined ? (
                      <span className={cx("ct-inline", `ct-t-${toneOf(verdict.verdict)}`)} role="status">
                        {verdict.verdict === "accepted" || verdict.verdict === "samples_passed" ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                        {verdictLine(verdict)}
                        {verdict.penaltyMinutes != null && verdict.penaltyMinutes > 0 ? ` · +${verdict.penaltyMinutes} min` : ""}
                      </span>
                    ) : (
                      <span className="ct-small ct-muted">{`${submitsLeft} submission${submitsLeft === 1 ? "" : "s"} left`}</span>
                    )}
                    <span className="ct-grow" />
                    <button type="button" className="ct-btn ct-btn-sm" disabled={running || stopped || question === undefined} onClick={() => void run()} aria-keyshortcuts="Control+Enter">
                      <Play aria-hidden="true" />
                      {running ? "Running…" : "Run"}
                    </button>
                    <button type="button" className="ct-btn ct-btn-sm ct-btn-go" disabled={judging !== null || stopped || submitsLeft <= 0 || question === undefined} onClick={() => void submit()} aria-keyshortcuts="Control+'">
                      <Send aria-hidden="true" />
                      {judging !== null ? "Judging…" : "Submit"}
                    </button>
                  </div>
                  {actionProblem === null ? null : (
                    <p className="ct-field-error ct-pad" role="alert">
                      <CircleAlert aria-hidden="true" />
                      {actionProblem}
                    </p>
                  )}
                  <Drawer
                    tab={tab}
                    onTab={setTab}
                    letter={letter}
                    question={question}
                    custom={custom}
                    onCustom={setCustom}
                    input={inputs[letter] ?? ""}
                    onInput={(text) => setInputs((was) => ({ ...was, [letter]: text }))}
                    run={runs[letter] ?? null}
                    running={running}
                    verdict={verdict ?? null}
                    judging={judging?.letter === letter}
                    own={ownHere}
                    board={board.data ?? null}
                    onBoardPage={setBoardPage}
                    boardFailed={board.isError}
                    warnings={warnings}
                    announcements={announcements.data ?? []}
                    clarifications={clarifications.data ?? []}
                    letters={problems.map((p) => p.letter)}
                    client={client}
                    onAsked={() => void queryClient.invalidateQueries({ queryKey: contestKey(site, "clarifications", attempt.attemptId) })}
                    onAttemptError={onAttemptError}
                  />
                </div>
              ),
            },
            {
              ...paneDefs[3]!,
              weight: 0.3,
              min: 300,
              content: (
                <>
                  <PaneHead onClose={() => toggle("ai")} closeLabel="Hide Sahayak">
                    <h2 className="ct-pane-title">Sahayak</h2>
                  </PaneHead>
                  <div className="ct-locked">
                    <Lock aria-hidden="true" />
                    <p>
                      <b>Off in a contest.</b> Sahayak opens again for review when the contest ends.
                    </p>
                  </div>
                </>
              ),
            },
          ]}
        />
        <McqDock client={client} attemptId={attempt.attemptId} hidden={outOfFullscreen} alone={problems.length === 0} /> {/* contest CB (MCQs) */}
        <PageCode mark={attempt.mark} />
      </div>
      {overlay}
      {autoSubmit !== "no" ? null : timeUp ? (
        <Dialog label="Time is up" onClose={onFinished} dismissable={false} className="ct-dialog">
          <h2 className="ct-card-title">Time is up</h2>
          <p>The contest has ended for you. Your last submission on each problem stands.</p>
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn ct-btn-pri" onClick={onFinished}>
              See your result
            </button>
          </div>
        </Dialog>
      ) : finishing === "ask" || finishing === "busy" || finishing === "failed" ? (
        <Dialog label="Finish the contest?" onClose={() => setFinishing("no")} dismissable={finishing !== "busy"} className="ct-dialog">
          <h2 className="ct-card-title">Finish the contest?</h2>
          <p>
            Your last submission on each problem stands. Code you have not submitted is not judged. You cannot come back to
            it: {clockOf(left)} would be left unused.
          </p>
          {finishing === "failed" ? (
            <p className="ct-field-error" role="alert">
              <CircleAlert aria-hidden="true" />
              Finishing did not reach Parikshaa. Your work is safe; try again.
            </p>
          ) : null}
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn" disabled={finishing === "busy"} onClick={() => setFinishing("no")}>
              Keep going
            </button>
            <button type="button" className="ct-btn ct-btn-danger" disabled={finishing === "busy"} onClick={() => void finish()}>
              Finish now
            </button>
          </div>
        </Dialog>
      ) : leaving !== "no" ? (
        <Dialog label="Leave the contest?" onClose={() => setLeaving("no")} dismissable={leaving !== "busy"} className="ct-dialog">
          <h2 className="ct-card-title">Leave the contest?</h2>
          <p>
            The clock keeps running while you are away.
            {policy.fullscreen?.enforce === true && !outOfFullscreen ? " Leaving counts as an exit from full screen, and is recorded." : ""} You can come back while it
            runs.
          </p>
          {limit !== null && policy.fullscreen?.enforce === true && !outOfFullscreen && proctor.exits >= limit - 1 ? (
            <p className="ct-t-red">
              <b>Leaving now submits your contest:</b> it would be exit {limit} of {limit}.
            </p>
          ) : null}
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn ct-btn-pri" disabled={leaving === "busy"} onClick={() => setLeaving("no")}>
              Stay
            </button>
            <button type="button" className="ct-btn" disabled={leaving === "busy"} onClick={() => void leave()}>
              {leaving === "busy" ? "Leaving…" : "Leave"}
            </button>
          </div>
        </Dialog>
      ) : null}
    </>
  );
}

const extOf = (language: string): string => ({ python: "py", cpp: "cpp", c: "c", java: "java", javascript: "js" })[language] ?? "txt";

function agoOf(at: string | null, now: number): string | null {
  if (at === null) return null;
  const s = Math.max(0, Math.round((now - Date.parse(at)) / 1000));
  return s < 90 ? `${s} s` : `${Math.round(s / 60)} min`;
}

function Clock({ left }: { readonly left: number }) {
  const tone = left < 5 * 60 ? "ct-timer-red" : left < 15 * 60 ? "ct-timer-warn" : "";
  // Announced each five minutes at most, and every minute in the last five: never every second.
  const said = left < 5 * 60 ? Math.ceil(left / 60) : Math.ceil(left / 300) * 5;
  return (
    <span className={cx("ct-timer ct-timer-big", tone)}>
      <Timer aria-hidden="true" />
      <span aria-hidden="true">{clockOf(left)}</span>
      <span className="ct-sr" role="timer" aria-live="polite" key={said}>
        {leftInWords(left)}
      </span>
    </span>
  );
}

/** What is watched, and whether it is working: camera, screen, phone, network (§3.1 L9). */
function ProctorPill({ proctor, policy, eye }: { readonly proctor: ProctorView; readonly policy: ProctoringPolicy; readonly eye: string | null }) {
  const parts: { key: string; icon: ReactNode; ok: boolean; said: string }[] = [];
  if (proctor.camera !== "not_needed") parts.push({ key: "camera", icon: <Camera aria-hidden="true" />, ok: proctor.camera === "on", said: proctor.camera === "on" ? "camera on" : "camera off" });
  if (proctor.screenShare !== "not_needed") parts.push({ key: "screen", icon: <Monitor aria-hidden="true" />, ok: proctor.screenShare === "on", said: proctor.screenShare === "on" ? "screen shared" : "screen not shared" });
  if (policy.thirdEye != null) parts.push({ key: "phone", icon: <Smartphone aria-hidden="true" />, ok: eye === "paired", said: eye === "paired" ? "phone connected" : "phone not connected" });
  parts.push({ key: "net", icon: <Wifi aria-hidden="true" />, ok: proctor.online, said: proctor.online ? "online" : "offline" });
  return (
    <span className="ct-pill" role="status" aria-label={`Proctoring: ${parts.map((p) => p.said).join(", ")}`}>
      {parts.map((p) => (
        <span key={p.key} className={cx("ct-pill-part", p.ok ? "ct-ok" : "ct-bad")} title={p.said}>
          {p.icon}
        </span>
      ))}
    </span>
  );
}

function ProblemList({ problems, letter, own, onPick }: { readonly problems: readonly AttemptProblem[]; readonly letter: string; readonly own: readonly OwnSubmission[]; readonly onPick: (letter: string) => void }) {
  return (
    <ul className="ct-probs" aria-label="Problems">
      {problems.map((p) => {
        const mine = own.filter((s) => s.letter === p.letter && !s.voided);
        const solved = mine.some((s) => s.verdict === "accepted");
        const wrong = mine.filter((s) => ["wrong_answer", "time_limit", "memory_limit", "runtime_error"].includes(s.verdict)).length;
        const pending = mine.some((s) => s.verdict === "pending");
        const state = solved ? "ac" : pending ? "pending" : wrong > 0 ? "wa" : "";
        return (
          <li key={p.letter}>
            <button type="button" className={cx("ct-prob", p.letter === letter && "ct-on")} aria-current={p.letter === letter ? "true" : undefined} onClick={() => onPick(p.letter)}>
              <span className={cx("ct-prob-id", state && `ct-prob-${state}`)} aria-hidden="true">
                {solved ? <CircleCheck /> : p.letter}
              </span>
              <span className="ct-grow">
                <b className="ct-ellipsis" data-content>
                  {p.letter}. {titleOf(p)}
                </b>
                <span className="ct-small ct-muted">
                  {p.points} pts
                  {solved ? " · solved" : pending ? " · judging" : wrong > 0 ? ` · ${wrong} wrong` : ""}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function TopNow({ board }: { readonly board: PublicBoard | null }) {
  if (board === null || board.rows.length === 0) return null;
  const top = board.rows.slice(0, 3);
  const mine = board.mine;
  return (
    <section className="ct-top-now" aria-labelledby="ct-top-now-h">
      <h3 className="ct-eyebrow" id="ct-top-now-h">
        Top now{board.frozen ? " (frozen)" : ""}
      </h3>
      <ol>
        {top.map((row, i) => (
          <li key={`${row.rank}-${i}`} className={cx(row.me && "ct-me")}>
            <span className="ct-num ct-muted">{row.rank}</span>
            <span className="ct-grow" data-content>
              {row.displayName}
            </span>
            <span className="ct-num">{board.scoring === "icpc" ? row.solved : (row.score ?? 0)}</span>
          </li>
        ))}
        {mine !== null && !top.some((r) => r.me) ? (
          <li className="ct-me">
            <span className="ct-num ct-muted">{mine.rank}</span>
            <span className="ct-grow">You</span>
            <span className="ct-num">{board.scoring === "icpc" ? mine.solved : (mine.score ?? 0)}</span>
          </li>
        ) : null}
      </ol>
    </section>
  );
}

function Statement({
  problem,
  question,
  language,
  textLang,
  onTextLang,
  onCopy,
}: {
  readonly problem: AttemptProblem;
  readonly question: CandidateCodeQuestion;
  readonly language: string;
  readonly textLang: "en" | "hiLatn";
  readonly onTextLang: (lang: "en" | "hiLatn") => void;
  readonly onCopy: (text: string) => void;
}) {
  const h = textLang === "hiLatn" ? problem.hinglish : null;
  const title = titleOf(problem);
  const limits = limitsFor(question.limits, language);
  const parts: readonly [string, string | null][] = [
    ["Input", h?.inputFormat ?? question.inputFormat],
    ["Output", h?.outputFormat ?? question.outputFormat],
    ["Constraints", h?.constraints ?? question.constraints],
  ];
  return (
    <div className="ct-stmt">
      <div className="ct-stmt-bar">
        {problem.hinglish === null ? null : (
          <Seg
            label="Statement language"
            value={textLang}
            onChange={onTextLang}
            items={[
              { id: "en", label: "English" },
              { id: "hiLatn", label: "Hinglish" },
            ]}
          />
        )}
        <span className="ct-small ct-muted">
          {problem.points} pts
          {limits.timeMs === undefined ? "" : ` · time ${limits.timeMs >= 1000 ? `${limits.timeMs / 1000} s` : `${limits.timeMs} ms`} (${LANGUAGE_NAMES[language] ?? language})`}
          {limits.memoryMb === undefined ? "" : ` · memory ${limits.memoryMb} MB`}
        </span>
      </div>
      <div className="ct-md" data-content lang={textLang === "hiLatn" ? "hi-Latn" : "en"}>
        <Markdown source={bodyOf(h?.stem ?? question.stem, title)} />
      </div>
      {parts.map(([label, text]) =>
        text === null || text.trim() === "" ? null : (
          <section key={label} className="ct-part">
            <h3 className="ct-sub">{label}</h3>
            <div className="ct-md" data-content>
              <Markdown source={text} />
            </div>
          </section>
        ),
      )}
      {problem.groups.length === 0 ? null : (
        <section className="ct-part">
          <h3 className="ct-sub">Subtasks</h3>
          <ul className="ct-groups">
            {problem.groups.map((g) => (
              <li key={g.label}>
                <span data-content>{g.label}</span> <b>{g.points} pts</b>
              </li>
            ))}
          </ul>
        </section>
      )}
      {question.samples.map((sample, i) => {
        const why = h?.sampleExplanations[i] ?? sample.explanation;
        return (
          <section key={i} className="ct-part">
            <h3 className="ct-sub">Example {i + 1}</h3>
            <div className="ct-sample">
              <div>
                <span className="ct-small ct-muted">Input</span>
                <CopyButton text={sample.input} label={`Copy example ${i + 1}'s input`} onCopy={onCopy} />
                <pre tabIndex={0} data-content>
                  {sample.input}
                </pre>
              </div>
              <div>
                <span className="ct-small ct-muted">Output</span>
                <pre tabIndex={0} data-content>
                  {sample.output}
                </pre>
              </div>
            </div>
            {why === null || why.trim() === "" ? null : (
              <div className="ct-md ct-small" data-content>
                <Markdown source={why} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** An example's input, copied by the page itself: pasting it into the custom input is not a paste from outside. */
function CopyButton({ text, label, onCopy }: { readonly text: string; readonly label: string; readonly onCopy: (text: string) => void }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="ct-btn ct-btn-ghost ct-btn-xs"
      aria-label={label}
      title={label}
      onClick={() => {
        onCopy(text);
        void navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
    >
      <Copy aria-hidden="true" />
      {done ? "Copied" : "Copy"}
    </button>
  );
}

interface DrawerProps {
  readonly tab: DrawerTab;
  readonly onTab: (tab: DrawerTab) => void;
  readonly letter: string;
  readonly question: CandidateCodeQuestion | undefined;
  readonly custom: boolean;
  readonly onCustom: (custom: boolean) => void;
  readonly input: string;
  readonly onInput: (text: string) => void;
  readonly run: RunOutcome | null;
  readonly running: boolean;
  readonly verdict: ContestVerdict | null;
  readonly judging: boolean;
  readonly own: readonly OwnSubmission[];
  readonly board: PublicBoard | null;
  readonly onBoardPage: (page: number) => void;
  readonly boardFailed: boolean;
  readonly warnings: readonly CandidateWarning[];
  readonly announcements: readonly { readonly id: string; readonly message: string; readonly at: string }[];
  readonly clarifications: readonly Clarification[];
  readonly letters: readonly string[];
  readonly client: ContestClient;
  readonly onAsked: () => void;
  readonly onAttemptError: (error: unknown) => void;
}

function Drawer(props: DrawerProps) {
  const id = useId();
  const messages = props.warnings.length + props.announcements.length + props.clarifications.filter((c) => c.answer !== null).length;
  return (
    <div className="ct-drawer">
      <Tabs
        label="Below the code"
        idBase={id}
        value={props.tab}
        onChange={props.onTab}
        items={[
          { id: "testcase", label: "Test case" },
          { id: "result", label: "Result" },
          { id: "submissions", label: `Submissions, ${props.own.length}` },
          { id: "board", label: "Board" },
          { id: "messages", label: messages === 0 ? "Messages" : `Messages, ${messages}` },
        ]}
      />
      <TabPanel idBase={id} id="testcase" value={props.tab}>
        <div className="ct-pad ct-stack">
          <label className="ct-check">
            <input type="checkbox" checked={props.custom} onChange={(e) => props.onCustom(e.target.checked)} />
            <span>Run on my own input, instead of the examples</span>
          </label>
          {props.custom ? (
            <label className="ct-field">
              <span>Your input</span>
              <textarea className="ct-mono" rows={5} value={props.input} onChange={(e) => props.onInput(e.target.value)} data-content />
            </label>
          ) : (
            <p className="ct-small ct-muted">Run tries the {props.question?.samples.length ?? 0} examples. Nothing is recorded as an answer.</p>
          )}
        </div>
      </TabPanel>
      <TabPanel idBase={id} id="result" value={props.tab}>
        <div className="ct-pad">
          <ResultView run={props.run} running={props.running} verdict={props.verdict} judging={props.judging} />
        </div>
      </TabPanel>
      <TabPanel idBase={id} id="submissions" value={props.tab}>
        <div className="ct-pad">
          {props.own.length === 0 ? (
            <p className="ct-muted">No submissions on {props.letter} yet.</p>
          ) : (
            <table className="ct-table ct-table-sm">
              <caption className="ct-sr">Your submissions on {props.letter}</caption>
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">Language</th>
                  <th scope="col">Verdict</th>
                </tr>
              </thead>
              <tbody>
                {props.own.map((s) => (
                  <tr key={s.submissionId}>
                    <td>{timeOf(s.at)}</td>
                    <td>{LANGUAGE_NAMES[s.language] ?? s.language}</td>
                    <td className={`ct-t-${toneOf(s.verdict)}`}>
                      {verdictLine(s)}
                      {s.voided ? " · voided" : ""}
                      {s.afterEnd ? " · after the end" : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </TabPanel>
      <TabPanel idBase={id} id="board" value={props.tab}>
        <div className="ct-pad">
          {props.board === null ? <p className="ct-muted">{props.boardFailed ? "The board could not be loaded. It tries again on its own." : "Loading the board…"}</p> : <BoardView board={props.board} onPage={props.onBoardPage} caption="Scoreboard" />}
        </div>
      </TabPanel>
      <TabPanel idBase={id} id="messages" value={props.tab}>
        <div className="ct-pad ct-stack">
          <Messages {...props} />
        </div>
      </TabPanel>
    </div>
  );
}

function ResultView({ run, running, verdict, judging }: { readonly run: RunOutcome | null; readonly running: boolean; readonly verdict: ContestVerdict | null; readonly judging: boolean }) {
  return (
    <div className="ct-stack">
      {judging ? (
        <p role="status">
          <b>Judging…</b> {verdict?.queued === true ? "The judge is busy: your submission waits in line, timed as when you sent it." : ""}
        </p>
      ) : verdict === null ? null : (
        <section aria-label="Last submission" className="ct-verdict">
          <p className={`ct-verdict-line ct-t-${toneOf(verdict.verdict)}`}>
            <b>{verdictLine(verdict)}</b>
            {verdict.passed != null && verdict.total != null ? ` · ${verdict.passed} of ${verdict.total} tests passed` : ""}
          </p>
          {verdict.statuses === undefined || verdict.statuses === "" ? null : (
            <p className="ct-statuses" aria-label={`Each test: ${[...verdict.statuses].map((c, i) => `${i + 1} ${STATUS_WORD[c] ?? c}`).join(", ")}`}>
              {[...verdict.statuses].map((c, i) => (
                <span key={i} className={cx("ct-status", c === "A" ? "ct-ok" : "ct-bad")} aria-hidden="true">
                  {c}
                </span>
              ))}
            </p>
          )}
          {verdict.groups === undefined ? null : (
            <ul className="ct-groups">
              {verdict.groups.map((g) => (
                <li key={g.label}>
                  {g.passed ? <CircleCheck aria-hidden="true" className="ct-t-tick" /> : <CircleX aria-hidden="true" className="ct-t-red" />}
                  <span data-content>{g.label}</span> {g.earned} / {g.points} pts
                </li>
              ))}
            </ul>
          )}
          <p className="ct-small ct-muted">
            {verdict.maxTimeBucket == null ? "" : `Slowest test about ${verdict.maxTimeBucket}–${verdict.maxTimeBucket + 99} ms. `}
            {verdict.maxMemoryBucket == null ? "" : `Most memory about ${verdict.maxMemoryBucket}–${verdict.maxMemoryBucket + 3} MB. `}
            {`${verdict.submitsLeft} submission${verdict.submitsLeft === 1 ? "" : "s"} left on this problem.`}
          </p>
          {verdict.compileOutput == null || verdict.compileOutput === "" ? null : (
            <pre className="ct-out" tabIndex={0} data-content>
              {verdict.compileOutput}
            </pre>
          )}
          {verdict.samples === undefined || verdict.samples.length === 0 ? null : (
            <ul className="ct-cases-run">
              {verdict.samples.map((s) => (
                <li key={s.number}>
                  <b>Example test {s.number}</b>: {s.status.replace(/_/g, " ")}
                  {s.timeMs === null ? "" : ` · ${s.timeMs} ms`}
                  {s.memoryKb === null ? "" : ` · ${memory(s.memoryKb)}`}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      {running ? <p role="status">Running…</p> : run === null ? (verdict === null && !judging ? <p className="ct-muted">Run or Submit, and what happened shows here.</p> : null) : <RunView run={run} />}
    </div>
  );
}

function RunView({ run }: { readonly run: RunOutcome }) {
  if (!run.compiled)
    return (
      <section aria-label="Run" className="ct-stack">
        <p className="ct-t-red">
          <b>Did not compile</b>
        </p>
        <pre className="ct-out" tabIndex={0} data-content>
          {run.compileOutput}
        </pre>
      </section>
    );
  return (
    <section aria-label="Run" className="ct-stack">
      {run.results.map((r, i) => {
        const ok = r.expectedOutput === null ? r.status === "passed" || r.status === "ok" : r.status === "passed";
        return (
          <div key={i} className="ct-run">
            <p className={ok ? "ct-t-tick" : "ct-t-red"}>
              <b>{r.expectedOutput === null ? "Your input" : `Example ${i + 1}`}</b>: {r.status.replace(/_/g, " ")} · {r.timeMs} ms
              {r.memoryKb == null ? "" : ` · ${memory(r.memoryKb)}`}
            </p>
            <div className="ct-sample">
              <div>
                <span className="ct-small ct-muted">Your output</span>
                <pre tabIndex={0} data-content>
                  {r.stdout === "" ? "(nothing)" : r.stdout}
                </pre>
              </div>
              {r.expectedOutput === null ? null : (
                <div>
                  <span className="ct-small ct-muted">Expected</span>
                  <pre tabIndex={0} data-content>
                    {r.expectedOutput}
                  </pre>
                </div>
              )}
            </div>
            {r.stderr === "" ? null : (
              <pre className="ct-out" tabIndex={0} data-content>
                {r.stderr}
              </pre>
            )}
          </div>
        );
      })}
    </section>
  );
}

function Messages({ warnings, announcements, clarifications, letters, client, onAsked, onAttemptError, letter }: DrawerProps) {
  const id = useId();
  const [about, setAbout] = useState<string>(letter);
  const [question, setQuestion] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const ask = async (event: FormEvent) => {
    event.preventDefault();
    if (question.trim() === "" || state === "busy") return;
    setState("busy");
    try {
      await client.ask({ letter: about === "" ? null : about, question: question.trim() });
      setQuestion("");
      setState("sent");
      onAsked();
    } catch (error) {
      onAttemptError(error);
      setState("failed");
    }
  };
  const feed = [
    ...announcements.map((a) => ({ key: `a-${a.id}`, at: a.at, node: <><Badge tone="pen">Announcement</Badge> <span data-content>{a.message}</span></> })),
    ...warnings.map((w) => ({ key: `w-${w.id}`, at: w.sentAt, node: <><Badge tone="coin">To you</Badge> <span data-content>{w.message}</span></> })),
    ...clarifications.map((c) => ({
      key: `c-${c.id}`,
      at: c.answeredAt ?? c.askedAt ?? "",
      node: (
        <>
          <Badge tone={c.toAll ? "pen" : "plain"}>{c.toAll ? "Answer to all" : "Your question"}</Badge> {c.letter === null ? "" : `${c.letter}: `}
          {c.question === null ? null : <span data-content>{c.question}</span>}
          {c.answer === null ? <span className="ct-muted"> · waiting for an answer</span> : <span className="ct-answer" data-content>{c.answer}</span>}
        </>
      ),
    })),
  ].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  return (
    <>
      {feed.length === 0 ? <p className="ct-muted">No messages yet. Announcements and answers show here.</p> : (
        <ul className="ct-feed">
          {feed.map((item) => (
            <li key={item.key}>
              <span className="ct-small ct-muted">{item.at === "" ? "" : timeOf(item.at)}</span>
              <span>{item.node}</span>
            </li>
          ))}
        </ul>
      )}
      <form className="ct-form" onSubmit={(e) => void ask(e)} aria-label="Ask a question">
        <h3 className="ct-sub">Ask a question</h3>
        <p className="ct-small ct-muted">About the statement only: staff answer you, or everyone. They cannot help with your code.</p>
        <div className="ct-field">
          <label htmlFor={`${id}-about`}>About</label>
          <select id={`${id}-about`} value={about} onChange={(e) => setAbout(e.target.value)}>
            <option value="">The whole contest</option>
            {letters.map((l) => (
              <option key={l} value={l}>
                Problem {l}
              </option>
            ))}
          </select>
        </div>
        <div className="ct-field">
          <label htmlFor={`${id}-q`}>Your question</label>
          <textarea id={`${id}-q`} rows={3} maxLength={500} value={question} onChange={(e) => setQuestion(e.target.value)} />
          <span className="ct-help">{question.length} of 500</span>
        </div>
        {state === "failed" ? (
          <p className="ct-field-error" role="alert">
            <CircleAlert aria-hidden="true" />
            Sending did not work. Your question is still here.
          </p>
        ) : state === "sent" ? (
          <p className="ct-small ct-t-tick" role="status">
            Sent. The answer shows here.
          </p>
        ) : null}
        <button type="submit" className="ct-btn ct-btn-sm" disabled={state === "busy" || question.trim() === ""}>
          Send the question
        </button>
      </form>
    </>
  );
}
