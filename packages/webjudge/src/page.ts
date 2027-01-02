import { WEB_CONTENT_TYPE, webFileKind, webProbeSource, type WebDeed, type WebFiles, type WebHost, type WebLeaving, type WebProbeAnswer, type WebProbeOp } from "@parikshaa/core";
import type { Project } from "./build.js";
import { BrowserGone, CdpTimeout, PageHung, type Cdp } from "./cdp.js";

/**
 * One check's page: a browser context of its own (nothing kept from the check before), the learner's files at an origin
 * that exists only here, and the probe in an isolated world.
 *
 * The page is served by answering its requests from memory (`Fetch`); every other request is refused, and so is any
 * page it opens. Its own script never shares a JavaScript world with the probe, so it can neither read what is asked
 * nor answer in the probe's place; it sees only what a user's hand would do: real mouse and key events.
 */
export const ORIGIN = "http://project.test";
const CSP = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  // As in the Studio's preview, whose frame can fetch nothing: one page, one behaviour.
  "connect-src 'none'",
  "media-src 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
  "object-src 'none'",
  // No form-action: a form's sending is let come as far as the browser's own request, which is refused below and is what
  // `stays` reports. Nothing leaves either way: every request is answered here or refused.
  "base-uri 'none'",
].join("; ");
const WORLD = "parikshaa-probe";
/** Past `patient`'s own limit: a command it gave up on ends here. */
const COMMAND_MS = 40_000;
const MAX_ERRORS = 20;
const SETS_OUT_MS = 1_500;
/** The page went away from under a question: what the browser says of the first was never asked, of the others not surely. */
const NEVER_ASKED = /^Cannot find context with specified id/;
const PAGE_LEFT = /^(Cannot find context with specified id|Execution context was destroyed|Inspected target navigated or closed)/;
/** One question outrun by this many pages, for this long: the page loads itself again without end. A slow machine is outrun once or twice. */
const RESTLESS_PAGES = 20;
const RESTLESS_MS = 5_000;

type Rejected = Extract<WebProbeAnswer, { kind: "error" }>;

const KEYS: Readonly<Record<string, { readonly key: string; readonly code: string; readonly vk: number; readonly text?: string }>> = {
  Enter: { key: "Enter", code: "Enter", vk: 13, text: "\r" },
  Escape: { key: "Escape", code: "Escape", vk: 27 },
  Tab: { key: "Tab", code: "Tab", vk: 9 },
  Space: { key: " ", code: "Space", vk: 32, text: " " },
  Backspace: { key: "Backspace", code: "Backspace", vk: 8 },
  Delete: { key: "Delete", code: "Delete", vk: 46 },
  Home: { key: "Home", code: "Home", vk: 36 },
  End: { key: "End", code: "End", vk: 35 },
  ArrowUp: { key: "ArrowUp", code: "ArrowUp", vk: 38 },
  ArrowDown: { key: "ArrowDown", code: "ArrowDown", vk: 40 },
  ArrowLeft: { key: "ArrowLeft", code: "ArrowLeft", vk: 37 },
  ArrowRight: { key: "ArrowRight", code: "ArrowRight", vk: 39 },
};
const keyOf = (name: string) => {
  const known = KEYS[name];
  if (known !== undefined) return known;
  const upper = name.toUpperCase();
  const letter = /^[A-Z]$/.test(upper);
  const digit = /^[0-9]$/.test(name);
  return { key: name, code: letter ? `Key${upper}` : digit ? `Digit${name}` : "", vk: letter || digit ? upper.charCodeAt(0) : 0, text: name };
};

