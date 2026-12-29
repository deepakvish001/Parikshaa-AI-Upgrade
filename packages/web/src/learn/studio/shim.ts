import type { WebProbeAnswer, WebProbeOp } from "@parikshaa/core/web";

/** What the preview says to Studio; every message also carries the load's id (`p`). */
export type FromFrame =
  | { readonly kind: "loaded" }
  | { readonly kind: "pong"; readonly n: number }
  | { readonly kind: "log"; readonly level: "log" | "info" | "warn" | "error"; readonly text: string }
  /** An uncaught error of the page's own script. */
  | { readonly kind: "crash"; readonly text: string; readonly file: string; readonly line: number }
  | { readonly kind: "answer"; readonly n: number; readonly answer: WebProbeAnswer }
  /** A link to another page of the project, and what goes there with it. */
  | { readonly kind: "open"; readonly path: string; readonly arrive: Arrival }
  /** The page would have gone somewhere: for the check `stays`. */
  | { readonly kind: "left"; readonly how: "form" | "link" | "script" | "window"; readonly to: string };

type Kept = readonly (readonly [string, string])[];
/** What a browser takes from one page of a site to the next: the end of the address (`?…#…`), and both storages. */
export interface Arrival {
  readonly at: string;
  readonly local: Kept;
  readonly session: Kept;
}

/** What Studio asks of the preview. */
export type ToFrame = { readonly kind: "ping"; readonly n: number } | { readonly kind: "ask"; readonly n: number; readonly op: WebProbeOp };

/** Set on a field where a browser would match `:user-invalid` or `:user-valid`; build.ts lets the page's sheets see it. */
export const USED = "data-parikshaa-used";

export interface ShimSetup {
  readonly id: string;
  /** Studio's own origin: where messages go. */
  readonly to: string;
  readonly paths: readonly string[];
  readonly entry: string;
  readonly guard: string;
  /** A check's page, not the live preview. */
  readonly check: boolean;
  /** Where the page was opened from another: null for the first. */
  readonly arrive: Arrival | null;
  /** The mark of a field its user has been through (`USED`). */
  readonly used: string;
  /** Our own modules' addresses (React): never named to the learner as a file. */
  readonly kit: readonly string[];
}

/**
 * The first script of a previewed page. It is sent as text, so it stays whole: no name from outside its body.
 *
 * It gives the page what the sandbox takes away (storage for this load, a form's submit event), tells Studio what the
 * console says, answers a check's questions through the probe, and stops a loop that never ends. It protects nothing:
 * the sandbox, the frame's own policy and Studio's checks on each message do that, whatever this page does to it.
 */
