import { createElement as h, Fragment, useMemo, type ReactNode } from "react";
import { Markdown } from "@parikshaa/brand/markdown";

/**
 * Maths in a topic's theory and cheat sheet (TP7): the brand's Markdown, with `$…$` in a line and `$$…$$` on lines of
 * its own drawn as MathML, which the browser lays out and a screen reader reads out. No library: the small part of TeX
 * that aptitude needs (fractions, roots, powers, indices, Greek letters, signs, brackets, `\text`). A command it does
 * not know is shown as written, so a slip is seen and nothing is lost.
 *
 * Each piece of maths goes through Markdown as one of its own picture markers (`[[img:m0]]`), so it may stand in a
 * table's cell, a list or a heading, and Markdown never reads the `_` and `*` inside it.
 */

const SIGNS: Readonly<Record<string, string>> = {
  times: "×", div: "÷", pm: "±", mp: "∓", cdot: "·", ast: "∗", le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", approx: "≈", equiv: "≡", propto: "∝", infty: "∞",
  to: "→", rightarrow: "→", Rightarrow: "⇒", implies: "⇒", therefore: "∴", because: "∵", in: "∈", cup: "∪", cap: "∩", subset: "⊂", ldots: "…", cdots: "⋯", dots: "…", angle: "∠", degree: "°", circ: "∘", mid: "|",
  "%": "%", "$": "$", "{": "{", "}": "}", "#": "#", "&": "&", "_": "_",
};
const LETTERS: Readonly<Record<string, string>> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", theta: "θ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", omega: "ω", Delta: "Δ", Sigma: "Σ", Pi: "Π", Omega: "Ω",
};
const NAMES = new Set(["sin", "cos", "tan", "log", "ln", "min", "max", "gcd", "lcm", "mod", "lim"]);
const BIG: Readonly<Record<string, string>> = { sum: "∑", prod: "∏" };
const SPACES: Readonly<Record<string, string>> = { ",": "0.17em", ";": "0.28em", ":": "0.22em", "!": "0", " ": "0.25em", quad: "1em", qquad: "2em" };

type Token = { readonly kind: "cmd" | "char" | "num" | "open" | "close" | "sup" | "sub"; readonly text: string };

function tokens(tex: string): Token[] {
  const out: Token[] = [];
  const re = /\\([a-zA-Z]+|.)|(\d+(?:[.,]\d+)*)|([{}^_])|(\S)/gs;
  for (const m of tex.matchAll(re)) {
    if (m[1] !== undefined) out.push({ kind: "cmd", text: m[1] });
    else if (m[2] !== undefined) out.push({ kind: "num", text: m[2] });
    else if (m[3] !== undefined) out.push({ kind: m[3] === "{" ? "open" : m[3] === "}" ? "close" : m[3] === "^" ? "sup" : "sub", text: m[3] });
    else out.push({ kind: "char", text: m[4]! });
  }
  return out;
}

/** The raw text of a `{…}` group in `tex` from `at` (for `\text`), where spaces count. */
function rawGroups(tex: string): string[] {
  return [...tex.matchAll(/\\text\s*\{([^{}]*)\}/g)].map((m) => m[1]!);
}

class Reader {
  #at = 0;
  readonly #list: readonly Token[];
  readonly #texts: string[];
  constructor(tex: string) {
    this.#list = tokens(tex);
    this.#texts = rawGroups(tex);
  }