/** Where our own modules are served from: a name no project's file can have. */
const MODULES = "~kit/";
/** The project as it is served: with React's modules beside it, and the page's import map naming them, first in its head. */
function served(project: Project, entry: string): WebFiles {
  if (project.modules.length === 0) return project.files;
  const at = (i: number) => `${MODULES}${i}.js`;
  const map = JSON.stringify({ imports: Object.fromEntries(project.modules.map(([name], i) => [name, `/${at(i)}`])) });
  const page = project.files[entry]!;
  const head = /<head\b[^>]*>/i.exec(page) ?? /<html\b[^>]*>/i.exec(page) ?? /<!doctype[^>]*>/i.exec(page);
  const from = head === null ? 0 : head.index + head[0].length;
  return { ...project.files, ...Object.fromEntries(project.modules.map(([, text], i) => [at(i), text])), [entry]: `${page.slice(0, from)}<script type="importmap">${map}</script>${page.slice(from)}` };
}

export interface OpenPage extends WebHost {
  /** Goes to another address of a site, as one typed into the address bar: what `stays` holds starts again from there. */
  open(path: string): Promise<void>;
  /** The path, query and fragment in the address bar now. */
  address(): string;
  back(): Promise<void>;
  /** The text of every script the site has sent to this page. */
  scripts(): string;
  close(): Promise<void>;
}

/** One request as the browser makes it, and its answer: bodies in base64. */
export interface SiteRequest {
  readonly method: string;
  /** Path and query. */
  readonly path: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly body?: string;
}
export interface SiteAnswer {
  readonly status: number;
  readonly headers: readonly (readonly [name: string, value: string])[];
  readonly body: string;
}
/**
 * A running server in place of a project's files (a Next.js problem). The browser still has no network: each request for the
 * site's own address is handed here and answered with what the server said. Any other address is refused, as ever.
 */
export interface Site {
  readonly origin: string;
  /** Where the page opens. */
  readonly path: string;
  /** Null when the server does not answer: the page then sees a dead connection, as a user would. */
  ask(request: SiteRequest): Promise<SiteAnswer | null>;
}
const SITE_CSP = "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; worker-src 'none'; frame-src 'self'; object-src 'none'";
/** Said once React has taken the page over: before that a click or a key is lost. Asked in the page's own world, so only waited for, never believed. */
const TAKEN_OVER = `(() => { const d = document.documentElement; return document.readyState === "complete" && (!document.querySelector('script[src*="/_next/static/"]') || Object.keys(d).some((k) => k.startsWith("__reactProps$"))); })()`;
const TAKEN_OVER_MS = 5_000;
/**
 * What the requests of one page may hold of the judge at a time. So many are asked of its site at once, the others wait their
 * turn; past the rest a request is refused, as one no server would take.
 */
const REQUESTS = { atOnce: 16, waiting: 1_000, address: 64 * 1024, body: 2 * 1024 * 1024, bodies: 8 * 1024 * 1024 } as const;
/** The letters of all the different scripts a page may be sent: each is kept, and a whole site's are a tenth of this. */
const SCRIPTS = 16 * 1024 * 1024;

