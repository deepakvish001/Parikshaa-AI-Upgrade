import { webFileKind, type WebFiles } from "@parikshaa/core/web";

/**
 * The focus in a check's page where the browser gives a script none. Safari lets no script move the focus inside a frame
 * of another origin that no hand has touched, and a check's frame is one: Tab, a key or a dialog would do nothing there,
 * and a right answer would fail in Run. There the page keeps the focus itself: `document.activeElement`, the four events,
 * and marks which the page's sheets take as they take `:focus` (`takesFocusMarks`). Where the browser gives the focus,
 * none of this does anything.
 */
const MARK = "data-parikshaa-focus";
const WITHIN = "data-parikshaa-within";

/** Runs in the page before any script of its own, sent as text: it must stay whole, with no name from outside its body. */
export function standInFocus(mark: string, within: string): void {
  type Can = HTMLElement;
  const real = Object.getOwnPropertyDescriptor(Document.prototype, "activeElement")!.get!;
  const native = (): Element | null => real.call(document) as Element | null;
  const base = [HTMLElement.prototype, SVGElement.prototype] as unknown as Can[];
  const focusOf = HTMLElement.prototype.focus;
  const blurOf = HTMLElement.prototype.blur;
  let refused: boolean | null = null;
  let at: Can | null = null;
  let ring = false;

  /** Whether this browser gives a script no focus here: tried once, on a button of ours. */
  const refuses = (): boolean => {
    if (refused !== null) return refused;
    const own = native();
    if (own !== null && own !== document.body && own !== document.documentElement) return (refused = false);
    const button = document.createElement("button");
    document.documentElement.append(button);
    focusOf.call(button);
    refused = native() !== button;
    button.remove();
    return refused;
  };
  const free = (el: Element): boolean => {
    const modal = [...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1);
    return el.isConnected && !el.matches(":disabled") && el.closest("[inert]") === null && el.checkVisibility({ visibilityProperty: true }) && (modal === undefined || modal.contains(el));
  };
  const takes = (el: Element): boolean => el.matches("a[href], area[href], button, input:not([type=hidden]), select, textarea, summary, iframe, [tabindex], [contenteditable]:not([contenteditable=false])") && free(el);
  const paint = (): void => {
    for (const el of document.querySelectorAll(`[${mark}], [${within}]`)) {
      el.removeAttribute(mark);
      el.removeAttribute(within);
    }
    at?.setAttribute(mark, ring ? "ring" : "");
    for (let el: Element | null = at; el !== null; el = el.parentElement) el.setAttribute(within, "");
  };
  const say = (el: Element, type: string, other: Element | null) => el.dispatchEvent(new FocusEvent(type, { bubbles: type.length > 5, composed: true, view: window, relatedTarget: other }));
  /** Who has the focus: no one once it was hidden, disabled or taken away, as in a browser, which says nothing of it. */
  const active = (): Can | null => {
    if (at !== null && !free(at)) {
      at = null;
      paint();
    }
    return at;
  };
  const move = (to: Can | null, shown: boolean): void => {
    const was = active();
    if (was === to) return;
    at = null;
    paint();
    if (was !== null) {
      say(was, "blur", to);
      say(was, "focusout", to);
      // A listener has moved it on, or taken away where it was going.
      if (at !== null || (to !== null && !takes(to))) return;
    }
    if (to === null) return;
    at = to;
    ring = shown;
    paint();
    say(to, "focus", was);
    if (at === to) say(to, "focusin", was);
  };
  const writes = (el: Element): boolean => el.matches("textarea, [contenteditable], input:not([type=checkbox], [type=radio], [type=button], [type=submit], [type=reset], [type=range], [type=color], [type=file], [type=image])");
  Object.defineProperty(document, "activeElement", { configurable: true, get: () => active() ?? native() });
  for (const proto of base) {
    proto.focus = function (this: Can, options?: FocusOptions & { readonly focusVisible?: boolean }) {
      focusOf.call(this, options);
      if (native() === this || !takes(this) || !refuses()) return;
      const was = active();
      move(this, options?.focusVisible ?? (writes(this) || was === null || ring));
      if (options?.preventScroll !== true) this.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    proto.blur = function (this: Can) {
      if (active() === this) move(null, false);
      else blurOf.call(this);
    };
  }

  // A dialog takes the focus as it opens, and gives it back as it closes.
  const back = new WeakMap<HTMLDialogElement, Element | null>();
  const { showModal, show, close } = HTMLDialogElement.prototype;
  for (const [name, open] of [["showModal", showModal], ["show", show]] as const) {
    HTMLDialogElement.prototype[name] = function () {
      const was = active();
      const shown = this.open;
      open.call(this);
      if (shown || this.contains(native()) || !refuses()) return;
      back.set(this, was);
      const first = [this.querySelector<HTMLElement>("[autofocus]"), ...this.querySelectorAll<HTMLElement>("*")].find((el) => el !== null && el.tabIndex >= 0 && takes(el));
      if (first !== undefined && first !== null) return first.focus();
      // Nothing in it takes the focus: the dialog itself does.
      const own = this.getAttribute("tabindex");
      this.setAttribute("tabindex", "-1");
      this.focus();
      if (own === null) this.removeAttribute("tabindex");
      else this.setAttribute("tabindex", own);
    };
  }
  HTMLDialogElement.prototype.close = function (value?: string) {
    const to = back.get(this);
    back.delete(this);
    if (value === undefined) close.call(this);
    else close.call(this, value);
    if (to instanceof HTMLElement && !this.open) to.focus();
  };

  // A script that looks for `:focus` finds the marks too.
  const marked = (selector: unknown): unknown => (typeof selector !== "string" || !selector.includes(":focus") || active() === null ? selector : selector.replace(/:focus(-visible|-within)?(?![\w-])/g, (_all, kind?: string) => (kind === "-within" ? `[${within}]` : kind === "-visible" ? `[${mark}=ring]` : `[${mark}]`)));
  for (const [proto, names] of [[Element.prototype, ["matches", "closest", "querySelector", "querySelectorAll"]], [Document.prototype, ["querySelector", "querySelectorAll"]]] as const) {
    for (const name of names) {
      const holder = proto as unknown as Record<string, (selector: unknown) => unknown>;
      const own = holder[name]!;
      holder[name] = function (this: unknown, selector: unknown) {
        return own.call(this, marked(selector));
      };
    }
  }
  // The browser's own ring, in a layer: any rule of the page's goes before it.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`@layer parikshaa { :where([${mark}=ring]) { outline: auto 1px } }`);
  document.adoptedStyleSheets = [sheet];
}

/** The probe a check's page gets, with the stand-in put in first. */
export const withFocus = (probe: string): string => `((${standInFocus.toString()})("${MARK}","${WITHIN}"),${probe})`.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");

/** `:where` keeps each rule as strong as it was written. */
const sheet = (css: string): string =>
  css.replace(/:focus(-visible|-within)?(?![\w-])/gi, (name, kind?: string) => `:is(${name},:where([${kind?.toLowerCase() === "-within" ? WITHIN : kind === undefined ? MARK : `${MARK}=ring`}]))`);

/** The files as a check's page has them: its sheets take the marks as well. */
export const takesFocusMarks = (files: WebFiles): WebFiles =>
  Object.fromEntries(
    Object.entries(files).map(([path, text]) => {
      const kind = webFileKind(path);
      if (kind === "css") return [path, sheet(text)];
      if (kind !== "html") return [path, text];
      return [path, text.replace(/<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script\b[^>]*>|(<style\b[^>]*>)([\s\S]*?)(?=<\/style)/gi, (all, open?: string, css?: string) => (open === undefined ? all : `${open}${sheet(css ?? "")}`))];
    }),
  );
