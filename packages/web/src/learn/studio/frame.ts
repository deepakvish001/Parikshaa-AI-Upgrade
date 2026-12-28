import type { Built } from "@parikshaa/studio-kit";
import type { WebDeed, WebFiles, WebHost, WebLeaving, WebProbeAnswer, WebProbeOp } from "@parikshaa/core/web";
import { buildPage } from "./build.ts";
import type { Arrival, FromFrame, ToFrame } from "./shim.ts";

/**
 * A preview frame: a learner's page in `sandbox="allow-scripts"`, an origin of its own that is nobody's. It cannot read
 * this page, its storage, cookies or API; its own policy lets it reach no network. All it can do is post a message, and
 * one is taken only from this frame's window, with this load's id, in a shape known here.
 *
 * The page it loads is ours, on this site until `VITE_STUDIO_PREVIEW_ORIGIN` names a domain of its own for it (the
 * server's `STUDIO_PREVIEW_ORIGIN` must name the same, or this site's policy refuses the frame).
 */
export const PREVIEW_PAGE = "/studio-preview.html";
const elsewhere = (import.meta.env as Record<string, string | undefined>)["VITE_STUDIO_PREVIEW_ORIGIN"];
export const previewAddress = (origin: string | undefined = elsewhere): string => `${origin === undefined || origin === "" ? "" : new URL(origin).origin}${PREVIEW_PAGE}`;

/** No answer for this long: the page is stuck (or has gone elsewhere), and the frame is taken away. */
export const STUCK_MS = 3000;
const PING_MS = 1000;
/** Our own page not there after this long: no network. */
const OPEN_MS = 10_000;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown, most: number): string | null => (typeof v === "string" ? v.slice(0, most) : null);

/** What a page may leave for the next one, of both storages together: characters. */
const KEPT_MOST = 200_000;

