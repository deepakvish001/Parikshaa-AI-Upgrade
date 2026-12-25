import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { ProblemRun } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { learnKey } from "./data.tsx";
import { icon } from "./icons.tsx";
import "./run-clock.css";

/**
 * The clock of the learner's run of a past contest, above one of its problems (TP6; api learn-contests.ts): which
 * contest and which of its problems this is, the time left, and the way back to the contest's page. It comes with the
 * problem (`run`), so it is there after a reload and costs no request, and it counts by the server's clock, not by the
 * device's. A screen reader finds the time left where it stands and is told of it only at 10, 5 and 1 minutes and at
 * the end. While it runs, coming back to this tab reads the problem again: the run may have been ended on the contest's
 * page, open beside this one. `run` null after there was one: the bar then says it has ended rather than go away;
 * left out (the server could not read it just now): the clock goes on.
 */
const Clock = icon(
  "clock",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </>,
);

const MARKS = [600, 300, 60];
const SAID_MS = 8_000;

/** "0:59", "41:07", "1:02:09": seconds as a clock. */
export function clockOf(seconds: number): string {
  const s = Math.max(0, seconds);
  const two = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return h === 0 ? `${m}:${two(s % 60)}` : `${h}:${two(m)}:${two(s % 60)}`;
}

/** The seconds left of `run` (a stage test's attempt too, api-stage-tests.ts), by the server's clock (`ahead`). */
export function useLeft(run: Pick<ProblemRun, "endsAt" | "ahead">): number {
  const [, tick] = useState(0);
  const left = Math.max(0, Math.ceil((Date.parse(run.endsAt) - Date.now() - (run.ahead ?? 0)) / 1000));
  const running = left > 0;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => tick((n) => n + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  return left;
}

/** What a screen reader is told as the time passes one of `MARKS`; "" the rest of the time. */
export function useSaid(left: number): string {
  const before = useRef(left);
  const [said, setSaid] = useState("");
  useEffect(() => {
    const passed = MARKS.filter((m) => before.current > m && left <= m && left > 0).at(-1);
    before.current = left;
    if (passed !== undefined) setSaid(`${passed / 60} minute${passed === 60 ? "" : "s"} left`);
  }, [left]);
  useEffect(() => {
    if (said === "") return;
    const timer = window.setTimeout(() => setSaid(""), SAID_MS);
    return () => window.clearTimeout(timer);
  }, [said]);
  return said;
}

export function RunClock({ slug, run }: { readonly slug: string; readonly run: ProblemRun | null | undefined }) {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  const [last, setLast] = useState(run ?? null);
  if (run != null && run !== last) setLast(run);
  const running = run !== null;
  useEffect(() => {
    if (!running) return;
    const back = () => {
      if (document.visibilityState !== "hidden") void queryClient.invalidateQueries({ queryKey: learnKey(site, "problem", slug) });
    };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, [running, queryClient, site, slug]);
  const shown = run ?? last;
  return shown === null ? null : <Bar key={shown.id} run={shown} ended={run === null} />;
}

function Bar({ run, ended }: { readonly run: ProblemRun; readonly ended: boolean }) {
  const { href } = useLearn();
  const left = useLeft(run);
  const said = useSaid(left);
  const over = ended || left === 0;
  // The contest app's page, not one of Learn's own: its address is loaded (ContestHub.tsx does the same).
  const back = href(run.kind === "proctored" ? `contest/${run.slug}/practice` : `contest/practice/${run.slug}`);
  return (
    <div className="lf-rc" role="region" aria-label="Your contest clock">
      <Clock aria-hidden="true" />
      <p className="lf-rc-what">
        <b data-content>{run.title}</b>
        <span>Problem {run.letter}</span>
      </p>
      {over ? null : (
        <span className="lf-rc-time" role="timer" aria-label="Time left">
          {clockOf(left)}
        </span>
      )}
      <p className="lf-rc-over" role="status">
        {over ? `${left === 0 ? "Time is up." : "This run has ended."} What you submit now does not count in it.` : <span className="ln-sr">{said}</span>}
      </p>
      <a className="ln-btn ln-btn-sm" href={back}>
        {over ? "See how it went" : "Back to the contest"}
      </a>
    </div>
  );
}