  row(until: "close" | "right" | null = null): ReactNode[] {
    const out: ReactNode[] = [];
    while (this.#at < this.#list.length) {
      const t = this.#list[this.#at]!;
      if (until === "close" && t.kind === "close") {
        this.#at++;
        break;
      }
      if (until === "right" && t.kind === "cmd" && t.text === "right") break;
      out.push(this.#scripts(this.#atom(), out.length));
    }
    return out;
  }

  /** One thing: a sign, a number, a group. */
  #atom(): ReactNode {
    const t = this.#list[this.#at++];
    if (t === undefined) return h("mrow");
    if (t.kind === "num") return h("mn", null, t.text);
    if (t.kind === "open") return h("mrow", null, ...this.row("close"));
    if (t.kind === "char") return /[a-zA-Z]/.test(t.text) ? h("mi", null, t.text) : h("mo", null, t.text === "-" ? "−" : t.text === "*" ? "∗" : t.text);
    if (t.kind !== "cmd") return h("mtext", null, t.text);
    const name = t.text;
    if (name === "frac" || name === "dfrac" || name === "tfrac") return h("mfrac", null, this.#atom(), this.#atom());
    if (name === "sqrt") {
      if (this.#list[this.#at]?.text !== "[") return h("msqrt", null, this.#atom());
      this.#at++;
      const root: ReactNode[] = [];
      while (this.#at < this.#list.length && this.#list[this.#at]!.text !== "]") root.push(this.#atom());
      this.#at++;
      return h("mroot", null, this.#atom(), h("mrow", null, ...root));
    }
    if (name === "text" || name === "mathrm") {
      if (name === "mathrm") return this.#atom();
      if (this.#list[this.#at]?.kind === "open") while (this.#at < this.#list.length && this.#list[this.#at++]!.kind !== "close");
      return h("mtext", null, (this.#texts.shift() ?? "").replace(/^ | $/g, "\u00a0"));
    }
    if (name === "bar" || name === "overline") return h("mover", { accent: "true" }, this.#atom(), h("mo", null, "¯"));
    if (name === "binom") return h("mrow", null, h("mo", null, "("), h("mfrac", { linethickness: "0" }, this.#atom(), this.#atom()), h("mo", null, ")"));
    if (name === "left") {
      const open = this.#edge();
      const inside = this.row("right");
      this.#at++;
      return h("mrow", null, open, ...inside, this.#edge());
    }
    if (Object.hasOwn(SPACES, name)) return h("mspace", { width: SPACES[name] });
    if (Object.hasOwn(LETTERS, name)) return h("mi", null, LETTERS[name]);
    if (Object.hasOwn(BIG, name)) return h("mo", { largeop: "true" }, BIG[name]);
    if (Object.hasOwn(SIGNS, name)) return h("mo", null, SIGNS[name]);
    if (NAMES.has(name)) return h("mi", { mathvariant: "normal" }, name);
    return h("mtext", null, `\\${name}`);
  }

  #edge(): ReactNode {
    const t = this.#list[this.#at++];
    return t === undefined || t.text === "." ? h("mrow") : h("mo", { stretchy: "true" }, t.text);
  }

  /** What was read, with the powers and indices after it. */
  #scripts(base: ReactNode, key: number): ReactNode {
    let sup: ReactNode = null;
    let sub: ReactNode = null;
    for (let t = this.#list[this.#at]; t !== undefined && (t.kind === "sup" || t.kind === "sub"); t = this.#list[this.#at]) {
      this.#at++;
      if (t.kind === "sup") sup = this.#atom();
      else sub = this.#atom();
    }
    const whole = sup !== null && sub !== null ? h("msubsup", null, base, sub, sup) : sup !== null ? h("msup", null, base, sup) : sub !== null ? h("msub", null, base, sub) : base;
    return h(Fragment, { key }, whole);
  }
}

export function Maths({ tex, block = false }: { readonly tex: string; readonly block?: boolean }) {
  const drawn = useMemo(() => new Reader(tex).row(), [tex]);
  const math = h("math", { display: block ? "block" : "inline", className: "lg-math" }, h("mrow", null, ...drawn));
  // A long formula scrolls in its own box, which a keyboard can reach.
  return block ? (
    <span className="lg-math-block" tabIndex={0} role="group" aria-label="Formula">
      {math}
    </span>
  ) : (
    math
  );
}

/** A text cut into its maths and the Markdown around it, each piece of maths left as a marker. */
export function splitMaths(source: string): { readonly md: string; readonly maths: readonly { readonly tex: string; readonly block: boolean }[] } {
  const maths: { tex: string; block: boolean }[] = [];
  const mark = (tex: string, block: boolean) => `[[img:m${maths.push({ tex, block }) - 1}]]`;
  // Code first, then what is escaped: neither holds maths. A text's own picture markers have no picture here.
  const md = source.replace(/(```[\s\S]*?(?:```|$)|`[^`\n]*`)|\\\$|\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g, (whole, code: string | undefined, block: string | undefined, line: string | undefined) =>
    code !== undefined ? code : block !== undefined ? `\n\n${mark(block, true)}\n\n` : line !== undefined ? mark(line, false) : "$",
  );
  return { md, maths };
}

/** Markdown with maths. */
export function MathText({ source, headingBase = 3, className }: { readonly source: string; readonly headingBase?: number; readonly className?: string }) {
  const { md, maths } = useMemo(() => splitMaths(source), [source]);
  return (
    <Markdown
      source={md}
      headingBase={headingBase}
      {...(className === undefined ? {} : { className })}
      embeds={{
        media: (key) => {
          const piece = maths[Number(/^m(\d+)$/.exec(key)?.[1] ?? NaN)];
          return piece === undefined ? null : <Maths {...piece} />;
        },
      }}
    />
  );
}

/** One line of a cheat sheet: a cell, a list's line. Paragraph marks are not wanted around it. */
export function MathLine({ text }: { readonly text: string }) {
  return <MathText source={text} className="lg-line" />;
}
