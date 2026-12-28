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
  const focusables = (): HTMLElement[] =>
    ([...document.querySelectorAll("a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]")] as HTMLElement[]).filter((el) => el.tabIndex >= 0 && !el.matches(":disabled") && visible(el));
  const focusFrom = (el: Element): void => {
    for (let at: Element | null = el; at !== null; at = at.parentElement) {
      if (at.matches("a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]") && !at.matches(":disabled")) return (at as HTMLElement).focus();
    }
    (document.activeElement as HTMLElement | null)?.blur?.();
  };

  try {
    switch (input.op) {
      case "find": {
        const every = find(input.on);
        const nth = input.on.nth;
        const picked = nth === undefined ? every : [every[nth < 0 ? every.length + nth : nth]].filter((el): el is Element => el !== undefined);
        const shown = picked.slice(0, 200);
        return { kind: "found", all: shown.map(see), styles: input.style === undefined ? [] : shown.map((el) => getComputedStyle(el, input.pseudo ?? null).getPropertyValue(input.style!).trim()) };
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
        const box = el.getBoundingClientRect();
        const x = Math.min(Math.max(box.left + box.width / 2, 0), innerWidth - 1);
        const y = Math.min(Math.max(box.top + box.height / 2, 0), innerHeight - 1);
        const top = document.elementFromPoint(x, y);
        const reaches = top === null || el.contains(top) || top.contains(el) || [...((el as HTMLInputElement).labels ?? [])].some((l) => l.contains(top));
        return { kind: "point", x, y, covered: reaches ? null : describe(top) };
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
          if (go && plain === "Tab") {
            const all = focusables();
            const i = all.indexOf(at);
            all[(i + (mod ? -1 : 1) + all.length) % Math.max(all.length, 1)]?.focus();
          } else if (go && plain === "Escape") {
            // What a browser does for a real key: the top modal dialog is asked, then closed.
            const modal = [...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1);
            if (modal?.dispatchEvent(new Event("cancel", { cancelable: true })) === true) modal.close();
          } else if (go && (plain === "Enter" || plain === "Space")) {
            const button = at.matches("button, summary, input[type=submit], input[type=button], input[type=reset]") || (plain === "Enter" && at.matches("a[href]")) || (plain === "Space" && at.matches("input[type=checkbox], input[type=radio]"));
            if (button) at.click();
            else if (plain === "Enter" && at.matches("input")) {
              const form = (at as HTMLInputElement).form;
              const submit = form?.querySelector<HTMLElement>("button:not([type]), button[type=submit], input[type=submit]");
              if (submit != null) submit.click();
            }
          }
          (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keyup", { key: code, bubbles: true, cancelable: true, composed: true, shiftKey: mod }));
          return { kind: "done" };
        }
        const el = target(input.on ?? {});
        if (!(el instanceof Element)) return el;
        if (input.act === "focus") focusFrom(el);
        else if (input.act === "hover") for (const type of ["pointerover", "pointerenter", "mouseover", "mouseenter", "pointermove", "mousemove"]) mouse(el, type);
        else if (input.act === "click" || input.act === "dblclick") {
          for (let n = 1; n <= (input.act === "dblclick" ? 2 : 1); n++) {
            mouse(el, "pointerdown", n);
            if (mouse(el, "mousedown", n)) focusFrom(el);
            mouse(el, "pointerup", n);
            mouse(el, "mouseup", n);
            if (typeof (el as HTMLElement).click === "function") (el as HTMLElement).click();
            else mouse(el, "click", n);
          }
          if (input.act === "dblclick") mouse(el, "dblclick", 2);
        } else {
          if (!isField(el) || el.tagName === "SELECT") return { kind: "error", why: "not_field", detail: describe(el) };
          const box = el as HTMLInputElement;
          box.focus();
          if (input.clear === true && box.value !== "") {
            setValue(box, "");
            box.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }));
          }
          // A browser says `change` when an edited field is left.
          box.addEventListener("blur", () => box.dispatchEvent(new Event("change", { bubbles: true })), { once: true });
          const whole = /^(date|time|month|week|color|range|datetime-local)$/.test(box.type);
          for (const ch of whole ? [input.text ?? ""] : [...(input.text ?? "")]) {
            if (!box.dispatchEvent(new KeyboardEvent("keydown", { key: ch, bubbles: true, cancelable: true }))) continue;
            setValue(box, whole ? ch : box.value + ch);
            box.dispatchEvent(new InputEvent("input", { bubbles: true, data: ch, inputType: "insertText" }));
            box.dispatchEvent(new KeyboardEvent("keyup", { key: ch, bubbles: true, cancelable: true }));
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
