import { createElement as h, Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import "./maths.css";

/**
 * Maths in a topic's theory and cheat sheet (TP7) and in a problem's text: `$…$` in a line and `$$…$$` on lines of its
 * own, drawn as MathML, which the browser lays out and a screen reader reads out. No library: the part of TeX that
 * aptitude and machine learning need (fractions, roots, powers, indices, Greek letters, signs, accents, letter styles,
 * brackets that grow, matrices, sums with their limits, `\text`). A command it does not know is shown as written, so a
 * slip is seen and nothing is lost; TeX that is cut off is drawn as far as it goes.
 *
 * `MathText` is aptitude's: every dollar pair is maths, and each piece goes through Markdown as one of its own picture
 * markers (`[[img:m0]]`), so it may stand in a table's cell, a list or a heading, and Markdown never reads the `_` and
 * `*` inside it. A problem's text goes through `RichText` (visuals.tsx), which finds its maths more carefully
 * (maths-find.ts), fetches this file only when there is some, and asks for `full`: limits under and over a sum, the
 * space after a function's name, a minus that is a sign, primes, and a long formula in a line that scrolls.
 */

const table = (text: string): Readonly<Record<string, string>> => Object.fromEntries(text.trim().split(/\s+/).map((pair) => pair.split("=") as [string, string]));

const SIGNS: Readonly<Record<string, string>> = {
  ...table(`times=× div=÷ pm=± mp=∓ cdot=· ast=∗ star=⋆ bullet=∙ circ=∘ oplus=⊕ ominus=⊖ otimes=⊗ oslash=⊘ odot=⊙ dagger=†
    le=≤ leq=≤ leqslant=⩽ ge=≥ geq=≥ geqslant=⩾ ne=≠ neq=≠ lt=< gt=> ll=≪ gg=≫ approx=≈ equiv=≡ propto=∝ sim=∼ simeq=≃ cong=≅ asymp=≍ lesssim=≲ gtrsim=≳
    triangleq=≜ coloneqq=≔ doteq=≐ prec=≺ succ=≻ preceq=⪯ succeq=⪰ perp=⊥ parallel=∥ mid=| nmid=∤ models=⊨ vdash=⊢
    to=→ rightarrow=→ longrightarrow=⟶ leftarrow=← gets=← longleftarrow=⟵ leftrightarrow=↔ mapsto=↦ uparrow=↑ downarrow=↓ hookrightarrow=↪ leadsto=⇝
    Rightarrow=⇒ Longrightarrow=⟹ implies=⟹ Leftarrow=⇐ impliedby=⟸ Leftrightarrow=⇔ iff=⟺ therefore=∴ because=∵
    in=∈ notin=∉ ni=∋ cup=∪ cap=∩ subset=⊂ supset=⊃ subseteq=⊆ supseteq=⊇ subsetneq=⊊ setminus=∖ wedge=∧ land=∧ vee=∨ lor=∨ neg=¬ lnot=¬ forall=∀ exists=∃ nexists=∄
    ldots=… cdots=⋯ dots=… dotsc=… dotsb=⋯ vdots=⋮ ddots=⋱ angle=∠ degree=° prime=′ colon=: backslash=\\ %=% $=$ #=# &=& _=_`),
  // Aptitude's, as they were.
  implies: "⇒",
  "{": "{", "}": "}",
};
/** Signs that stand for a thing, not for what is done with it: no space around them. */
const THINGS = table("infty=∞ top=⊤ bot=⊥ partial=∂ nabla=∇ ell=ℓ emptyset=∅ varnothing=∅ hbar=ℏ aleph=ℵ Re=ℜ Im=ℑ square=□ blacksquare=■ checkmark=✓ triangle=△");
const LETTERS = table(`alpha=α beta=β gamma=γ delta=δ epsilon=ε varepsilon=ε zeta=ζ eta=η theta=θ vartheta=ϑ iota=ι kappa=κ lambda=λ mu=μ nu=ν xi=ξ omicron=ο pi=π varpi=ϖ
  rho=ρ varrho=ϱ sigma=σ varsigma=ς tau=τ upsilon=υ phi=φ varphi=φ chi=χ psi=ψ omega=ω
  Gamma=Γ Delta=Δ Theta=Θ Lambda=Λ Xi=Ξ Pi=Π Sigma=Σ Upsilon=Υ Phi=Φ Psi=Ψ Omega=Ω`);
const words = (text: string): ReadonlySet<string> => new Set(text.trim().split(/\s+/));
/** Functions named in upright letters. */
const NAMES = words(`sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh coth log ln lg exp gcd lcm mod deg dim ker hom arg det tr Tr rank diag sgn sign vec trace span
  softmax softplus sigmoid relu ReLU gelu GELU logit erf KL Var Cov Corr std mean median clip round floor ceil argsort topk Attention`);
/** Named things whose index is a limit: under them in a formula of its own. */
const LIMITS: Readonly<Record<string, string>> = { lim: "lim", max: "max", min: "min", sup: "sup", inf: "inf", limsup: "lim\u2009sup", liminf: "lim\u2009inf", argmax: "arg\u2009max", argmin: "arg\u2009min", Pr: "Pr" };
const BIG = table("sum=∑ prod=∏ coprod=∐ bigcup=⋃ bigcap=⋂ bigvee=⋁ bigwedge=⋀ bigoplus=⨁ bigotimes=⨂ bigodot=⨀ int=∫ iint=∬ iiint=∭ oint=∮");
const SPACES: Readonly<Record<string, string>> = { ",": "0.17em", thinspace: "0.17em", ";": "0.28em", ":": "0.22em", ">": "0.22em", "!": "0", " ": "0.25em", quad: "1em", qquad: "2em" };
const BRACKETS: Readonly<Record<string, string>> = {
  "{": "{", "}": "}", lbrace: "{", rbrace: "}", lbrack: "[", rbrack: "]", "|": "‖", Vert: "‖", lVert: "‖", rVert: "‖", vert: "|", lvert: "|", rvert: "|",
  langle: "⟨", rangle: "⟩", lfloor: "⌊", rfloor: "⌋", lceil: "⌈", rceil: "⌉", uparrow: "↑", downarrow: "↓", backslash: "\\",
};
const BARS = words("| ‖");
const OPENS = words("( [ { ⟨ ⌊ ⌈");
/** Marks over (or under) a letter or a group: the mark, whether it stretches, whether it is under. */
const MARKS: Readonly<Record<string, readonly [mark: string, wide?: boolean, under?: boolean]>> = {
  hat: ["ˆ"], widehat: ["ˆ", true], tilde: ["˜"], widetilde: ["˜", true], check: ["ˇ"], breve: ["˘"], dot: ["˙"], ddot: ["¨"], mathring: ["˚"], acute: ["´"], grave: ["`"],
  vec: ["→"], overrightarrow: ["→", true], overleftarrow: ["←", true], underline: ["_", true, true], overbrace: ["⏞", true], underbrace: ["⏟", true, true],
};
/** Letter styles, as MathML names them. */
type Face = "normal" | "italic" | "bold" | "bold-italic" | "monospace" | "double" | "script" | "fraktur";
const FACES: Readonly<Record<string, Face>> = {
  mathrm: "normal", rm: "normal", mathsf: "normal", mathup: "normal", mathit: "italic", mathnormal: "italic", mathbf: "bold", bf: "bold", boldsymbol: "bold-italic", bm: "bold-italic", pmb: "bold-italic",
  mathtt: "monospace", mathbb: "double", mathbbm: "double", mathds: "double", mathcal: "script", mathscr: "script", mathfrak: "fraktur",
};
/** Words inside a formula, where spaces count. */
const TEXTS: Readonly<Record<string, string>> = { text: "", textrm: "", textnormal: "", mbox: "", textsf: "", textbf: "bold", textit: "italic", emph: "italic", texttt: "monospace" };
/** Commands that change only the look, with how many groups they take: dropped. */
const DROPPED: Readonly<Record<string, number>> = {
  displaystyle: 0, textstyle: 0, scriptstyle: 0, scriptscriptstyle: 0, limits: 0, nolimits: 0, nonumber: 0, notag: 0, hline: 0, noindent: 0, centering: 0, mathstrut: 0, strut: 0, "/": 0, "-": 0,
  color: 1, textcolor: 1, colorbox: 1, label: 1, vspace: 1, hspace: 1, phantom: 1, hphantom: 1, vphantom: 1, mathop: 0, mathbin: 0, mathrel: 0, mathord: 0, mathopen: 0, mathclose: 0, smash: 0, boxed: 0,
};
const GROWN: Readonly<Record<string, string>> = { big: "1.2em", Big: "1.8em", bigg: "2.4em", Bigg: "3em" };
const FENCES: Readonly<Record<string, readonly [string, string]>> = { bmatrix: ["[", "]"], pmatrix: ["(", ")"], vmatrix: ["|", "|"], Vmatrix: ["‖", "‖"], Bmatrix: ["{", "}"], cases: ["{", ""], dcases: ["{", ""], rcases: ["", "}"] };
/** The capital letters Unicode gives a place of their own, outside the run of its style. */
const DOUBLE = table("C=ℂ H=ℍ N=ℕ P=ℙ Q=ℚ R=ℝ Z=ℤ");
const SCRIPT = table("B=ℬ E=ℰ F=ℱ H=ℋ I=ℐ L=ℒ M=ℳ R=ℛ e=ℯ g=ℊ o=ℴ");
const FRAKTUR = table("C=ℭ H=ℌ I=ℑ R=ℜ Z=ℨ");

/** A letter or a digit in a style that has letters of its own in Unicode, so it is right in every font and read out. */
function styled(c: string, face: "double" | "script" | "fraktur"): string {
  const [own, start] = face === "double" ? ([DOUBLE, 0x1d538] as const) : face === "script" ? ([SCRIPT, 0x1d49c] as const) : ([FRAKTUR, 0x1d504] as const);
  if (Object.hasOwn(own, c)) return own[c]!;
  if (/^[A-Z]$/.test(c)) return String.fromCodePoint(start + c.charCodeAt(0) - 65);
  if (/^[a-z]$/.test(c)) return String.fromCodePoint(start + 26 + c.charCodeAt(0) - 97);
  return face === "double" && /^\d$/.test(c) ? String.fromCodePoint(0x1d7d8 + Number(c)) : c;
}

type Token = { readonly kind: "cmd" | "char" | "num" | "open" | "close" | "sup" | "sub"; readonly text: string; readonly at: number; readonly end: number };

function tokens(tex: string): Token[] {
  const out: Token[] = [];
  const re = /\\([a-zA-Z]+|.)|(\d+(?:[.,]\d+)*)|([{}^_])|(\S)/gsu;
  for (const m of tex.matchAll(re)) {
    const [kind, text]: [Token["kind"], string] =
      m[1] !== undefined ? ["cmd", m[1]] : m[2] !== undefined ? ["num", m[2]] : m[3] !== undefined ? [m[3] === "{" ? "open" : m[3] === "}" ? "close" : m[3] === "^" ? "sup" : "sub", m[3]] : ["char", m[4]!];
    out.push({ kind, text, at: m.index, end: m.index + m[0].length });
  }
  return out;
}

/**
 * What was read last: a thing (a letter, a number, a group), an operator, an opening bracket, a function's name, or
 * something whose scripts are limits (a sum, `max`; a brace under a group).
 */
type Kind = "thing" | "sign" | "opening" | "name" | "limits" | "braced";
/** Where a row ends besides the end of the text. */
type Until = "close" | "right" | "cell" | "]";

class Reader {
  #at = 0;
  #kind: Kind = "opening";
  #face: Face | null = null;
  readonly #list: Token[];
  readonly #tex: string;
  readonly #full: boolean;
  constructor(tex: string, full = false) {
    this.#tex = tex;
    this.#full = full;
    this.#list = tokens(tex);
  }

  /** The whole formula: a row, or a table of rows where it has line breaks of its own. */
  all(): ReactNode[] {
    const rows = this.#rows(() => false);
    if (rows.length === 1 && rows[0]!.length === 1) return rows[0]![0]!;
    return [this.#table(rows, "lg-lines")];
  }

  row(until: Until | null = null): ReactNode[] {
    const out: ReactNode[] = [];
    this.#kind = "opening";
    while (this.#at < this.#list.length) {
      const t = this.#list[this.#at]!;
      if (until === "close" && t.kind === "close") {
        this.#at++;
        break;
      }
      if (until === "right" && t.kind === "cmd" && t.text === "right") break;
      if (until === "]" && t.text === "]" && t.kind === "char") break;
      if (until === "cell" && ((t.kind === "char" && t.text === "&") || (t.kind === "cmd" && (t.text === "\\" || t.text === "cr" || t.text === "end")))) break;
      const before = this.#kind;
      const word = this.#word();
      const base = word ?? this.#atom();
      const read = this.#scripts(base, out.length);
      // `y \log p`: a little space before a function's name too.
      if (this.#full && before === "thing" && ["name", "limits"].includes(this.#kind)) out.push(h("mspace", { key: `s${out.length}`, width: "0.17em" }));
      out.push(read);
      const kind = this.#kind as Kind;
      if (this.#full && kind === "name") out.push(this.#applied(out.length));
      // A minus after `max` or `log` belongs to what follows.
      if (kind === "name" || kind === "limits") this.#kind = "opening";
      else if (kind === "braced") this.#kind = "thing";
    }
    this.#kind = "thing";
    return out;
  }

  /** Letters in a row in a style that makes them one word (`\mathrm{softmax}`, `\mathbf{Wx}`). */
  #word(): ReactNode | null {
    const face = this.#face;
    if (face === null || face === "double" || face === "script" || face === "fraktur") return null;
    let text = "";
    for (let t = this.#list[this.#at]; t !== undefined && t.kind === "char" && /\p{L}/u.test(t.text); t = this.#list[this.#at]) {
      text += t.text;
      this.#at++;
    }
    if (text === "") return null;
    this.#kind = "thing";
    return h("mi", { mathvariant: face }, text);
  }

  /** After a function's name: "of" for a screen reader, and a little space unless a bracket or a sign follows. */
  #applied(key: number): ReactNode {
    const t = this.#list[this.#at];
    const thing = t !== undefined && (t.kind === "num" || t.kind === "open" || (t.kind === "char" && /[\p{L}|]/u.test(t.text)) || (t.kind === "cmd" && !Object.hasOwn(SIGNS, t.text) && !Object.hasOwn(SPACES, t.text) && !Object.hasOwn(BRACKETS, t.text) && !["left", "right", "end", "\\"].includes(t.text) && !/^[bB]igg?l?$/.test(t.text)));
    return h(Fragment, { key }, h("mo", null, "\u2061"), thing ? h("mspace", { width: "0.17em" }) : null);
  }

  /** A command's group, or the one thing after it. */
  #group(): ReactNode {
    const node = this.#atom();
    this.#kind = "thing";
    return node;
  }

  /** As `#group`, where a digit stands alone: `\frac12` is a half. */
  #digit(): ReactNode {
    const t = this.#list[this.#at];
    if (t?.kind !== "num" || t.text.length === 1) return this.#group();
    this.#list[this.#at] = { ...t, text: t.text.slice(1), at: t.at + 1 };
    return h("mn", null, t.text[0]);
  }

  /** The source of the group that comes next, its braces dropped; the one thing after it where it has none. */
  #raw(): string {
    const first = this.#list[this.#at];
    if (first === undefined) return "";
    this.#at++;
    if (first.kind !== "open") return first.text;
    for (let deep = 1; this.#at < this.#list.length; ) {
      const t = this.#list[this.#at++]!;
      deep += t.kind === "open" ? 1 : t.kind === "close" ? -1 : 0;
      if (deep === 0) return this.#tex.slice(first.end, t.at);
    }
    return this.#tex.slice(first.end);
  }

  /** Rows of cells up to where `ended` says, at the first `&` and `\\` outside a group. */
  #rows(ended: () => boolean): ReactNode[][][] {
    const rows: ReactNode[][][] = [[]];
    while (true) {
      rows.at(-1)!.push(this.row("cell"));
      const t = this.#list[this.#at];
      if (t === undefined || ended()) break;
      this.#at++;
      if (t.text === "&") continue;
      if (t.text === "end") {
        // An `\end` with no `\begin`: dropped with its name.
        this.#raw();
        continue;
      }
      // `\\[4pt]`: the space is dropped.
      if (this.#list[this.#at]?.text === "[" && /^\[\s*-?[\d.]+\s*(?:pt|em|ex|px|mm|cm)\s*\]/.test(this.#tex.slice(this.#list[this.#at]!.at))) while (this.#at < this.#list.length && this.#list[this.#at++]!.text !== "]");
      rows.push([]);
    }
    // A last `\\` opens no row.
    if (rows.length > 1 && rows.at(-1)!.every((cell) => cell.length === 0)) rows.pop();
    return rows;
  }

  #table(rows: readonly (readonly ReactNode[][])[], className?: string): ReactNode {
    return h("mtable", className === undefined ? null : { className }, ...rows.map((cells) => h("mtr", null, ...cells.map((cell) => h("mtd", null, ...cell)))));
  }

  /** `\begin{…}`, read past its name: a matrix, cases, lines. */
  #environment(): ReactNode {
    const name = this.#raw().replace("*", "").trim();
    if (name === "array") this.#raw();
    const face = this.#face;
    const rows = this.#rows(() => this.#list[this.#at]?.text === "end");
    if (this.#at < this.#list.length) {
      this.#at++;
      this.#raw();
    }
    this.#face = face;
    this.#kind = "thing";
    const grid = this.#table(rows, /cases$/.test(name) ? "lg-cases" : /^(?:align|gather|split|eqn|equation|multline)/.test(name) ? "lg-lines" : undefined);
    const fence = Object.hasOwn(FENCES, name) ? FENCES[name]! : null;
    return fence === null ? grid : h("mrow", null, fence[0] === "" ? null : bracket(fence[0], "prefix"), grid, fence[1] === "" ? null : bracket(fence[1], "postfix"));
  }

  /** One thing: a sign, a number, a group. */
  #atom(): ReactNode {
    const t = this.#list[this.#at++];
    const before = this.#kind;
    this.#kind = "thing";
    if (t === undefined) return h("mrow");
    const face = this.#face;
    if (t.kind === "num") {
      if (face === "double") return h("mn", { className: "lg-sym" }, [...t.text].map((c) => styled(c, face)).join(""));
      return h("mn", face === "bold" || face === "bold-italic" ? { mathvariant: "bold" } : null, t.text);
    }
    if (t.kind === "open") return h("mrow", null, ...this.row("close"));
    if (t.kind === "char") return this.#char(t.text, before);
    if (t.kind !== "cmd") return h("mtext", null, t.text);
    return this.#command(t.text, before);
  }

  #char(c: string, before: Kind): ReactNode {
    const face = this.#face;
    if (/\p{L}/u.test(c)) {
      if (face === "double" || face === "script" || face === "fraktur") return h("mi", { mathvariant: "normal", className: "lg-sym" }, styled(c, face));
      return h("mi", face === null || face === "italic" ? null : { mathvariant: face }, c);
    }
    if (c === "~") return h("mspace", { width: "0.25em" });
    this.#kind = OPENS.has(c) ? "opening" : /[)\]!'.]/.test(c) ? "thing" : "sign";
    if (this.#full && c === "|") {
      // Which side of its pair a bar is on is not known, so it takes no space; a bar is no taller than its line.
      this.#kind = before === "thing" ? "thing" : "opening";
      return h("mo", { stretchy: "false", lspace: "0", rspace: "0" }, "|");
    }
    if (c === "-" || c === "+") return this.#sign(c === "-" ? "−" : c, before);
    return h("mo", /[()[\]]/.test(c) ? this.#low() : null, c === "*" ? "∗" : c);
  }

  /** A bracket written plain is as tall as its line, as in TeX: only `\left` and `\big` make it grow. */
  #low(): { readonly stretchy: "false" } | null {
    return this.#full ? { stretchy: "false" } : null;
  }

  /** A plus or a minus: with nothing before it to add to, it belongs to what follows. */
  #sign(sign: string, before: Kind): ReactNode {
    this.#kind = "sign";
    return h("mo", this.#full && (before === "sign" || before === "opening") ? { form: "prefix", lspace: "0", rspace: "0" } : null, sign);
  }

  #command(name: string, before: Kind): ReactNode {
    if (name === "frac" || name === "dfrac" || name === "tfrac" || name === "cfrac") return h("mfrac", null, this.#digit(), this.#digit());
    if (name === "sqrt") {
      const open = this.#list[this.#at];
      if (open?.kind !== "char" || open.text !== "[") return h("msqrt", null, this.#group());
      this.#at++;
      const root = this.row("]");
      this.#at++;
      return h("mroot", null, this.#group(), h("mrow", null, ...root));
    }
    if (Object.hasOwn(TEXTS, name)) return h("mtext", TEXTS[name] === "" ? null : { mathvariant: TEXTS[name] }, plain(this.#raw()));
    if (Object.hasOwn(FACES, name)) {
      const was = this.#face;
      this.#face = FACES[name]!;
      const node = this.#styledWord() ?? this.#group();
      this.#face = was;
      return node;
    }
    if (name === "operatorname") {
      const star = this.#list[this.#at]?.text === "*";
      if (star) this.#at++;
      const text = plain(this.#raw());
      this.#kind = star || /^arg\s*(?:max|min)$/.test(text) ? "limits" : "name";
      return this.#kind === "limits" ? limited(text) : h("mi", { mathvariant: "normal" }, text);
    }
    if (name === "overline" && this.#full) return h("mover", { accent: "true" }, this.#group(), h("mo", { stretchy: "true" }, "‾"));
    if (name === "bar" || name === "overline") return h("mover", { accent: "true" }, this.#group(), h("mo", null, "¯"));
    if (Object.hasOwn(MARKS, name)) {
      const [mark, wide = false, under = false] = MARKS[name]!;
      const node = h(under ? "munder" : "mover", under ? { accentunder: "true" } : { accent: "true" }, this.#group(), h("mo", { stretchy: String(wide), ...(name === "vec" ? { className: "lg-vec" } : {}) }, mark));
      if (name.endsWith("brace")) this.#kind = "braced";
      return node;
    }
    if (name === "overset" || name === "stackrel" || name === "underset") {
      const small = this.#group();
      const base = this.#group();
      return h(name === "underset" ? "munder" : "mover", null, base, small);
    }
    if (name === "xrightarrow" || name === "xleftarrow") return h("mover", null, h("mo", { stretchy: "true" }, name === "xrightarrow" ? "→" : "←"), this.#group());
    if (name === "substack") {
      if (this.#list[this.#at]?.kind === "open") this.#at++;
      const rows: ReactNode[][][] = [];
      while (this.#at < this.#list.length) {
        const line: ReactNode[] = [];
        for (let t = this.#list[this.#at]; t !== undefined && t.kind !== "close" && !(t.kind === "cmd" && t.text === "\\"); t = this.#list[this.#at]) line.push(this.#scripts(this.#atom(), line.length));
        rows.push([line]);
        if (this.#list[this.#at++]?.kind !== "cmd") break;
      }
      return this.#table(rows, "lg-stack");
    }
    if (name === "binom" || name === "dbinom" || name === "tbinom") return h("mrow", null, h("mo", null, "("), h("mfrac", { linethickness: "0" }, this.#digit(), this.#digit()), h("mo", null, ")"));
    if (name === "begin") return this.#environment();
    if (name === "left") {
      const open = this.#edge("prefix");
      const inside = this.row("right");
      this.#at++;
      const close = this.#edge("postfix");
      this.#kind = "thing";
      return h("mrow", null, open, ...inside, close);
    }
    if (name === "right") return h("mrow");
    if (name === "middle") return this.#edge("infix");
    const grown = /^([bB]igg?)([lrm]?)$/.exec(name);
    if (grown !== null) {
      const c = this.#delimiter();
      const opening = grown[2] === "l" || (grown[2] === "" && OPENS.has(c));
      this.#kind = opening ? "opening" : grown[2] === "m" ? "sign" : "thing";
      const size = GROWN[grown[1]!];
      return h("mo", { stretchy: "true", symmetric: "true", minsize: size, maxsize: size, ...(opening ? { form: "prefix" } : {}), lspace: "0", rspace: "0" }, c);
    }
    if (name === "not") {
      const next = this.#list[this.#at++];
      const sign = next === undefined ? "" : next.kind === "cmd" ? (SIGNS[next.text] ?? `\\${next.text}`) : next.text;
      this.#kind = "sign";
      return h("mo", null, `${sign}\u0338`.normalize("NFC"));
    }
    if (name === "pmod") return h("mrow", null, h("mspace", { width: "0.5em" }), h("mo", null, "("), h("mi", { mathvariant: "normal" }, "mod"), h("mspace", { width: "0.28em" }), this.#group(), h("mo", null, ")"));
    if (name === "bmod") {
      this.#kind = "sign";
      return h("mo", { lspace: "0.28em", rspace: "0.28em" }, "mod");
    }
    if (Object.hasOwn(DROPPED, name)) {
      for (let i = 0; i < DROPPED[name]!; i++) this.#raw();
      this.#kind = before;
      return null;
    }
    if (Object.hasOwn(SPACES, name)) {
      this.#kind = before;
      return h("mspace", { width: SPACES[name] });
    }
    if (Object.hasOwn(LETTERS, name)) return h("mi", this.#face === "bold" || this.#face === "bold-italic" ? { mathvariant: "bold-italic" } : null, LETTERS[name]);
    if (Object.hasOwn(THINGS, name)) return name === "infty" ? h("mo", null, "∞") : h("mi", { mathvariant: this.#face?.startsWith("bold") ? "bold" : "normal", className: "lg-sym" }, THINGS[name]);
    if (Object.hasOwn(BIG, name)) {
      // An integral's ends stand beside it.
      const integral = name.endsWith("int");
      this.#kind = integral ? "opening" : "limits";
      return h("mo", this.#full && !integral ? { largeop: "true", movablelimits: "true" } : { largeop: "true" }, BIG[name]);
    }
    if (Object.hasOwn(BRACKETS, name) && !(name === "backslash")) {
      const c = BRACKETS[name]!;
      const opening = OPENS.has(c) || name === "lVert" || name === "lvert" || (BARS.has(c) && name[0] !== "r" && before !== "thing");
      this.#kind = opening ? "opening" : "thing";
      if (BARS.has(c)) return h("mo", { className: "lg-sym", stretchy: "false", lspace: "0", rspace: "0" }, c);
      return h("mo", this.#low(), c);
    }
    if (name === "pm" || name === "mp") return this.#sign(SIGNS[name]!, before);
    // A count, a per cent, a degree: read with what is beside it.
    if (this.#full && /^(?:[#%$&_]|degree|prime)$/.test(name)) return h("mi", { mathvariant: "normal" }, SIGNS[name]);
    if (Object.hasOwn(SIGNS, name)) {
      this.#kind = "sign";
      return h("mo", null, SIGNS[name]);
    }
    if (Object.hasOwn(LIMITS, name)) {
      if (!this.#full) return h("mi", { mathvariant: "normal" }, LIMITS[name]);
      this.#kind = "limits";
      return limited(LIMITS[name]!);
    }
    if (NAMES.has(name)) {
      this.#kind = "name";
      return h("mi", { mathvariant: "normal" }, name);
    }
    return h("mtext", null, `\\${name}`);
  }

  /** A styled group that is one word: one name, not a row of one (`\mathrm{TPR}`). */
  #styledWord(): ReactNode | null {
    if (this.#list[this.#at]?.kind !== "open") return null;
    const at = this.#at++;
    const word = this.#word();
    if (word !== null && this.#list[this.#at]?.kind === "close") {
      this.#at++;
      return word;
    }
    this.#at = at;
    return null;
  }

  /** The bracket after `\left`, `\right`, `\big`: "" for `.`, none. */
  #delimiter(): string {
    const t = this.#list[this.#at];
    if (t === undefined) return "";
    this.#at++;
    if (t.kind === "cmd") return BRACKETS[t.text] ?? SIGNS[t.text] ?? t.text;
    return t.text === "." ? "" : t.text === "<" ? "⟨" : t.text === ">" ? "⟩" : t.text;
  }

  #edge(form: "prefix" | "infix" | "postfix"): ReactNode {
    const c = this.#delimiter();
    return c === "" ? h("mrow") : bracket(c, form);
  }

  /** What was read, with the powers, indices and primes after it. */
  #scripts(first: ReactNode, key: number): ReactNode {
    let base = first;
    const kind = this.#kind;
    let sup: ReactNode = null;
    let sub: ReactNode = null;
    const wrap = () => {
      if (kind === "braced" || (this.#full && kind === "limits")) return sup !== null && sub !== null ? h("munderover", null, base, sub, sup) : sup !== null ? h("mover", null, base, sup) : sub !== null ? h("munder", null, base, sub) : base;
      return sup !== null && sub !== null ? h("msubsup", null, base, sub, sup) : sup !== null ? h("msup", null, base, sup) : sub !== null ? h("msub", null, base, sub) : base;
    };
    while (true) {
      const t = this.#list[this.#at];
      if (t === undefined) break;
      if (t.kind === "cmd" && (t.text === "limits" || t.text === "nolimits")) {
        this.#at++;
        continue;
      }
      if (this.#full && t.kind === "char" && t.text === "'") {
        let primes = "";
        while (this.#list[this.#at]?.kind === "char" && this.#list[this.#at]!.text === "'") {
          primes += "′";
          this.#at++;
        }
        const mark = h("mo", { lspace: "0", rspace: "0" }, primes);
        sup = h("mrow", null, sup ?? h("mspace", { width: "0.18em" }), mark);
        continue;
      }
      if (t.kind !== "sup" && t.kind !== "sub") break;
      this.#at++;
      this.#kind = "opening";
      const script = this.#atom();
      // A second index on the same thing (`x_i_j`) stands beside the first.
      if (t.kind === "sup") sup = sup === null ? script : h("mrow", null, sup, script);
      else sub = sub === null ? script : h("mrow", null, sub, script);
    }
    this.#kind = kind;
    return h(Fragment, { key }, wrap());
  }
}

/** A bracket as tall as what it holds. */
const bracket = (c: string, form: "prefix" | "infix" | "postfix"): ReactNode => h("mo", BARS.has(c) ? { stretchy: "true", form, lspace: "0", rspace: "0" } : { stretchy: "true" }, c);
/** A name whose index goes under it in a formula of its own. */
const limited = (text: string): ReactNode => h("mo", { movablelimits: "true", lspace: "0", rspace: "0.17em" }, text);
/** The words of a `\text`: its spaces kept at its ends, its escapes read, a `\text` in it its words. */
const plain = (raw: string): string =>
  raw
    .replace(/\\(?:text[a-z]*|mathrm|mbox)\s*\{([^{}]*)\}/g, "$1")
    .replace(/\\([_%$#&{} ])/g, "$1")
    .replace(/~/g, "\u00a0")
    .replace(/^\s+|\s+$/g, "\u00a0");

/** The formula, or its TeX where it is nested too deep to read. */
function drawnOf(tex: string, full: boolean): ReactNode[] {
  try {
    return new Reader(tex, full).all();
  } catch {
    return [h("mtext", null, tex)];
  }
}

export function Maths({ tex, block = false, full = false }: { readonly tex: string; readonly block?: boolean; readonly full?: boolean }) {
  const drawn = useMemo(() => drawnOf(tex, full), [tex, full]);
  const math = h("math", { display: block ? "block" : "inline", className: full ? "lg-math lg-full" : "lg-math" }, h("mrow", null, ...drawn));
  // A long formula scrolls in its own box, which a keyboard can reach.
  if (block) {
    return (
      <span className="lg-math-block" tabIndex={0} role="group" aria-label="Formula">
        {math}
      </span>
    );
  }
  return full && tex.length > 24 ? <LongLine>{math}</LongLine> : math;
}

/** A formula in a line that may be wider than its text on a phone, where a browser does not break it: then it scrolls. */
function LongLine({ children }: { readonly children: ReactNode }) {
  const line = useRef<HTMLSpanElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const box = line.current?.closest("p, li, td, th, dd, div");
    const math = line.current?.firstElementChild;
    if (box == null || math == null || typeof ResizeObserver === "undefined") return undefined;
    // Also when a closed hint opens: it has no width till then. Once it scrolls, its width is what there is to scroll.
    const seen = new ResizeObserver(() => setWide(box.clientWidth > 0 && Math.max(math.scrollWidth, line.current?.scrollWidth ?? 0) > box.clientWidth));
    seen.observe(box);
    return () => seen.disconnect();
  }, []);
  return (
    <span ref={line} className="lg-math-line" {...(wide ? { "data-wide": true, tabIndex: 0, role: "group", "aria-label": "Formula" } : {})}>
      {children}
    </span>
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
