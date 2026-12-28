import { onlyOnJudge, runWebCheck, WEB_SCREEN, type WebCheck, type WebFiles, type WebWords } from "@parikshaa/core/web";
import type { Page } from "./builder.ts";
import { frameHost, openFrame } from "./frame.ts";

/** A visible check's result in the browser. `judge`: only Submit can tell (it needs a real pointer). */
export type CheckResult = { readonly state: "passed" } | { readonly state: "failed"; readonly message: WebWords; readonly step?: number } | { readonly state: "judge" };

const STUCK: WebWords = {
  en: "The page stopped answering during this check. Look for a loop or a script that never ends.",
  hg: "Is jaanch ke beech page ne jawab dena band kar diya. Koi loop ya script dekho jo khatam nahi hoti.",
};

/**
 * `page` is what the compiler made of `files`; a check that reads a file reads the learner's own.
 * Each check on a page of its own, one after another, as the judge does: what one leaves behind never reaches the next.
 * The page stands at the check's real size over the screen, unseen: a browser may stop the animation
 * frames of a frame it does not paint, and tell it of no media query that changes (studio.css, `.sto-offstage`).
 */
export async function runChecks(checks: readonly WebCheck[], files: WebFiles, page: Page, entry: string, told: (index: number, result: CheckResult) => void, stopped: () => boolean = () => false): Promise<void> {
  const before = document.activeElement;
  const box = document.createElement("div");
  box.className = "sto-offstage";
  box.setAttribute("aria-hidden", "true");
  document.body.append(box);
  try {
    for (const [i, check] of checks.entries()) {
      if (stopped()) return;
      if (onlyOnJudge(check)) {
        told(i, { state: "judge" });
        continue;
      }
      const frame = openFrame({ into: box, ...page, entry, title: "Check", focus: true, width: check.width ?? WEB_SCREEN.width, height: check.height ?? WEB_SCREEN.height });
      const el = box.lastElementChild as HTMLIFrameElement;
      el.tabIndex = -1;
      try {
        await frame.loaded;
        const outcome = await runWebCheck(check, frameHost(frame, { width: (px) => void (el.style.width = `${px}px`) }), files);
        told(i, outcome.ok ? { state: "passed" } : { state: "failed", message: outcome.message!, ...(outcome.step === undefined ? {} : { step: outcome.step }) });
      } catch {
        told(i, { state: "failed", message: STUCK });
      } finally {
        frame.close();
      }
    }
  } finally {
    box.remove();
    // A check that focuses a field takes the focus from where the learner was.
    if (before instanceof HTMLElement && document.activeElement !== before) before.focus({ preventScroll: true });
  }
}
