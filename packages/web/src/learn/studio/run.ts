import { onlyOnJudge, runWebCheck, webProbeSource, WEB_SCREEN, type WebCheck, type WebFiles, type WebHost, type WebLeaving, type WebWords } from "@parikshaa/core/web";
import type { Page } from "./builder.ts";
import { takesFocusMarks, withFocus } from "./focus.ts";
import { frameHost, openFrame, type PreviewFrame } from "./frame.ts";
import type { Arrival } from "./shim.ts";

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
  const probe = withFocus(webProbeSource());
  const own = takesFocusMarks(page.files);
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
      let width = check.width ?? WEB_SCREEN.width;
      let el!: HTMLIFrameElement;
      const errors: string[] = [];
      const first: { left: WebLeaving | null } = { left: null };
      const openAt = (path: string, arrive?: Arrival): PreviewFrame => {
        const made = openFrame({ into: box, ...page, files: own, entry: path, arrive, title: "Check", focus: true, probe, width, height: check.height ?? WEB_SCREEN.height, hear: (message) => message.kind === "open" && go(message.path, message.arrive) });
        el = box.lastElementChild as HTMLIFrameElement;
        el.tabIndex = -1;
        return made;
      };
      // A link to another page of the project goes there, as on the judge: a frame of its own in the old one's place.
      const go = (path: string, arrive: Arrival) => {
        const old = frame;
        errors.push(...old.errors());
        first.left ??= old.left();
        frame = openAt(path, arrive);
        old.close();
        ready = frame.loaded;
        ready.catch(() => undefined);
      };
      let frame = openAt(entry);
      let ready = frame.loaded;
      try {
        await ready;
        const host = (): WebHost => frameHost(frame, { width: (px) => void (el.style.width = `${(width = px)}px`) });
        const outcome = await runWebCheck(
          check,
          {
            probe: async (op) => {
              for (;;) {
                await ready;
                const asked = frame;
                try {
                  return await host().probe(op);
                } catch (error) {
                  // The page went to another while it was asked: that one is asked instead.
                  if (frame === asked) throw error;
                }
              }
            },
            act: async (deed) => {
              await ready;
              const on = frame;
              try {
                return await host().act(deed);
              } catch (error) {
                // What it did took the page away: it was done.
                if (frame === on) throw error;
                return null;
              }
            },
            resize: (px) => host().resize(px),
            errors: () => [...errors, ...frame.errors()],
            left: () => first.left ?? frame.left(),
            sleep: (ms) => host().sleep(ms),
          },
          files,
        );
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