/** What a page says goes with a link. Only ever given back to a page of the same learner's, in the same sandbox. */
export function readArrival(data: unknown): Arrival {
  const from = isRecord(data) ? data : {};
  const at = text(from["at"], 2000) ?? "";
  let room = KEPT_MOST;
  const kept = (list: unknown): [string, string][] =>
    (Array.isArray(list) ? list : []).flatMap((pair: unknown) => {
      if (!Array.isArray(pair) || typeof pair[0] !== "string" || typeof pair[1] !== "string") return [];
      room -= pair[0].length + pair[1].length;
      return room < 0 ? [] : [[pair[0], pair[1]] as [string, string]];
    });
  return { at: /^[?#]/.test(at) ? at : "", local: kept(from["local"]), session: kept(from["session"]) };
}

/** A message of the load `id`, as it is known here; null for anything else. */
export function readMessage(data: unknown, id: string): FromFrame | null {
  if (!isRecord(data) || data["p"] !== id) return null;
  const n = data["n"];
  switch (data["kind"]) {
    case "loaded":
      return { kind: "loaded" };
    case "pong":
      return Number.isInteger(n) ? { kind: "pong", n: n as number } : null;
    case "log": {
      const said = text(data["text"], 4000);
      const level = data["level"];
      return said !== null && (level === "log" || level === "info" || level === "warn" || level === "error") ? { kind: "log", level, text: said } : null;
    }
    case "crash": {
      const said = text(data["text"], 1000);
      const file = text(data["file"], 80);
      return said !== null && file !== null && Number.isInteger(data["line"]) ? { kind: "crash", text: said, file, line: data["line"] as number } : null;
    }
    case "open": {
      const path = text(data["path"], 80);
      return path === null ? null : { kind: "open", path, arrive: readArrival(data["arrive"]) };
    }
    case "left": {
      const to = text(data["to"], 80);
      const how = data["how"];
      return to !== null && (how === "form" || how === "link" || how === "script" || how === "window") ? { kind: "left", how, to } : null;
    }
    case "answer": {
      const answer = data["answer"];
      return Number.isInteger(n) && isRecord(answer) && ["found", "page", "a11y", "point", "place", "done", "error"].includes(String(answer["kind"])) ? { kind: "answer", n: n as number, answer: answer as unknown as WebProbeAnswer } : null;
    }
    default:
      return null;
  }
}

/**
 * A message with the learner's own lines in it: a built script's lines are the compiler's. An error's text names them too,
 * in its stack (`app.tsx:12:5`); the column is dropped there, as it is not theirs.
 */
export function ownLines(message: FromFrame, lines: Built["lines"]): FromFrame {
  if (message.kind !== "log" && message.kind !== "crash") return message;
  const own = (path: string, line: number): number => (Object.hasOwn(lines, path) ? (lines[path]![line - 1] ?? line) : line);
  const text = message.text.replace(/([\w./-]+\.(?:tsx?|jsx?)):(\d+)(?::\d+)?/g, (all, path: string, line: string) => (Object.hasOwn(lines, path) ? `${path}:${own(path, Number(line))}` : all));
  return message.kind === "log" ? { ...message, text } : { ...message, text, line: own(message.file, message.line) };
}

export interface PreviewFrame {
  /** Settles once the page and what it loads are there; refused when it never comes or gets stuck. */
  readonly loaded: Promise<void>;
  ask(op: WebProbeOp): Promise<WebProbeAnswer>;
  errors(): readonly string[];
  left(): WebLeaving | null;
  close(): void;
}

export class PageStuck extends Error {
  constructor() {
    super("The page stopped answering");
    this.name = "PageStuck";
  }
}

export function openFrame(options: {
  readonly into: HTMLElement;
  readonly files: WebFiles;
  /** What the compiler made beside the files: where each line came from, and our React. */
  readonly lines?: Built["lines"];
  readonly modules?: readonly (readonly [string, string])[];
  readonly entry: string;
  /** What came with the link that opened this page. */
  readonly arrive?: Arrival | undefined;
  readonly title: string;
  readonly width?: number;
  readonly height?: number;
  /** A check's frame: its script may move the focus. In the live preview it may not until the learner is in it, or an `autofocus` would take them out of the editor. */
  readonly focus?: boolean;
  /** With `ask`: what answers in the page (core's `webProbeSource`). Without it nothing does. */
  readonly probe?: string;
  readonly hear?: (message: FromFrame) => void;
  /** The frame has been taken away: it stopped answering. */
  readonly stuck?: () => void;
}): PreviewFrame {
  const id = crypto.randomUUID();
  const page = buildPage(options.files, { id, to: window.location.origin, entry: options.entry, check: options.focus === true, probe: options.probe, arrive: options.arrive }, options.modules);
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts");
  frame.setAttribute("referrerpolicy", "no-referrer");
  if (options.focus === true) frame.allow = "focus-without-user-activation *";
  frame.title = options.title;
  if (options.width !== undefined) frame.style.width = `${options.width}px`;
  if (options.height !== undefined) frame.style.height = `${options.height}px`;
  frame.src = previewAddress();

  const errors: string[] = [];
  let left: WebLeaving | null = null;
  const asked = new Map<number, { readonly done: (a: WebProbeAnswer) => void; readonly fail: (e: Error) => void }>();
  let n = 0;
  let closed = false;
  let written = false;
  let heard = Date.now();
  let settle: { done: () => void; fail: (e: Error) => void } = { done: () => undefined, fail: () => undefined };
  const loaded = new Promise<void>((done, fail) => (settle = { done, fail }));
  loaded.catch(() => undefined);
  // The frame's origin is nobody's, so it cannot be named here: what is sent is the learner's own page and questions about it.
  const send = (message: ToFrame | { kind: "load"; html: string; assets: unknown }) => frame.contentWindow?.postMessage("html" in message ? message : { ...message, p: id }, "*");

  const listen = (event: MessageEvent) => {
    if (event.source === null || event.source !== frame.contentWindow) return;
    if (!written) {
      if (!isRecord(event.data) || event.data["kind"] !== "ready") return;
      written = true;
      heard = Date.now();
      send({ kind: "load", html: page.html, assets: page.assets });
      return;
    }
    const told = readMessage(event.data, id);
    if (told === null) return;
    const message = options.lines === undefined ? told : ownLines(told, options.lines);
    heard = Date.now();
    if (message.kind === "loaded") settle.done();
    else if (message.kind === "left") left ??= { how: message.how, to: message.to };
    else if (message.kind === "crash") errors.push(message.text);
    else if (message.kind === "answer") {
      asked.get(message.n)?.done(message.answer);
      asked.delete(message.n);
    }
    options.hear?.(message);
  };
  const close = () => {
    if (closed) return;
    closed = true;
    window.removeEventListener("message", listen);
    clearInterval(timer);
    frame.remove();
    const gone = new PageStuck();
    settle.fail(gone);
    for (const a of asked.values()) a.fail(gone);
    asked.clear();
  };
  let ticked = Date.now();
  const timer = setInterval(() => {
    const now = Date.now();
    // This tab itself was asleep or busy: nothing is known of the frame.
    if (now - ticked > PING_MS * 2) heard = now;
    ticked = now;
    if (document.visibilityState === "hidden") heard = now;
    if (now - heard > (written ? STUCK_MS : OPEN_MS)) {
      close();
      options.stuck?.();
    } else if (written) send({ kind: "ping", n: ++n });
  }, PING_MS);
  window.addEventListener("message", listen);
  options.into.append(frame);

  return {
    loaded,
    ask: (op) =>
      closed
        ? Promise.reject(new PageStuck())
        : new Promise((done, fail) => {
            asked.set(++n, { done, fail });
            send({ kind: "ask", n, op });
          }),
    errors: () => errors,
    left: () => left,
    close,
  };
}

/** A frame as a check's host: the browser's own Run. `resize` is the frame's box. */
export function frameHost(frame: PreviewFrame, box: { width(px: number): void }): WebHost {
  return {
    probe: (op) => frame.ask(op),
    act: async (action: WebDeed) => {
      // The judge's alone (`onlyOnJudge`): Run leaves such a check.
      if (action.do === "pointerDown" || action.do === "pointerMove" || action.do === "pointerUp") return { kind: "error", why: "selector", detail: "only the judge has a pointer" };
      const answer = await frame.ask(
        action.do === "select"
          ? { op: "select", on: action.on, value: action.value }
          : {
              op: "act",
              act: action.do,
              ...(action.on === undefined ? {} : { on: action.on }),
              ...(action.do === "type" ? { text: action.text, clear: action.clear === true } : {}),
              ...(action.do === "press" ? { key: action.key } : {}),
            },
      );
      return answer.kind === "error" ? answer : null;
    },
    resize: async (width) => {
      box.width(width);
      await new Promise((r) => setTimeout(r, 50));
    },
    errors: () => frame.errors(),
    left: () => frame.left(),
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  };
}
