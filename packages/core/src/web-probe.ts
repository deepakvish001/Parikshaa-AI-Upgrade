/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
/**
 * What a web check asks of a page, and the one function that answers it inside the page (web-checks.ts drives it).
 *
 * The same source runs in two places. In the Studio's preview it shares the page's own world, which is fine: that result
 * is only the learner's own Run. On the web judge it runs in an isolated world (packages/webjudge): it sees the same
 * document through JavaScript built-ins of its own, so nothing the page overrides (`querySelector`, `getComputedStyle`,
 * `Array.prototype`…) changes an answer, and the page cannot see the probe or what it was asked.
 *
 * `webProbe` is sent as text (`webProbeSource`), so it must stay whole: no import, no name from outside its body.
 */

/** What `webProbe` keeps of a script's hand between two deeds. */
interface Hand {
  at: Element | null;
  /** Each parent up from it, with what stood after. */
  trail: (readonly [parent: Node, next: Node | null])[];
  free: boolean;
  heard: boolean;
}

/** Which element: a CSS selector, a role with its accessible name, or a field by its label; `text` and `nth` narrow it. */
export interface WebTarget {
  readonly css?: string;
  readonly role?: string;
  /** The accessible name, whole, whatever its case and spacing. */
  readonly name?: string;
  /** A form field by its label's text. */
  readonly label?: string;
  /** Only elements whose text holds this (any case). */
  readonly text?: string;
  /** The nth match, from 0; the last with -1. The first unless given. */
  readonly nth?: number;
}

export interface WebRect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

export interface WebSeen {
  readonly tag: string;
  readonly text: string;
  readonly value: string | null;
  readonly checked: boolean | null;
  readonly disabled: boolean;
  readonly visible: boolean;
  readonly focused: boolean;
  readonly name: string;
  readonly attrs: Readonly<Record<string, string>>;
  readonly rect: WebRect;
}

export type WebA11yRule = "labels" | "alt" | "names" | "headings" | "lang" | "title" | "landmark" | "ids";
export const WEB_A11Y_RULES: readonly WebA11yRule[] = ["labels", "alt", "names", "headings", "lang", "title", "landmark", "ids"];

export type WebProbeOp =
  | { readonly op: "find"; readonly on: WebTarget; readonly style?: string; readonly pseudo?: string }
  | { readonly op: "page" }
  | { readonly op: "a11y"; readonly rule: WebA11yRule }
  /** Scrolls the element into view and says where to point: `covered` names what is on top of it, if anything is. */
  | { readonly op: "point"; readonly on: WebTarget }
  /** Where an element is on the screen as it stands, nothing scrolled: for a pointer that is on its way there. */
  | { readonly op: "place"; readonly on: WebTarget }
  /** The browser's own Run only: the judge sends real input events instead. */
  | { readonly op: "act"; readonly act: "click" | "dblclick" | "hover" | "focus" | "type" | "press"; readonly on?: WebTarget; readonly text?: string; readonly key?: string; readonly clear?: boolean }
  | { readonly op: "prepareType"; readonly on: WebTarget; readonly clear: boolean }
  | { readonly op: "select"; readonly on: WebTarget; readonly value: string };

export type WebProbeAnswer =
  | { readonly kind: "found"; readonly all: readonly WebSeen[]; readonly styles: readonly string[] }
  | { readonly kind: "page"; readonly scrollWidth: number; readonly clientWidth: number; readonly title: string }
  | { readonly kind: "a11y"; readonly bad: readonly string[] }
  | { readonly kind: "point"; readonly x: number; readonly y: number; readonly covered: string | null }
  | { readonly kind: "place"; readonly rect: WebRect; readonly width: number; readonly height: number }
  | { readonly kind: "done" }
  | { readonly kind: "error"; readonly why: "missing" | "hidden" | "disabled" | "selector" | "option" | "not_field"; readonly detail: string };

