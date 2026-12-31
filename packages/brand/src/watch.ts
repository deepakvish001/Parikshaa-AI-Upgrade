/**
 * A page watching itself: its faults, how long it took, and on Learn's pages the minute before a fault, by Sentry's SDK
 * (docs/OPERATIONS.md, "Sentry"). Loaded once the page is drawn and idle, so it is in no page's first download; never
 * on a page where someone is sitting an exam, a contest or an interview (main.tsx), whose faults go by fault-report.ts.
 *
 * All of it goes to our own server (`/api/telemetry`, packages/api/src/sentry-tunnel.ts), which knows the address and
 * the key; the page knows neither. What of it may go: watch-tidy.ts.
 */
import {
  browserTracingIntegration,
  captureException,
  defaultStackParser,
  init,
  makeFetchTransport,
  spanStreamingIntegration,
  type BrowserOptions,
} from "@sentry/browser";
import { areaOf } from "./fault-report.ts";
import { tidyFault, tidyRecording, tidyReplay, tidySpan } from "./watch-tidy.ts";

const TUNNEL = "/api/telemetry";
/** An address of the right shape that is no one's: the SDK asks for one, and our server writes the real one in. */
const NOWHERE = "https://page@parikshaa.invalid/1";

/** Learn's pages with a clock running, or someone else on them. */
const UNRECORDED = /^practice\/(?:contests?|interview|stage-tests|battles|pramaan|u|community|account)$/;
export const recordable = (path: string): boolean => /^\/practice\/[^/]+/.test(path) && !UNRECORDED.test(areaOf(path));

type Transport = ReturnType<typeof makeFetchTransport>;
type Envelope = Parameters<Transport["send"]>[0];

const page = (app: string) => ({ app, path: location.pathname, agent: navigator.userAgent, origin: location.origin });

/** zlib's own format, which Sentry reads as it reads plain JSON. A browser without it sends the recording plain. */
async function deflated(text: string): Promise<Uint8Array | string> {
  if (typeof CompressionStream === "undefined") return text;
  return new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
}

/** A recording goes out as the SDK made it, but for its words and addresses; `null` when it is in no shape we know. */
async function tidied(envelope: Envelope, app: string): Promise<Envelope | null> {
  const [head, items] = envelope as unknown as [unknown, [Record<string, unknown>, unknown][]];
  if (!items.some(([item]) => item["type"] === "replay_recording")) return envelope;
  const next: [Record<string, unknown>, unknown][] = [];
  for (const [item, body] of items) {
    if (item["type"] === "replay_event" && typeof body === "object" && body !== null) next.push([item, tidyReplay(body, page(app))]);
    else if (item["type"] === "replay_recording") {
      // The segment's number, and its events.
      const at = typeof body === "string" ? body.indexOf("\n") : -1;
      if (at === -1) return null;
      const events: unknown = JSON.parse((body as string).slice(at + 1));
      if (!Array.isArray(events)) return null;
      const packed = await deflated(JSON.stringify(tidyRecording(events, location.origin)));
      const first = new TextEncoder().encode((body as string).slice(0, at + 1));
      const rest = typeof packed === "string" ? new TextEncoder().encode(packed) : packed;
      const whole = new Uint8Array(first.length + rest.length);
      whole.set(first);
      whole.set(rest, first.length);
      next.push([{ ...item, length: whole.length }, whole]);
    } else return null;
  }
  return [head, next] as unknown as Envelope;
}

/** The SDK's own way out, with recordings tidied on it: the last place before they leave. */
function transportFor(app: string): NonNullable<BrowserOptions["transport"]> {
  return (options) => {
    const out: Transport = makeFetchTransport(options);
    return {
      flush: (timeout) => out.flush(timeout),
      send: async (envelope) => {
        const next = await tidied(envelope, app).catch(() => null);
        return next === null ? {} : out.send(next);
      },
    };
  };
}

interface Settings {
  readonly on: boolean;
  readonly environment: string;
  readonly traces: number;
  readonly replay: boolean;
}

/** A small phone, or one whose owner asked pages to save data, is not asked to keep a recording. */
function roomToRecord(): boolean {
  const here = navigator as Navigator & { readonly deviceMemory?: number; readonly connection?: { readonly saveData?: boolean } };
  return (here.deviceMemory ?? 8) >= 4 && here.connection?.saveData !== true;
}

/** Begins, where the server says so. Gives back how to tell a fault, or null to go on as before. */
export async function start(app: "web" | "console"): Promise<((error: unknown) => void) | null> {
  const answer = await fetch(TUNNEL, { credentials: "omit" });
  if (!answer.ok) return null;
  const settings = (await answer.json()) as Settings;
  if (!settings.on) return null;
  const release = document.querySelector<HTMLMetaElement>('meta[name="parikshaa-build"]')?.content;
  const recording = settings.replay && app === "web" && roomToRecord() ? await import("./watch-replay.ts") : null;
  const recorder = recording?.recorder(() => recordable(location.pathname)) ?? null;
  init({
    dsn: NOWHERE,
    tunnel: TUNNEL,
    environment: settings.environment,
    ...(release === undefined || release === "" ? {} : { release }),
    transport: transportFor(app),
    stackParser: defaultStackParser,
    // Only what is named. The SDK's own set also takes every console line, click and address, and each fault a second time.
    defaultIntegrations: false,
    integrations: [
      spanStreamingIntegration(),
      ...(settings.traces === 0
        ? []
        : [
            browserTracingIntegration({
              enableLongTask: false,
              enableLongAnimationFrame: false,
              linkPreviousTrace: "off",
              ignoreResourceSpans: ["resource.script", "resource.css", "resource.link", "resource.img", "resource.other", "resource.iframe"],
              shouldCreateSpanForRequest: (url) => !/\/api\/(?:telemetry|client-errors)/.test(url),
              // A new screen: the recording stops where it should not be, and begins again after.
              beforeStartSpan: (options) => {
                recorder?.follow();
                return options;
              },
            }),
          ]),
      ...(recorder === null ? [] : [recorder.integration]),
    ],
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false, stackFrameVariables: false },
    maxBreadcrumbs: 0,
    sendClientReports: false,
    ignoreSpans: [{ op: /^browser\.(?:cache|connect|dns|DNS|secureConnection|unloadEvent|loadEvent|domContentLoadedEvent|unload_event|load_event|dom_content_loaded_event|paint)$/ }],
    tracesSampleRate: settings.traces,
    // Our own server alone hears which trace a request is part of.
    tracePropagationTargets: [/^\/api\//],
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: recorder === null ? 0 : 1,
    beforeSend: (event) => tidyFault(event, page(app)),
    beforeSendSpan: (span) => tidySpan(span, page(app)),
  });
  recorder?.follow();
  let told = 0;
  return (error) => {
    // As fault-report.ts: an Error, and five from one page at most.
    if (!(error instanceof Error) || told >= 5) return;
    told += 1;
    captureException(error);
    recorder?.end();
  };
}
