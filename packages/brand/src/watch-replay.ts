/**
 * The minute before a fault on one of Learn's pages, kept in the page and sent only if a fault comes (watch.ts). Words,
 * fields and pictures are covered as it is made, and once more as it leaves (watch-tidy.ts). A file of its own: the
 * recorder is as big as all the rest, and few pages ask for it.
 */
import { replayIntegration } from "@sentry/browser";

export interface Recorder {
  readonly integration: ReturnType<typeof replayIntegration>;
  /** Records where it may, and stops where it may not. */
  follow(): void;
  /** A fault was told: what led to it goes, and five seconds more; then no more from this page. */
  end(): void;
}

export function recorder(mayRecord: () => boolean): Recorder {
  const integration = replayIntegration({
    maskAllText: true,
    maskAllInputs: true,
    blockAllMedia: true,
    maskAttributes: ["title", "placeholder", "aria-label", "alt", "href", "src", "srcset", "value", "content", "name", "id", "for"],
    block: ["iframe", "canvas", "[data-private]"],
    // Compressed on its way out instead, once it is tidied (watch.ts).
    useCompression: false,
    stickySession: false,
    maxReplayDuration: 10 * 60_000,
    mutationLimit: 5000,
    slowClickTimeout: 0,
    // The SDK's own notes name each address asked for and each element pressed: its settings alone are kept.
    beforeAddRecordingEvent: (event) => (event.data.tag === "options" ? event : null),
    beforeErrorSampling: () => mayRecord(),
  });
  let on = true;
  let ending = false;
  return {
    integration,
    end() {
      if (ending) return;
      ending = true;
      setTimeout(() => void integration.stop(), 5000);
    },
    follow() {
      const may = mayRecord();
      if (ending && may) return;
      if (may === on) return;
      on = may;
      if (may) integration.startBuffering();
      // What it held goes with it.
      else void integration.stop({ flush: false });
    },
  };
}