export function webProbe(input: WebProbeOp): WebProbeAnswer {
  const squash = (s: string | null | undefined): string => (s ?? "").replace(/\s+/g, " ").trim();
  const lower = (s: string | null | undefined): string => squash(s).toLowerCase();
  const isField = (el: Element): boolean => /^(input|select|textarea)$/i.test(el.tagName) && (el as HTMLInputElement).type !== "hidden";
  const textOf = (el: Element): string => squash((el as HTMLElement).innerText ?? el.textContent);
  const byIds = (ids: string): string =>
    squash(
      ids
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? "")
        .join(" "),
    );
  /** A label's own words: not what stands in a field it is wrapped around (a list's options, a text area's text). */
  const wordsOf = (node: Node): string =>
    [...node.childNodes].map((n) => (n.nodeType === 3 ? (n.textContent ?? "") : n.nodeType !== 1 || /^(select|textarea|script|style)$/i.test((n as Element).tagName) ? "" : wordsOf(n))).join("");
  const labelsOf = (el: Element): string => squash([...((el as HTMLInputElement).labels ?? [])].map(wordsOf).join(" "));
  const contentName = (el: Element): string => {
    let out = "";
    for (const node of [...el.childNodes]) {
      if (node.nodeType === 3) out += node.textContent ?? "";
      else if (node.nodeType === 1) {
        const child = node as Element;
        if (child.getAttribute("aria-hidden") === "true") continue;
        out += " " + (child.getAttribute("aria-label") ?? (child.tagName === "IMG" ? (child.getAttribute("alt") ?? "") : contentName(child))) + " ";
      }
    }
    return squash(out);
  };
  /** A page author's accessible name, by the order the standard gives; short, not the whole algorithm. */
  const nameOf = (el: Element): string => {
    const by = el.getAttribute("aria-labelledby");
    if (by !== null && byIds(by) !== "") return byIds(by);
    const own = squash(el.getAttribute("aria-label"));
    if (own !== "") return own;
    if (isField(el)) {
      const type = (el as HTMLInputElement).type;
      if (/^(submit|button|reset)$/.test(type)) return squash((el as HTMLInputElement).value) || (type === "submit" ? "Submit" : type === "reset" ? "Reset" : "");
      return labelsOf(el) || squash(el.getAttribute("title")) || squash(el.getAttribute("placeholder"));
    }
    if (el.tagName === "IMG") return squash(el.getAttribute("alt")) || squash(el.getAttribute("title"));
    if (el.tagName === "TABLE") return squash(el.querySelector("caption")?.textContent) || squash(el.getAttribute("title"));
    if (el.tagName === "FIELDSET") return squash(el.querySelector("legend")?.textContent);
    if (el.tagName === "DIALOG") return squash(el.getAttribute("title"));
    return contentName(el) || squash(el.getAttribute("title"));
  };
  const roleOf = (el: Element): string => {
    const given = squash(el.getAttribute("role")).split(" ")[0] ?? "";
    if (given !== "") return given.toLowerCase();
    const tag = el.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) return "heading";
    if (tag === "input") {
      const type = (el as HTMLInputElement).type;
      const roles: Record<string, string> = { checkbox: "checkbox", radio: "radio", range: "slider", number: "spinbutton", search: "searchbox", button: "button", submit: "button", reset: "button", image: "button", hidden: "" };
      return roles[type] ?? "textbox";
    }
    if (tag === "a") return el.hasAttribute("href") ? "link" : "";
    if (tag === "select") return (el as HTMLSelectElement).multiple || (el as HTMLSelectElement).size > 1 ? "listbox" : "combobox";
    if (tag === "section") return nameOf(el) !== "" && (el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby")) ? "region" : "";
    const inSection = (): boolean => el.parentElement?.closest("article, aside, main, nav, section") != null;
    if (tag === "header") return inSection() ? "" : "banner";
    if (tag === "footer") return inSection() ? "" : "contentinfo";
    const roles: Record<string, string> = {
      button: "button", textarea: "textbox", nav: "navigation", main: "main", aside: "complementary", article: "article", form: "form", ul: "list", ol: "list", li: "listitem",
      img: "img", table: "table", tr: "row", td: "cell", th: "columnheader", dialog: "dialog", option: "option", progress: "progressbar", output: "status", fieldset: "group", details: "group", figure: "figure", hr: "separator",
    };
    return roles[tag] ?? "";
  };
  const visible = (el: Element): boolean => {
    const box = el.getBoundingClientRect();
    if (box.width <= 0 || box.height <= 0) return false;
    if (getComputedStyle(el).visibility !== "visible") return false;
    for (let at: Element | null = el; at !== null; at = at.parentElement) {
      const style = getComputedStyle(at);
      if (style.display === "none" || Number(style.opacity) === 0) return false;
    }
    return true;
  };
  /** Whether the keyboard can stop at it: rendered, though it may be transparent, as a link that shows itself only with the focus is. */
  const rendered = (el: Element): boolean => el.checkVisibility({ visibilityProperty: true });
  const find = (on: WebTarget): Element[] => {
    const base = on.css !== undefined ? on.css : on.label !== undefined ? "input, select, textarea" : "body *";
    let all = [...document.querySelectorAll(base)];
    if (on.label !== undefined) all = all.filter((el) => isField(el) && lower(nameOf(el)) === lower(on.label));
    if (on.role !== undefined) all = all.filter((el) => roleOf(el) === on.role);
    if (on.name !== undefined) all = all.filter((el) => lower(nameOf(el)) === lower(on.name));
    if (on.text !== undefined) {
      all = all.filter((el) => lower(textOf(el)).includes(lower(on.text)));
      // By text alone, the innermost: every ancestor holds the same words.
      if (on.css === undefined && on.role === undefined) all = all.filter((el) => !all.some((x) => x !== el && el.contains(x)));
    }
    return all;
  };
  const one = (on: WebTarget): Element | undefined => {
    const all = find(on);
    const nth = on.nth ?? 0;
    return all[nth < 0 ? all.length + nth : nth];
  };
  const see = (el: Element): WebSeen => {
    const box = el.getBoundingClientRect();
    const attrs: Record<string, string> = {};
    for (const a of [...el.attributes]) attrs[a.name] = a.value.slice(0, 500);
    const field = isField(el);
    return {
      tag: el.tagName.toLowerCase(),
      text: textOf(el).slice(0, 2000),
      value: field ? String((el as HTMLInputElement).value).slice(0, 2000) : null,
      checked: field && /^(checkbox|radio)$/.test((el as HTMLInputElement).type) ? (el as HTMLInputElement).checked : null,
      disabled: el.matches(":disabled"),
      visible: visible(el),
      focused: document.activeElement === el,
      name: nameOf(el).slice(0, 300),
      attrs,
      rect: { x: box.left + scrollX, y: box.top + scrollY, w: box.width, h: box.height },
    };
  };
  const describe = (el: Element): string => {
    const cls = typeof el.className === "string" && el.className.trim() !== "" ? `.${el.className.trim().split(/\s+/)[0]}` : "";
    return `<${el.tagName.toLowerCase()}${el.id !== "" ? `#${el.id}` : cls}>`;
  };
  const target = (on: WebTarget): Element | WebProbeAnswer => {
    const el = one(on);
    if (el === undefined) return { kind: "error", why: "missing", detail: "" };
    el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" as ScrollBehavior });
    if (!visible(el)) return { kind: "error", why: "hidden", detail: describe(el) };
    if (el.matches(":disabled")) return { kind: "error", why: "disabled", detail: describe(el) };
    return el;
  };
  /** An element's middle on the screen, what a pointer would meet there, and what is in its way if anything is. */
  const middleOf = (el: Element): { readonly x: number; readonly y: number; readonly top: Element | null; readonly covered: string | null } => {
    const box = el.getBoundingClientRect();
    const x = Math.min(Math.max(box.left + box.width / 2, 0), innerWidth - 1);
    const y = Math.min(Math.max(box.top + box.height / 2, 0), innerHeight - 1);
    const top = document.elementFromPoint(x, y);
    const reaches = top === null || el.contains(top) || top.contains(el) || [...((el as HTMLInputElement).labels ?? [])].some((l) => l.contains(top));
    return { x, y, top, covered: reaches ? null : describe(top) };
  };
  const setValue = (el: HTMLInputElement, value: string): void => {
    // Past a value setter a framework or the page put on the element itself.
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(el, value);
  };
  const mouse = (el: Element, type: string, detail = 1): boolean => {
    const box = el.getBoundingClientRect();
    const Kind = type.startsWith("pointer") ? PointerEvent : MouseEvent;
    return el.dispatchEvent(new Kind(type, { bubbles: !/enter|leave/.test(type), cancelable: true, composed: true, view: window, detail, button: 0, clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 }));
  };
  /** What a person can write in key by key. */
  const isText = (el: Element): el is HTMLInputElement => el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && /^(text|search|url|tel|email|password|number)$/.test((el as HTMLInputElement).type));
  /** The words on their way into a number field: `2.` is no number yet, and the field gives it back as nothing. */
  let raw: { readonly el: Element; text: string } | null = null;
  /** One edit as a hand makes it: said to the page before and after, within `maxlength`, never in a read-only field. */
  const edit = (el: HTMLInputElement, make: (value: string, from: number, to: number) => readonly [value: string, caret: number], inputType: string, data: string | null): void => {
    if (el.readOnly || el.disabled) return;
    const had = raw?.el === el ? raw.text : el.value;
    const from = el.selectionStart ?? had.length;
    const to = el.selectionEnd ?? had.length;
    const [value, caret] = make(had, from, to);
    if (value === had || (data !== null && el.type !== "number" && el.maxLength >= 0 && value.length > el.maxLength && value.length > had.length)) return;
    if (!el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, cancelable: true, data, inputType }))) return;
    setValue(el, value);
    raw = el.type === "number" ? { el, text: value } : null;
    if (el.selectionStart !== null) el.setSelectionRange(caret, caret);
    el.dispatchEvent(new InputEvent("input", { bubbles: true, data, inputType }));
    leaving(el);
  };
  /** A browser says `change` when an edited field is left: once, however often it was edited. */
  const leaving = (el: HTMLElement): void => {
    const kept = globalThis as unknown as { __parikshaaEdited?: WeakSet<Element> };
    const edited = (kept.__parikshaaEdited ??= new WeakSet());
    if (edited.has(el)) return;
    edited.add(el);
    el.addEventListener("blur", () => (edited.delete(el), el.dispatchEvent(new Event("change", { bubbles: true }))), { once: true });
  };
  const insert = (el: HTMLInputElement, text: string) => edit(el, (v, a, b) => [v.slice(0, a) + text + v.slice(b), a + text.length], "insertText", text);
  /** A control changed at once, as by an arrow key: both events now. */
  const settled = (el: Element): void => {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  /** What a key does by itself in a control, when no script stopped it. */
  const nativeKey = (at: HTMLElement, key: string): void => {
    const up = key === "ArrowUp" || key === "ArrowRight";
    const arrow = up || key === "ArrowDown" || key === "ArrowLeft";
    if (at.tagName === "SELECT") {
      const list = at as HTMLSelectElement;
      const open = [...list.options].filter((o) => !o.disabled && !(o.parentElement as HTMLOptGroupElement).disabled);
      const i = open.findIndex((o) => o.selected);
      const to = key === "Home" ? open[0] : key === "End" ? open.at(-1) : arrow ? open[i + (key === "ArrowDown" || key === "ArrowRight" ? 1 : -1)] : undefined;
      if (to === undefined || to.selected || list.multiple) return;
      to.selected = true;
      return settled(list);
    }
    if (at.tagName !== "INPUT" && at.tagName !== "TEXTAREA") return;
    const field = at as HTMLInputElement;
    if (field.type === "radio" && arrow) {
      const group = ([...document.querySelectorAll("input[type=radio]")] as HTMLInputElement[]).filter((r) => r.name === field.name && r.form === field.form && !r.disabled && rendered(r));
      const next = group[(group.indexOf(field) + (key === "ArrowDown" || key === "ArrowRight" ? 1 : -1) + group.length) % group.length];
      if (next === undefined || next === field) return;
      next.focus();
      return next.click();
    }
    if (field.type === "range" || (field.type === "number" && (key === "ArrowUp" || key === "ArrowDown"))) {
      if (field.readOnly || (!arrow && key !== "Home" && key !== "End")) return;
      const was = field.value;
      if (key === "Home") setValue(field, field.min || "0");
      else if (key === "End") setValue(field, field.max || "100");
      else if (up) field.stepUp();
      else field.stepDown();
      raw = null;
      return field.value === was ? undefined : settled(field);
    }
    if (!isText(field)) return;
    const caret = (n: number) => field.selectionStart !== null && field.setSelectionRange(n, n);
    if (key === "Backspace") edit(field, (v, a, b) => (a === b ? [v.slice(0, Math.max(a - 1, 0)) + v.slice(b), Math.max(a - 1, 0)] : [v.slice(0, a) + v.slice(b), a]), "deleteContentBackward", null);
    else if (key === "Delete") edit(field, (v, a, b) => [v.slice(0, a) + v.slice(a === b ? b + 1 : b), a], "deleteContentForward", null);
    else if (key === "Home") caret(0);
    else if (key === "End") caret(field.value.length);
    else if (key === "ArrowLeft") caret(Math.max((field.selectionStart ?? 0) - 1, 0));
    else if (key === "ArrowRight") caret((field.selectionEnd ?? 0) + 1);
    else if (key === "Enter" && field.tagName === "TEXTAREA") insert(field, "\n");
    else if (key === "Space") insert(field, " ");
    else if (key.length === 1) insert(field, key);
  };
  /** What Tab stops at, in its order: positive `tabindex` first, by number; one radio of each group; and inside an open modal dialog alone. */
  const focusables = (): HTMLElement[] => {
    const modal = [...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1);
    const all = ([...(modal ?? document).querySelectorAll("a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]")] as HTMLElement[]).filter((el) => {
      if (el.tabIndex < 0 || el.matches(":disabled") || el.closest("[inert]") !== null || !rendered(el)) return false;
      const radio = el as HTMLInputElement;
      if (el.tagName !== "INPUT" || radio.type !== "radio" || radio.name === "") return true;
      const group = ([...document.querySelectorAll("input[type=radio]")] as HTMLInputElement[]).filter((r) => r.name === radio.name && r.form === radio.form && !r.disabled);
      return radio === (group.find((r) => r.checked) ?? group.find((r) => r === document.activeElement) ?? group[0]);
    });
    const order = (el: HTMLElement): number => (el.tabIndex > 0 ? el.tabIndex : Infinity);
    return all.map((el, i) => ({ el, i })).sort((x, y) => (order(x.el) === order(y.el) ? x.i - y.i : order(x.el) - order(y.el))).map((x) => x.el);
  };
  /**
   * What a browser remembers between two keys and a script does not: where the focus last was, so that Tab goes on from
   * there though the element has been hidden or taken away; and whether anything was done since the last Escape, for a
   * second one in a row closes a dialog whatever the page says.
   */
  const hand = ((globalThis as unknown as { __parikshaaHand?: Hand }).__parikshaaHand ??= { at: null, trail: [], free: false, heard: false });
  const remember = (el: Element | null): void => {
    if (el === null || el === document.body || el === document.documentElement) return;
    hand.at = el;
    hand.trail = [];
    for (let at: Node = el; at.parentNode !== null; at = at.parentNode) hand.trail.push([at.parentNode, at.nextSibling]);
  };
  if (input.op === "act") {
    if (!hand.heard) document.addEventListener("focusin", (event) => event.target instanceof Element && remember(event.target), true);
    hand.heard = true;
    remember(document.activeElement);
  }
  /** Where Tab goes from here. */
  const nextStop = (back: boolean): HTMLElement | undefined => {
    const all = focusables();
    const active = document.activeElement;
    const from = active !== null && active !== document.body ? active : hand.at;
    const i = from === null ? -1 : all.indexOf(from as HTMLElement);
    if (i >= 0) return all[(i + (back ? -1 : 1) + all.length) % all.length];
    let is = (_el: Element): boolean => false;
    if (from?.isConnected === true) is = (el) => (from.compareDocumentPosition(el) & (back ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING)) !== 0;
    else {
      // It was taken away: the place it left, by what still stands around it.
      const left = hand.trail.find(([parent, next]) => parent.isConnected && (next === null || next.parentNode === parent));
      if (left !== undefined) {
        const place = document.createRange();
        if (left[1] === null) place.setStart(left[0], left[0].childNodes.length);
        else place.setStartBefore(left[1]);
        is = (el) => (place.comparePoint(el, 0) >= 0) !== back;
      }
    }
    const those = all.filter((el) => el.tabIndex === 0 && is(el));
    return (back ? those.at(-1) : those[0]) ?? (back ? all.at(-1) : all[0]);
  };
  /** Focus as a pointer gives it (`byHand`), which shows no ring on a button, or as the keyboard does. */
  const focusFrom = (el: Element, byHand = false): void => {
    for (let at: Element | null = el; at !== null; at = at.parentElement) {
      if (at.matches("a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]") && !at.matches(":disabled")) return (at as HTMLElement).focus(byHand ? ({ focusVisible: at.matches("input:not([type=checkbox], [type=radio], [type=button], [type=submit], [type=reset], [type=range], [type=color], [type=file]), textarea, [contenteditable]") } as FocusOptions) : undefined);
    }
    (document.activeElement as HTMLElement | null)?.blur?.();
    remember(el);
  };

  try {
    switch (input.op) {
      case "find": {
        const every = find(input.on);
        const nth = input.on.nth;
        const picked = nth === undefined ? every : [every[nth < 0 ? every.length + nth : nth]].filter((el): el is Element => el !== undefined);
        const shown = picked.slice(0, 200);
        return { kind: "found", all: shown.map(see), styles: input.style === undefined ? [] : shown.map((el) => getComputedStyle(el, input.pseudo ?? null).getPropertyValue(input.style!).trim().slice(0, 10_000)) };
      }
      case "page":
        return { kind: "page", scrollWidth: Math.max(document.documentElement.scrollWidth, document.body?.scrollWidth ?? 0), clientWidth: document.documentElement.clientWidth, title: squash(document.title) };
      case "a11y": {
        const bad: string[] = [];
        const fields = [...document.querySelectorAll("input, select, textarea")].filter((el) => isField(el) && !/^(submit|button|reset|image)$/.test((el as HTMLInputElement).type));
        if (input.rule === "labels") {
          // A placeholder is not a label: it goes as soon as the learner types.
          for (const el of fields) if (squash(el.getAttribute("aria-label")) === "" && byIds(el.getAttribute("aria-labelledby") ?? "") === "" && labelsOf(el) === "") bad.push(describe(el));
        } else if (input.rule === "alt") {
          for (const el of [...document.querySelectorAll("img")]) if (!el.hasAttribute("alt") && el.getAttribute("role") !== "presentation") bad.push(describe(el));
        } else if (input.rule === "names") {
          for (const el of [...document.querySelectorAll("button, a[href], [role=button], input[type=submit], input[type=button]")]) if (nameOf(el) === "") bad.push(describe(el));
        } else if (input.rule === "headings") {
          let last = 0;
          const all = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")];
          if (all.filter((h) => h.tagName === "H1").length !== 1) bad.push(`<h1> x ${all.filter((h) => h.tagName === "H1").length}`);
          for (const h of all) {
            const level = Number(h.tagName[1]);
            if (level > last + 1) bad.push(`${last === 0 ? "start" : `<h${last}>`} -> <h${level}>`);
            last = level;
          }
        } else if (input.rule === "lang") {
          if (!/^[a-z]{2,3}(-|$)/i.test(document.documentElement.lang)) bad.push("<html>");
        } else if (input.rule === "title") {
          if (squash(document.title) === "") bad.push("<title>");
        } else if (input.rule === "landmark") {
          if (document.querySelectorAll("main, [role=main]").length !== 1) bad.push("<main>");
        } else {
          const seen = new Set<string>();
          for (const el of [...document.querySelectorAll("[id]")]) {
            if (seen.has(el.id)) bad.push(`#${el.id}`);
            seen.add(el.id);
          }
        }
        return { kind: "a11y", bad: bad.slice(0, 10) };
      }
      case "point": {
        const el = target(input.on);
        if (!(el instanceof Element)) return el;
        const { x, y, covered } = middleOf(el);
        return { kind: "point", x, y, covered };
      }
      case "place": {
        const el = one(input.on);
        if (el === undefined) return { kind: "error", why: "missing", detail: "" };
        if (!visible(el)) return { kind: "error", why: "hidden", detail: describe(el) };
        const box = el.getBoundingClientRect();
        return { kind: "place", rect: { x: box.left, y: box.top, w: box.width, h: box.height }, width: innerWidth, height: innerHeight };
      }
      case "prepareType": {
        const el = target(input.on);
        if (!(el instanceof Element)) return el;
        if (!isField(el) && !(el as HTMLElement).isContentEditable) return { kind: "error", why: "not_field", detail: describe(el) };
        (el as HTMLElement).focus();
        if (input.clear && isField(el) && el.tagName !== "SELECT") (el as HTMLInputElement).select();
        // Written after what is there, wherever the browser put the caret.
        else if (isText(el) && el.selectionStart !== null) el.setSelectionRange(el.value.length, el.value.length);
        return { kind: "done" };
      }
      case "select": {
        const el = target(input.on);
        if (!(el instanceof Element)) return el;
        if (el.tagName !== "SELECT") return { kind: "error", why: "not_field", detail: describe(el) };
        const option = [...(el as HTMLSelectElement).options].find((o) => o.value === input.value || squash(o.text) === input.value);
        if (option === undefined) return { kind: "error", why: "option", detail: input.value };
        (el as HTMLElement).focus();
        option.selected = true;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
        return { kind: "done" };
      }
      case "act": {
        if (input.act === "press") {
          const key = input.key ?? "";
          if (input.on !== undefined) {
            const el = target(input.on);
            if (!(el instanceof Element)) return el;
            focusFrom(el);
          }
          const at = (document.activeElement ?? document.body) as HTMLElement;
          const [mod, plain] = key.startsWith("Shift+") ? [true, key.slice(6)] : [false, key];
          const code = plain === "Space" ? " " : plain;
          const go = at.dispatchEvent(new KeyboardEvent("keydown", { key: code, bubbles: true, cancelable: true, composed: true, shiftKey: mod }));
          if (["Tab", "Enter", "Space"].includes(plain) || (plain !== "Escape" && isField(at))) hand.free = true;
          if (go && plain === "Tab") {
            nextStop(mod)?.focus({ focusVisible: true } as FocusOptions);
          } else if (go && plain === "Escape") {
            // What a browser does for a real key: the top modal dialog is asked, then closed.
            const modal = [...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1);
            if (modal !== undefined) {
              const goes = modal.dispatchEvent(new Event("cancel", { cancelable: hand.free }));
              hand.free = false;
              if (goes) modal.close("");
            }
          } else if (go && (plain === "Enter" || plain === "Space")) {
            const button = at.matches("button, summary, input[type=submit], input[type=button], input[type=reset]") || (plain === "Enter" && at.matches("a[href]")) || (plain === "Space" && at.matches("input[type=checkbox], input[type=radio]"));
            if (button) at.click();
            else if (plain === "Enter" && at.matches("input")) {
              // The form's first submit button, wherever it stands on the page; none when that one is disabled.
              const submit = [...((at as HTMLInputElement).form?.elements ?? [])].find((el) => /^(submit|image)$/.test((el as HTMLButtonElement).type));
              (submit as HTMLElement | undefined)?.click();
            } else nativeKey(at, plain);
          } else if (go) nativeKey(at, plain);
          (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keyup", { key: code, bubbles: true, cancelable: true, composed: true, shiftKey: mod }));
          return { kind: "done" };
        }
        const el = target(input.on ?? {});
        if (!(el instanceof Element)) return el;
        if (input.act === "focus") focusFrom(el);
        else if (input.act === "hover") for (const type of ["pointerover", "pointerenter", "mouseover", "mouseenter", "pointermove", "mousemove"]) mouse(el, type);
        else if (input.act === "click" || input.act === "dblclick") {
          // As on the judge: what is in the way is told, and else the click is for whatever stands there (an icon in a button; what holds an `inert` one).
          const { top, covered } = middleOf(el);
          if (covered !== null) return { kind: "error", why: "hidden", detail: covered };
          const at = top ?? el;
          hand.free = true;
          for (let n = 1; n <= (input.act === "dblclick" ? 2 : 1); n++) {
            mouse(at, "pointerdown", n);
            if (mouse(at, "mousedown", n)) focusFrom(at, true);
            mouse(at, "pointerup", n);
            mouse(at, "mouseup", n);
            if (typeof (at as HTMLElement).click === "function") (at as HTMLElement).click();
            else mouse(at, "click", n);
          }
          if (input.act === "dblclick") mouse(at, "dblclick", 2);
        } else {
          if (!isField(el) || el.tagName === "SELECT") return { kind: "error", why: "not_field", detail: describe(el) };
          const box = el as HTMLInputElement;
          box.focus();
          hand.free = true;
          if (/^(date|time|month|week|color|range|datetime-local)$/.test(box.type)) {
            // Chosen, not written: whole.
            setValue(box, input.text ?? "");
            box.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText" }));
            leaving(box);
            return { kind: "done" };
          }
          if (box.selectionStart !== null) box.setSelectionRange(input.clear === true ? 0 : box.value.length, box.value.length);
          if (input.clear === true && box.value !== "") edit(box, () => ["", 0], "deleteContentBackward", null);
          for (const ch of input.text ?? "") {
            const key = ch === "\n" ? "Enter" : ch;
            if (box.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, composed: true }))) insert(box, ch);
            box.dispatchEvent(new KeyboardEvent("keyup", { key, bubbles: true, cancelable: true, composed: true }));
          }
        }
        return { kind: "done" };
      }
    }
  } catch (error) {
    return { kind: "error", why: "selector", detail: String(error).slice(0, 200) };
  }
}

/** The probe as text, safe inside a `<script>`: an expression that is the function. */
export const webProbeSource = (): string => `(${webProbe.toString()})`.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