export function previewShim(setup: ShimSetup, probe: ((op: WebProbeOp) => WebProbeAnswer) | null, blobs: Readonly<Record<string, string>>): void {
  const studio = window.parent;
  const post = studio.postMessage.bind(studio);
  const later = window.setTimeout.bind(window);
  const frames = window.requestAnimationFrame.bind(window);
  const tell = (message: object): void => post({ ...message, p: setup.id }, setup.to);
  const pathOf = new Map(Object.entries(blobs).map(([path, url]) => [url, path]));
  const readable = (text: string): string => text.replace(/blob:[^\s"')]+?(?=:\d|[\s"')]|$)/g, (url) => pathOf.get(url) ?? (setup.kit.includes(url) ? "react" : url));

  let logs = 0;
  const log = (level: string, text: string): void => {
    logs += 1;
    if (logs <= 300) tell({ kind: "log", level, text: readable(text).slice(0, 4000) });
    else if (logs === 301) tell({ kind: "log", level: "warn", text: "Too many messages: the rest are not shown." });
  };
  const show = (value: unknown, depth: number, seen: readonly unknown[]): string => {
    if (typeof value === "string") return depth === 0 ? value : JSON.stringify(value);
    if (typeof value === "function") return `ƒ ${value.name || "anonymous"}()`;
    if (typeof value === "bigint") return `${value}n`;
    if (typeof value !== "object" || value === null) return String(value);
    if (value instanceof Error) return value.stack?.includes(value.message) === true && depth === 0 ? value.stack : `${value.name}: ${value.message}`;
    if (value instanceof Element) return `<${value.tagName.toLowerCase()}${value.id === "" ? "" : `#${value.id}`}${typeof value.className === "string" && value.className !== "" ? `.${value.className.trim().split(/\s+/).join(".")}` : ""}>`;
    if (seen.includes(value)) return "[circular]";
    const inside = [...seen, value];
    const list = Array.isArray(value) || value instanceof NodeList || value instanceof HTMLCollection || value instanceof Set ? [...(value as Iterable<unknown>)] : null;
    if (depth > 2) return list === null ? "{…}" : "[…]";
    if (list !== null) return `[${list.slice(0, 50).map((v) => show(v, depth + 1, inside)).join(", ")}${list.length > 50 ? ", …" : ""}]`;
    const entries = value instanceof Map ? [...value.entries()].map(([k, v]) => [String(k), v] as const) : Object.entries(value);
    const name = value.constructor?.name;
    return `${name === undefined || name === "Object" ? "" : `${name} `}{${entries.slice(0, 30).map(([k, v]) => `${k}: ${show(v, depth + 1, inside)}`).join(", ")}${entries.length > 30 ? ", …" : ""}}`;
  };
  const words = (args: readonly unknown[]): string =>
    args
      .map((a) => {
        try {
          return show(a, 0, []);
        } catch {
          return "[object]";
        }
      })
      .join(" ");
  for (const [name, level] of [["log", "log"], ["debug", "log"], ["table", "log"], ["dir", "log"], ["info", "info"], ["warn", "warn"], ["error", "error"]] as const) {
    const own = console[name].bind(console) as (...args: unknown[]) => void;
    console[name] = (...args: unknown[]) => {
      log(level, words(args));
      own(...args);
    };
  }
  /** Where a script of the project is, by the name the browser gives it. One inside the page is named `index.html@7` (build.ts): the line it starts on. */
  const place = (named: string, line: number): { file: string; line: number } | null => {
    const [name = "", start] = named.split("@");
    const file = pathOf.get(named) ?? (setup.paths.includes(name) ? name : null);
    return file === null ? null : { file, line: line + (start === undefined ? 0 : Number(start) - 1) };
  };
  /** The learner's own line nearest to where an error was thrown: the guard throws from this script. */
  const fromStack = (error: unknown): { file: string; line: number } | null => {
    for (const row of (error instanceof Error ? (error.stack ?? "") : "").split("\n")) {
      const at = /((?:blob:)?[^\s()]+?):(\d+):\d+\)?$/.exec(row);
      const found = at === null ? null : (place(at[1]!, Number(at[2])) ?? place(at[1]!.replace(/^.*?@/, ""), Number(at[2])));
      if (found !== null) return found;
    }
    return null;
  };
  window.addEventListener("error", (event) => {
    if (!(event instanceof ErrorEvent)) return;
    tell({ kind: "crash", text: readable(event.message).slice(0, 1000), ...(place(event.filename, event.lineno) ?? fromStack(event.error) ?? { file: "", line: 0 }) });
  });
  window.addEventListener("unhandledrejection", (event) => tell({ kind: "crash", text: `Uncaught (in promise) ${words([event.reason]).split("\n")[0] ?? ""}`.slice(0, 1000), ...(fromStack(event.reason) ?? { file: "", line: 0 }) }));

  // The guard (guard.ts): the time one task has spent going round, started afresh when the browser gets to run anything else.
  const fresh = new MessageChannel();
  let since = 0;
  let turns = 0;
  fresh.port1.onmessage = () => {
    since = 0;
    turns = 0;
  };
  const now = performance.now.bind(performance);
  Object.defineProperty(window, setup.guard, {
    value: () => {
      turns += 1;
      if (turns % 256 !== 1) return;
      if (since === 0) {
        since = now();
        fresh.port2.postMessage(0);
      } else if (now() - since > 1500) throw new RangeError("This code ran for too long without a break, so it was stopped. Look for a loop that never ends.");
    },
  });

  // The address the link named. A history entry, not `location.hash`: a page that opens with one hears no hashchange.
  if (setup.arrive !== null && setup.arrive.at !== "") {
    try {
      history.replaceState(null, "", setup.arrive.at);
    } catch {
      // A browser that lets a sandboxed page change nothing but the part after `#`.
      location.hash = setup.arrive.at.replace(/^[^#]*/, "");
    }
  }

  // No storage in the sandbox (reading it throws): one that lasts from page to page of the project, until the page is made afresh.
  const local = new Map<string, string>(setup.arrive?.local);
  const session = new Map<string, string>(setup.arrive?.session);
  const storage = (kept: Map<string, string>): Storage => {
    const api = {
      getItem: (k: string) => kept.get(String(k)) ?? null,
      setItem: (k: string, v: string) => void kept.set(String(k), String(v)),
      removeItem: (k: string) => void kept.delete(String(k)),
      clear: () => kept.clear(),
      key: (i: number) => [...kept.keys()][i] ?? null,
    };
    return new Proxy(api as unknown as Storage, {
      get: (_t, k) => (k === "length" ? kept.size : k in api ? api[k as keyof typeof api] : typeof k === "string" ? kept.get(k) : undefined),
      set: (_t, k, v) => (kept.set(String(k), String(v)), true),
      deleteProperty: (_t, k) => (kept.delete(String(k)), true),
      has: (_t, k) => kept.has(String(k)) || k in api,
      ownKeys: () => [...kept.keys()],
      getOwnPropertyDescriptor: (_t, k) => (kept.has(String(k)) ? { value: kept.get(String(k)), enumerable: true, configurable: true, writable: true } : undefined),
    });
  };
  Object.defineProperty(window, "localStorage", { value: storage(local), configurable: true });
  Object.defineProperty(window, "sessionStorage", { value: storage(session), configurable: true });

  window.alert = (text?: unknown) => log("info", `alert: ${String(text ?? "")}`);
  window.confirm = (text?: string) => (log("info", `confirm: ${String(text ?? "")} (the preview answers OK)`), true);
  window.prompt = (text?: string, given?: string) => (log("info", `prompt: ${String(text ?? "")} (the preview answers "${given ?? ""}")`), given ?? "");

  // Whether a page called preventDefault, asked once its own listeners have run. A listener that stops the event is no matter.
  const watched = (event: Event): (() => boolean) => {
    let stopped = event.defaultPrevented;
    const own = event.preventDefault.bind(event);
    Object.defineProperty(event, "preventDefault", { value: () => ((stopped = true), own()), configurable: true });
    return () => stopped || event.defaultPrevented;
  };
  // The sandbox refuses a form before its submit event is made, so the page would never hear it: made here instead.
  const mark = (field: Element) => field.setAttribute(setup.used, "");
  // A check's typing says `change` as a field is left; a hand's marks the field by itself.
  window.addEventListener("change", (event) => !event.isTrusted && event.target instanceof Element && event.target.matches("input, select, textarea") && mark(event.target), true);
  window.addEventListener("reset", (event) => event.target instanceof HTMLFormElement && later(() => event.defaultPrevented || [...(event.target as HTMLFormElement).elements].forEach((field) => field.removeAttribute(setup.used)), 0), true);
  const heard = new WeakMap<HTMLFormElement, number>();
  const sent = (form: HTMLFormElement, by: HTMLElement | null) => tell({ kind: "left", how: "form", to: by?.getAttribute("formaction") ?? form.getAttribute("action") ?? "" });
  /** Whether the form's fields let it go, or it does not ask them. */
  const fine = (form: HTMLFormElement, by: HTMLElement | null): boolean => {
    if (form.noValidate || (by as HTMLButtonElement | null)?.formNoValidate === true) return true;
    // `minlength` speaks only of what a hand has typed, and a check's typing is a script's: held here in its place.
    const short = ([...form.elements] as HTMLInputElement[]).filter((el) => el.minLength > 0 && el.type !== "number" && el.value !== "" && el.value.length < el.minLength && el.validity.valid && el.willValidate);
    for (const el of short) el.setCustomValidity(`Please use at least ${el.minLength} characters.`);
    const goes = form.reportValidity();
    for (const el of short) el.setCustomValidity("");
    return goes;
  };
  const submit = (form: HTMLFormElement, by: HTMLElement | null, asked: number): void => {
    if ((heard.get(form) ?? -1) >= asked) return;
    // A browser calls every field used once its form is asked to go, checked or not.
    for (const field of [...form.elements]) mark(field);
    if (!fine(form, by)) return;
    const event = new SubmitEvent("submit", { bubbles: true, cancelable: true, submitter: by });
    if (!form.dispatchEvent(event)) return;
    const method = (by?.getAttribute("formmethod") ?? form.getAttribute("method") ?? "get").toLowerCase();
    if (method === "dialog") form.closest("dialog")?.close(by?.getAttribute("value") ?? undefined);
    else sent(form, by), log("info", `The form would be sent now (${method.toUpperCase()} ${by?.getAttribute("formaction") ?? form.getAttribute("action") ?? "this page"}). The preview sends nothing.`);
  };
  // Safari makes the event itself, and only then refuses the form. It has not asked for `minlength`.
  window.addEventListener(
    "submit",
    (event) => {
      if (!event.isTrusted || !(event.target instanceof HTMLFormElement)) return;
      heard.set(event.target, now());
      if (fine(event.target, event.submitter)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true,
  );
  HTMLFormElement.prototype.requestSubmit = function (by) {
    submit(this, by ?? null, now());
  };
  HTMLFormElement.prototype.submit = function () {
    sent(this, null);
    log("info", `The form would be sent now (${(this.getAttribute("method") ?? "get").toUpperCase()} ${this.getAttribute("action") ?? "this page"}). The preview sends nothing.`);
  };
  window.addEventListener(
    "click",
    (event) => {
      const at = event.target instanceof Element ? event.target : null;
      const button = at?.closest<HTMLButtonElement | HTMLInputElement>("button, input") ?? null;
      const asked = now();
      if (button !== null && /^(submit|image)$/.test(button.type) && button.form !== null && !button.disabled) {
        const stopped = watched(event);
        const form = button.form;
        // As a browser: a button the page has disabled meanwhile sends nothing, so a double click does not send twice.
        later(() => stopped() || button.disabled || submit(form, button, asked), 0);
        return;
      }
      const link = at?.closest<HTMLAnchorElement>("a[href]") ?? null;
      if (link === null) return;
      const href = (link.getAttribute("href") ?? "").trim();
      if (href.startsWith("#") || /^javascript:/i.test(href)) return;
      Event.prototype.preventDefault.call(event);
      // Whether the page stopped it itself: by the method, or by an `onclick` that returns false.
      let own = false;
      Object.defineProperty(event, "preventDefault", { value: () => (own = true), configurable: true });
      Object.defineProperty(event, "defaultPrevented", { get: () => own, configurable: true });
      const handlers: (() => void)[] = [];
      for (const node of event.composedPath() as HTMLElement[]) {
        const was = node.onclick;
        if (typeof was !== "function") continue;
        const now = function (this: HTMLElement, e: PointerEvent): unknown {
          const said: unknown = was.call(this, e);
          if (said === false) own = true;
          return said;
        } as typeof was;
        node.onclick = now;
        handlers.push(() => node.onclick === now && (node.onclick = was));
      }
      later(() => {
        for (const back of handlers) back();
        if (own) return;
        const path = href.replace(/^\.?\//, "").replace(/[?#].*$/, "");
        const at = /[?#].*$/.exec(href)?.[0] ?? "";
        // To a place on this same page: a browser stays, and says `hashchange`.
        if (path === setup.entry && at.startsWith("#") && location.search === "" && link.target !== "_blank") return void (location.hash = at);
        tell({ kind: "left", how: link.target === "_blank" ? "window" : "link", to: href });
        if (setup.paths.includes(path) && path.endsWith(".html")) tell({ kind: "open", path, arrive: { at, local: [...local], session: [...session] } });
        // In a check the page is left for good, as it is on the judge; the live preview only says so.
        else if (setup.check && link.target !== "_blank") document.documentElement.replaceChildren();
        else log("info", `The link would open ${href}. The preview stays on this page.`);
      }, 0);
    },
    true,
  );
  window.addEventListener(
    "keydown",
    (event) => {
      const field = event.target;
      if (event.key !== "Enter" || !(field instanceof HTMLInputElement) || field.form === null || /^(submit|button|reset|image|checkbox|radio|file|color|range)$/.test(field.type)) return;
      const form = field.form;
      // With a submit button the browser clicks it itself.
      if ([...form.elements].some((el) => /^(submit|image)$/.test((el as HTMLButtonElement).type))) return;
      // Without one, Enter sends a form of a single field alone.
      if ([...form.elements].filter((el) => el instanceof HTMLInputElement && /^(text|search|tel|url|email|password|date|month|week|time|datetime-local|number)$/.test(el.type)).length > 1) return;
      const stopped = watched(event);
      const asked = now();
      later(() => stopped() || submit(form, null, asked), 0);
    },
    true,
  );

  // A picture the script names by its file: the file's own copy here.
  const picture = (el: Element): void => {
    const path = (el.getAttribute("src") ?? "").replace(/^\.?\//, "");
    if (Object.hasOwn(blobs, path)) el.setAttribute("src", blobs[path]!);
  };
  new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === "attributes") picture(c.target as Element);
      for (const node of c.addedNodes) if (node instanceof Element) for (const el of [node, ...node.querySelectorAll("img")]) if (el.tagName === "IMG") picture(el);
    }
  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });

  window.addEventListener("message", (event: MessageEvent) => {
    const ask = event.data as { p?: unknown; kind?: unknown; n?: unknown; op?: WebProbeOp } | null;
    if (event.source !== studio || typeof ask !== "object" || ask === null || ask.p !== setup.id) return;
    event.stopImmediatePropagation();
    if (ask.kind === "ping") tell({ kind: "pong", n: ask.n });
    if (ask.kind === "ask" && ask.op !== undefined && probe !== null) {
      const answer = probe(ask.op);
      // A picture's or a sheet's address as the file says it, not as this frame loads it.
      const say = () => tell({ kind: "answer", n: ask.n, answer: JSON.parse(JSON.stringify(answer), (_k, v: unknown) => (typeof v === "string" ? readable(v) : v)) });
      // After what a deed brings about here (a form sent, a link followed, both a moment later): or the next deed would be asked of a page already left.
      // And after a frame: no hand is faster, and what the browser itself has queued (a dialog's `close`) comes first.
      if (ask.op.op === "act") {
        let done = false;
        const once = () => done || ((done = true), say());
        frames(() => later(once, 0));
        later(once, 100);
      } else say();
    }
  });
  window.addEventListener("load", () => tell({ kind: "loaded" }));
}

/** The shim as an expression, safe inside a script element. */
export const shimSource = (): string => `(${previewShim.toString()})`.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