export async function openPage(cdp: Cdp, project: Project, entry: string, size: { readonly width: number; readonly height: number }, site?: Site): Promise<OpenPage> {
  const files = site === undefined ? served(project, entry) : {};
  const origin = site?.origin ?? ORIGIN;
  /** The page's own address, whole. */
  let here = site === undefined ? `${ORIGIN}/${entry}` : new URL(site.path, origin).href;
  const { browserContextId } = await cdp.send("Target.createBrowserContext", { disposeOnDetach: true });
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank", browserContextId, width: size.width, height: size.height });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  const session = sessionId as string;
  const send = (method: string, params: Record<string, unknown> = {}) => cdp.patient(method, cdp.send(method, params, { session, timeoutMs: COMMAND_MS }));
  const mine = (handler: (params: Record<string, any>) => void) => (params: Record<string, any>, from: string | undefined) => {
    if (from === session) handler(params);
  };

  const errors: string[] = [];
  let loaded: () => void = () => undefined;
  let world: number | null = null;
  /** How many documents have gone from this page. */
  let gone = 0;
  /** Whether the page as it stands now is ready for a hand (only a site's has to be waited for). */
  let taken = site === undefined;
  let left: WebLeaving | null = null;
  // The page's own address, and why it last asked for another: the browser says so, before the request.
  let main = "";
  /** When it was last asked to go to another page and has not set out yet. */
  let asked: number | null = null;
  let coming: { readonly there: Promise<void>; readonly here: () => void } | null = null;
  let opened = false;
  let why = "";
  const leaves = (how: WebLeaving["how"], url: string) => (left ??= { how, to: url.startsWith(`${origin}/`) ? (site === undefined ? url.slice(origin.length + 1, origin.length + 81) || entry : url.slice(origin.length, origin.length + 80)) : url.slice(0, 80) });
  const scripts = new Set<string>();
  let scriptSize = 0;
  const waiting: (() => void)[] = [];
  let asking = 0;
  let bodies = 0;
  /** A request of a site's page: the server's answer, or none. */
  const answered = async (requestId: string, request: { url: string; method: string; headers: Record<string, string>; postDataEntries?: { bytes?: string }[] }) => {
    const refuse = (errorReason: string) => cdp.tell("Fetch.failRequest", { requestId, errorReason }, session);
    let at: URL;
    try {
      at = new URL(request.url);
    } catch {
      return refuse("BlockedByClient");
    }
    if (at.origin !== origin) return refuse("BlockedByClient");
    const sent = (request.postDataEntries ?? []).reduce((n, e) => n + (e.bytes ?? "").length, 0) * 0.75;
    if (request.url.length > REQUESTS.address || sent > REQUESTS.body || bodies + sent > REQUESTS.bodies || waiting.length >= REQUESTS.waiting) return refuse("BlockedByClient");
    bodies += sent;
    // The one before hands its place over, so none that comes later takes it.
    if (asking < REQUESTS.atOnce) asking += 1;
    else await new Promise<void>((resolve) => waiting.push(resolve));
    let answer: SiteAnswer | null;
    try {
      const body = Buffer.concat((request.postDataEntries ?? []).map((e) => Buffer.from(e.bytes ?? "", "base64")));
      answer = await site!.ask({ method: request.method, path: `${at.pathname}${at.search}`, headers: request.headers, ...(body.length === 0 ? {} : { body: body.toString("base64") }) }).catch(() => null);
    } finally {
      bodies -= sent;
      const next = waiting.shift();
      if (next === undefined) asking -= 1;
      else next();
    }
    if (answer === null) return refuse("ConnectionClosed");
    if (answer.headers.some(([n, v]) => n.toLowerCase() === "content-type" && /javascript/i.test(v))) {
      const text = Buffer.from(answer.body, "base64").toString("utf8");
      if (!scripts.has(text)) {
        // Not sent either: what a page was given is all here, for a check that says what must not be in it.
        if (scriptSize + text.length > SCRIPTS) return refuse("BlockedByClient");
        scriptSize += text.length;
        scripts.add(text);
      }
    }
    cdp.tell(
      "Fetch.fulfillRequest",
      {
        requestId,
        responseCode: answer.status,
        responseHeaders: [...answer.headers.map(([name, value]) => ({ name, value })), { name: "content-security-policy", value: SITE_CSP }],
        ...(answer.body === "" ? {} : { body: answer.body }),
      },
      session,
    );
  };
  const offs = [
    cdp.on("Page.frameNavigated", mine(({ frame }) => {
      const f = frame as { id: string; url: string; urlFragment?: string };
      if (f.id === main) here = `${f.url}${f.urlFragment ?? ""}`;
    })),
    cdp.on("Page.navigatedWithinDocument", mine(({ frameId, url }) => {
      if (frameId === main) here = String(url);
    })),
    cdp.on("Page.frameRequestedNavigation", mine(({ frameId, reason, url, disposition }) => {
      if (frameId !== main) return;
      why = String(reason);
      const there = String(url);
      // A link to a place on this page goes nowhere.
      if (why === "anchorClick" && there.includes("#") && there.split("#")[0] === here.split("#")[0]) return;
      if (disposition === undefined || disposition === "currentTab") asked = performance.now();
      leaves(disposition !== undefined && disposition !== "currentTab" ? "window" : why.startsWith("formSubmission") ? "form" : why === "anchorClick" ? "link" : "script", there);
    })),
    cdp.on("Fetch.requestPaused", mine(({ requestId, request, resourceType, frameId }) => {
      const url = String((request as { url: string }).url);
      if (resourceType === "Document" && frameId === main) {
        if (!opened) opened = true;
        else {
          leaves(why.startsWith("formSubmission") ? "form" : "script", url);
          // A form that is sent changes nothing here: aborted, the page stays as it stood. A site has a server to take it.
          if (site === undefined && why.startsWith("formSubmission")) {
            cdp.tell("Fetch.failRequest", { requestId, errorReason: "Aborted" }, session);
            return;
          }
        }
      }
      if (site !== undefined) {
        void answered(requestId as string, request as { url: string; method: string; headers: Record<string, string>; postDataEntries?: { bytes?: string }[] });
        return;
      }
      let path = "";
      try {
        const at = new URL(url);
        path = at.origin === ORIGIN ? decodeURIComponent(at.pathname.slice(1)) || entry : "";
      } catch {
        // Not an address: refused below.
      }
      if (path === "" || !Object.hasOwn(files, path)) {
        // The browser asks for an icon by itself; that is not the learner's error.
        cdp.tell("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }, session);
        return;
      }
      cdp.tell(
        "Fetch.fulfillRequest",
        {
          requestId,
          responseCode: 200,
          responseHeaders: [
            { name: "content-type", value: path.startsWith(MODULES) ? WEB_CONTENT_TYPE.js : WEB_CONTENT_TYPE[webFileKind(path)] },
            { name: "content-security-policy", value: CSP },
            { name: "x-content-type-options", value: "nosniff" },
            { name: "cache-control", value: "no-store" },
          ],
          body: Buffer.from(files[path]!, "utf8").toString("base64"),
        },
        session,
      );
    })),
    // A `draggable` element: the browser would hand the drag to the system, which is not here, so it hands it to us.
    cdp.on("Input.dragIntercepted", mine(({ data }) => {
      if (held !== null) held.drag = data;
    })),
    cdp.on("Page.loadEventFired", mine(() => loaded())),
    // Another page on its way in this one's place, and there, or given up.
    cdp.on("Page.frameStartedLoading", mine(({ frameId }) => {
      asked = null;
      if (frameId !== main || coming !== null) return;
      let here = (): void => undefined;
      const there = new Promise<void>((resolve) => (here = resolve));
      coming = { there, here };
    })),
    cdp.on("Page.navigatedWithinDocument", mine(({ frameId }) => void (frameId === main && (asked = null)))),
    cdp.on("Page.frameStoppedLoading", mine(({ frameId }) => {
      if (frameId !== main) return;
      coming?.here();
      coming = null;
    })),
    // Out of memory, as a rule. What was asked of it is never answered, so the browser is given up whole.
    cdp.on("Inspector.targetCrashed", mine(() => cdp.close("The page crashed"))),
    cdp.on("Target.targetCrashed", (crashed) => crashed["targetId"] === targetId && cdp.close("The page crashed")),
    // An alert would hold the page, and every probe after it, until someone answers.
    cdp.on("Page.javascriptDialogOpening", mine(() => cdp.tell("Page.handleJavaScriptDialog", { accept: true }, session))),
    cdp.on("Runtime.exceptionThrown", mine(({ exceptionDetails: d }) => {
      if (errors.length >= MAX_ERRORS) return;
      const about = d as { text?: string; exception?: { description?: string; value?: unknown }; url?: string; lineNumber?: number };
      const what = (about.exception?.description ?? String(about.exception?.value ?? about.text ?? "error")).split("\n")[0]!;
      // A site's scripts are the build's bundles: a line of one says nothing.
      const path = site === undefined && (about.url ?? "").startsWith(`${ORIGIN}/`) ? about.url!.slice(ORIGIN.length + 1) || entry : "";
      // Not of an error thrown inside React: the learner has no such file.
      const file = path === "" || path.startsWith(MODULES) ? "" : ` (${path}:${project.line(path, (about.lineNumber ?? 0) + 1)})`;
      errors.push(`${what}${file}`.slice(0, 300));
    })),
    cdp.on("Runtime.executionContextsCleared", mine(() => {
      world = null;
      gone += 1;
      taken = false;
    })),
    // A page it opens is a target of this context: shut before it can do anything.
    cdp.on("Target.targetCreated", ({ targetInfo }) => {
      const t = targetInfo as { targetId: string; type: string; browserContextId?: string };
      if (t.type === "page" && t.browserContextId === browserContextId && t.targetId !== targetId) {
        leaves("window", "");
        cdp.tell("Target.closeTarget", { targetId: t.targetId });
      }
    }),
  ];
  const close = async () => {
    for (const off of offs) off();
    // What still waits is asked no more: the site may be the next check's by then.
    waiting.length = 0;
    await cdp.send("Target.disposeBrowserContext", { browserContextId }, { timeoutMs: 2_000 }).catch(() => undefined);
  };

  const resize = async (width: number) => {
    await send("Emulation.setDeviceMetricsOverride", { width, height: size.height, deviceScaleFactor: 1, mobile: false });
  };

  const ready = async () => {
    if (site === undefined || taken) return;
    for (const until = Date.now() + TAKEN_OVER_MS; Date.now() < until; ) {
      const said = await send("Runtime.evaluate", { expression: TAKEN_OVER, returnByValue: true }).catch((error: unknown) => {
        if (error instanceof BrowserGone) throw error;
        return {};
      });
      if (((said as Record<string, any>)["result"] as { value?: unknown } | undefined)?.value === true) break;
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    taken = true;
    // Effects run after the page is taken over: two frames later they have.
    await send("Runtime.evaluate", { expression: "new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(0))))", awaitPromise: true }).catch((error: unknown) => {
      if (error instanceof BrowserGone) throw error;
    });
  };
  const go = async (url: string) => {
    opened = false;
    const load = new Promise<void>((resolve) => (loaded = resolve));
    const { errorText } = await send("Page.navigate", { url });
    // Nothing answered: there is an error page, or none, and no more to wait for.
    if (errorText === undefined || errorText === "") await cdp.patient("load", load);
    await ready();
    if (site !== undefined) left = null;
  };

  try {
    await Promise.all([
      cdp.send("Target.setDiscoverTargets", { discover: true }),
      send("Page.enable"),
      send("Runtime.enable"),
      send("Inspector.enable"),
      send("Fetch.enable", { patterns: [{ urlPattern: "*" }] }),
      send("Page.setDownloadBehavior", { behavior: "deny" }).catch(() => undefined),
      send("Input.setInterceptDrags", { enabled: true }),
      send("Emulation.setFocusEmulationEnabled", { enabled: true }),
      resize(size.width),
    ]);
    main = ((await send("Page.getFrameTree"))["frameTree"] as { frame: { id: string } }).frame.id;
    await go(here);
  } catch (error) {
    await close();
    throw error;
  }

  /** The probe's world in the page as it stands now: made again when the page has gone elsewhere. */
  const enter = async (): Promise<number> => {
    if (world !== null) return world;
    const { frameTree } = await send("Page.getFrameTree");
    const of = gone;
    const { executionContextId } = await send("Page.createIsolatedWorld", { frameId: (frameTree as { frame: { id: string } }).frame.id, worldName: WORLD, grantUniveralAccess: false });
    // Kept only if its page still stands: the answer may come together with the news that it went.
    if (of === gone) world = executionContextId as number;
    return executionContextId as number;
  };
  const source = `function (op) { return ${webProbeSource()}(op); }`;
  /**
   * A question to the page. If the page goes away meanwhile, the next one is waited for and asked. A deed that may have
   * reached the page that went is not done again: it counts, as a click does whose link has opened.
   */
  const probe = async (op: WebProbeOp): Promise<WebProbeAnswer> => {
    const once = op.op === "select" || (op.op === "act" && op.act !== "focus");
    const began = performance.now();
    const before = gone;
    for (;;) {
      try {
        const contextId = await enter();
        const { result, exceptionDetails } = await send("Runtime.callFunctionOn", { functionDeclaration: source, executionContextId: contextId, arguments: [{ value: op }], returnByValue: true });
        if (exceptionDetails !== undefined) throw new Error(`The probe failed: ${JSON.stringify(exceptionDetails).slice(0, 300)}`);
        return (result as { value: WebProbeAnswer }).value;
      } catch (error) {
        const said = (error as Error).message;
        if (error instanceof BrowserGone || !PAGE_LEFT.test(said)) throw error;
        if (once && !NEVER_ASKED.test(said)) return { kind: "done" };
        world = null;
        const waited = performance.now() - began;
        if (waited > RESTLESS_MS && gone - before >= RESTLESS_PAGES) throw new PageHung();
        // No page came and went, and still none answers: the browser's fault, not the page's.
        if (waited > COMMAND_MS) throw new CdpTimeout("Runtime.callFunctionOn");
        if (coming !== null) await cdp.patient("load", coming.there);
        else await new Promise((resolve) => setTimeout(resolve, 10));
      }
    }
  };

  /** The pointer while a press is held: where it is, and what the browser is dragging, if the page let it start a drag of its own. */
  let held: { x: number; y: number; drag: unknown; over: boolean } | null = null;
  const EDGE = 3;
  const drag = (type: "dragEnter" | "dragOver" | "drop", at: { readonly x: number; readonly y: number; readonly drag: unknown }) => send("Input.dispatchDragEvent", { type, x: at.x, y: at.y, data: at.drag });
  const mouse = (type: string, x: number, y: number, clickCount: number) =>
    send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", buttons: type === "mousePressed" ? 1 : 0, clickCount, pointerType: "mouse" });
  const press = async (name: string) => {
    const shift = name.startsWith("Shift+") && name.length > 6;
    const k = keyOf(shift ? name.slice(6) : name);
    const base = { key: k.key, code: k.code, windowsVirtualKeyCode: k.vk, nativeVirtualKeyCode: k.vk, modifiers: shift ? 8 : 0 };
    await send("Input.dispatchKeyEvent", { type: k.text === undefined ? "rawKeyDown" : "keyDown", ...base, ...(k.text === undefined ? {} : { text: k.text, unmodifiedText: k.text }) });
    await send("Input.dispatchKeyEvent", { type: "keyUp", ...base });
  };
  const isError = (a: WebProbeAnswer): a is Rejected => a.kind === "error";

  /**
   * The page asked once it is there whole: no one reads or uses a page half loaded, nor does the Studio's Run. On a busy
   * machine the next page takes its time, and that is not the learner's: it is not counted against a check's patience.
   */
  const aim = async (op: WebProbeOp): Promise<WebProbeAnswer> => {
    // A page that loads itself again without end is taken as it stands.
    for (let turn = 0; ; turn++) {
      // A page that was asked for and never sets out (a form that was stopped) is not waited for long.
      while (asked !== null && coming === null && performance.now() - asked < SETS_OUT_MS) await new Promise((resolve) => setTimeout(resolve, 10));
      asked = null;
      if (coming !== null) await cdp.patient("load", coming.there);
      const found = await probe(op);
      if (coming === null || turn === 10) return found;
    }
  };
  const act = async (action: WebDeed): Promise<Rejected | null> => {
    await aim({ op: "page" });
    await ready();
    if (action.do === "pointerMove") {
      if (held === null) return null;
      const at = await probe({ op: "place", on: action.to });
      if (isError(at)) return at;
      if (at.kind !== "place") return null;
      const { rect } = at;
      const x = rect.x + (action.x ?? rect.w / 2);
      const y = rect.y + (action.y ?? (action.at === "top" ? Math.min(EDGE, rect.h / 2) : action.at === "bottom" ? rect.h - Math.min(EDGE, rect.h / 2) : rect.h / 2));
      // A hand cannot leave the screen: the page has to be scrolled, or checked on a taller one.
      if (x < 0 || y < 0 || x >= at.width || y >= at.height) return { kind: "error", why: "hidden", detail: "off the screen" };
      const from = { x: held.x, y: held.y };
      const steps = action.steps ?? 8;
      for (let i = 1; i <= steps; i++) {
        held.x = from.x + ((x - from.x) * i) / steps;
        held.y = from.y + ((y - from.y) * i) / steps;
        if (held.drag === null) await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: held.x, y: held.y, button: "left", buttons: 1, pointerType: "mouse" });
        else {
          if (!held.over) await drag("dragEnter", held);
          held.over = true;
          await drag("dragOver", held);
        }
      }
      return null;
    }
    if (action.do === "pointerUp") {
      if (held === null) return null;
      const at = held;
      held = null;
      if (at.drag !== null) await drag("drop", at);
      await mouse("mouseReleased", at.x, at.y, 1);
      return null;
    }
    if (action.do === "press") {
      if (action.on !== undefined) {
        const at = await probe({ op: "act", act: "focus", on: action.on });
        if (isError(at)) return at;
      }
      await press(action.key);
      return null;
    }
    if (action.do === "select") {
      const done = await probe({ op: "select", on: action.on, value: action.value });
      return isError(done) ? done : null;
    }
    if (action.do === "focus") {
      const done = await probe({ op: "act", act: "focus", on: action.on });
      return isError(done) ? done : null;
    }
    if (action.do === "type") {
      const seen = await probe({ op: "find", on: action.on });
      const type = seen.kind === "found" ? (seen.all[0]?.attrs["type"] ?? "") : "";
      if (/^(date|time|month|week|color|range|datetime-local)$/.test(type)) {
        const done = await probe({ op: "act", act: "type", on: action.on, text: action.text, clear: action.clear === true });
        return isError(done) ? done : null;
      }
      const ready = await probe({ op: "prepareType", on: action.on, clear: action.clear === true });
      if (isError(ready)) return ready;
      if (action.clear === true) await press("Backspace");
      for (const ch of action.text) await press(ch === "\n" ? "Enter" : ch === " " ? "Space" : ch);
      return null;
    }
    const at = await aim({ op: "point", on: action.on });
    if (isError(at)) return at;
    if (at.kind !== "point") return null;
    // A user cannot reach what lies under something else, so neither does the judge.
    if (at.covered !== null) return { kind: "error", why: "hidden", detail: at.covered };
    await mouse("mouseMoved", at.x, at.y, 0);
    if (action.do === "hover") return null;
    if (action.do === "pointerDown") {
      held = { x: at.x, y: at.y, drag: null, over: false };
      await mouse("mousePressed", at.x, at.y, 1);
      return null;
    }
    for (let n = 1; n <= (action.do === "dblclick" ? 2 : 1); n++) {
      await mouse("mousePressed", at.x, at.y, n);
      await mouse("mouseReleased", at.x, at.y, n);
    }
    return null;
  };

  /** Whether an address is the site's own. */
  const ours = (url: string): boolean => url === origin || url.startsWith(`${origin}/`);
  const back = async () => {
    await ready();
    const { currentIndex, entries } = await send("Page.getNavigationHistory");
    const to = (entries as { id: number; url: string }[])[(currentIndex as number) - 1];
    if (to !== undefined && ours(to.url)) await send("Page.navigateToHistoryEntry", { entryId: to.id });
  };
  return { probe: aim, act, resize, back, scripts: () => [...scripts].join("\n"), open: (path) => go(new URL(path, origin).href), address: () => (ours(here) ? here.slice(origin.length) : here), errors: () => errors, left: () => left, sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)), close };
}
