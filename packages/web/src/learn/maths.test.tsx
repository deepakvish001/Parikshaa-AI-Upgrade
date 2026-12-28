import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { act, render, screen, waitFor } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { splitMarkers } from "@parikshaa/core/markers";
import type { Problem } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, SITE } from "./fake-api.tsx";
import { PROBLEM_EXTRAS } from "./fixtures-tp1.ts";
import { cutMaths, looksMaths } from "./maths-find.ts";
import { Maths } from "./maths.tsx";
import { RichSourcesProvider, RichText, type RichSources } from "./visuals.tsx";

/**
 * Maths in a problem's text: what is maths and what is only a dollar (maths-find.ts), over cases and over every text
 * of content/launch; the TeX reader (maths.tsx); and the problem page drawing it, beside its pictures.
 */

const T = String.raw;
const found = (text: string) => cutMaths(text).maths.map((m) => m.tex);
/** A formula's MathML, without the class and the outer row. */
const ml = (tex: string, block = false): string => {
  const { container, unmount } = render(<Maths tex={tex} block={block} full />);
  const html = container.querySelector("math > mrow")!.innerHTML;
  unmount();
  return html;
};
const words = (tex: string): string => {
  const { container, unmount } = render(<Maths tex={tex} full />);
  const text = container.textContent!.replaceAll("\u2061", "");
  unmount();
  return text;
};

describe("what is maths", () => {
  it.each([
    ["$n$ rows and $x$", ["n", "x"]],
    ["rate $0.5$.", ["0.5"]],
    [T`$X \in \mathbb{R}^{n \times d}$`, [T`X \in \mathbb{R}^{n \times d}`]],
    ["the $k$th of $x_i$, $x_{max}$, $f(x) = 2x + 1$, $[0, 1)$", ["k", "x_i", "x_{max}", "f(x) = 2x + 1", "[0, 1)"]],
    [T`- $1 \le n \le 10^5$`, [T`1 \le n \le 10^5`]],
    [T`costs $5, so $\text{cost} = 5$`, [T`\text{cost} = 5`]],
    [T`$\text{fee} = \$5$`, [T`\text{fee} = \$5`]],
    ["a\n\n$$\ny^2\n$$\n\nb", ["\ny^2\n"]],
    // Lines of the ML problems.
    [T`$$p(x) = x^{a} \, e^{-b x}$$`, [T`p(x) = x^{a} \, e^{-b x}`]],
    [T`$$A_k(i) = p_i^{\,k}$$`, [T`A_k(i) = p_i^{\,k}`]],
    [T`$$x_0,\ x_1,\ x_0 x_0,\ x_0 x_1,\ x_1 x_1$$`, [T`x_0,\ x_1,\ x_0 x_0,\ x_0 x_1,\ x_1 x_1`]],
    [T`slopes $(1 - h_{t,i}^2) \, U_{ji}$ and $z_{power}\, s_1$`, [T`(1 - h_{t,i}^2) \, U_{ji}`, T`z_{power}\, s_1`]],
    ["row of $Z_L$, $H_L$; $AUC_A$ and $AUC_B$", ["Z_L", "H_L", "AUC_A", "AUC_B"]],
    ["within 1 of $E^*$, $mean_j$ and $lo_j$", ["E^*", "mean_j", "lo_j"]],
    ["$I(X; Y)$ and $I(X_a, X_b; Y)$, $q(x) = N(x; m, s)$", ["I(X; Y)", "I(X_a, X_b; Y)", "q(x) = N(x; m, s)"]],
    ["the marks $'$ stand for the new rows; $e = 2.718...$ is the base", ["'", "e = 2.718..."]],
    ["the sign $*$ means a sliding sum, $+$ a plain one", ["*", "+"]],
    ["a\n\n$$\nx = y +\n$$", ["\nx = y +\n"]],
  ])("%s", (text, maths) => expect(found(text)).toEqual(maths));

  it.each([
    "$5 and $10", "costs $5", "₹500", "from $5-$10 or $5/$10", "a$b$ and $a$b", "${x}$ and `${y}`", "${a}${b}", "$HOME and $PATH", "$HOME:$PATH", "$HOME/bin$", "$1, $2, $3", "$1/$2 $#$?$$",
    "kill $$ or echo $$", "a$|^b$", "^a$|^b$", "$out)} codes: {join($", "$?$", "$!$", "$#$", "$@$", "echo $* and $#", "$total$", "$AUC$", "$MY_VAR$", "$user_id$", "$PATH:$HOME/bin:$x", "$(cd a; ls)$", "$a; $b", "$out...$", T`$my\ file$`, "$'\\n'", "$name's $5", "from $5, $6; $7", "$$\nBEGIN\n  RETURN 1;\nEND\n$$", "$$\nset the total to 5\n$$", "$$\n${x} = 1\n$$", "$$\nHOME\n$$",
    "`$x$` and ``$y$``", "```sh\necho $x$\n```", "~~~\n$x$\n~~~", T`\$x\$ and \$5`, "$ x $", "$x\ny$", "$a $b", "$$\n\n$$", "$ $", "$$$$", "$",
  ])("not in %s: the text stays as it is", (text) => expect(cutMaths(text)).toEqual({ md: text, maths: [], key: "tex-" }));

  it("reads what is between two dollars", () => {
    expect(["x", "10", "2n", "n - 1", T`\alpha`, "a^2 + b^2", "P(A|B)"].map(looksMaths)).not.toContain(false);
    expect(["", "HOME", "five or six", "{x}", "x)", "1,", 'a"b'].map(looksMaths)).not.toContain(true);
  });

  it("is quick on a long text with a dollar and a backtick at every step", () => {
    const at = performance.now();
    cutMaths("$a ` $$b\n".repeat(3000));
    expect(performance.now() - at).toBeLessThan(2000);
  });

  it("finds none in any text a learner reads in content/launch, outside the tracks that write formulas", () => {
    const ROOT = join(__dirname, "../../../../content/launch");
    /** What a page draws through RichText: not a dry run's script, a test's input or a program. */
    const SKIP = new Set(["visuals", "test_plan", "tests", "solutions", "solver", "starter", "code"]);
    const hits: string[] = [];
    let dollars = 0;
    const see = (value: unknown, at: string): void => {
      if (typeof value === "string") {
        if (!value.includes("$")) return;
        dollars++;
        if (found(value).length > 0) hits.push(`${at}: ${found(value)[0]}`);
      } else if (Array.isArray(value)) value.forEach((v) => see(v, at));
      else if (value !== null && typeof value === "object") for (const [k, v] of Object.entries(value)) if (!SKIP.has(k)) see(v, `${at}.${k}`);
    };
    const walk = (dir: string): void => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, e.name);
        if (e.isDirectory()) walk(path);
        else if (e.name.endsWith(".md") && e.name === e.name.toLowerCase()) see(readFileSync(path, "utf8"), path);
        else if (e.name === "item.json" && statSync(path).size < 5e6) see(JSON.parse(readFileSync(path, "utf8")), path);
      }
    };
    // Their dollars are money, variables, templates and patterns. A track that starts to write formulas leaves the list.
    for (const track of [...Array.from({ length: 14 }, (_, i) => `S${i}`), "C", "CPP", "JAVA", "PYTHON", "JAVASCRIPT", "SHELL", "SQL", "CLASSICS", "CODEQUIZ", "COMPANIES", "CONCURRENCY", "CORECS", "PANDAS"]) walk(join(ROOT, track));
    expect(dollars).toBeGreaterThan(100);
    expect(hits).toEqual([]);
  }, 120_000);
});

describe("the TeX reader", () => {
  it("draws accents, letter styles and signs", () => {
    expect(ml(T`\hat{y}`)).toContain('<mover accent="true"><mrow><mi>y</mi></mrow><mo stretchy="false">ˆ</mo></mover>');
    expect(words(T`\bar x \tilde x \vec x \dot x \widehat{ab} \overline{ab}`)).toBe("x¯x˜x→x˙abˆab‾");
    expect(words(T`\mathbb{R}\mathbb{E}\mathbb N\mathbb{Z}\mathbb{P}\mathbb{1}`)).toBe("ℝ𝔼ℕℤℙ𝟙");
    expect(words(T`\mathcal{L}\mathcal{N}`)).toBe("ℒ𝒩");
    expect(ml(T`\mathbf{w}^\top`)).toBe('<msup><mi mathvariant="bold">w</mi><mi mathvariant="normal" class="lg-sym">⊤</mi></msup>');
    expect(ml(T`\boldsymbol{\theta}`)).toContain('<mi mathvariant="bold-italic">θ</mi>');
    expect(ml(T`\mathrm{TPR}`)).toBe('<mi mathvariant="normal">TPR</mi>');
    expect(words(T`\partial \nabla \odot \otimes \oplus \|x\| \lVert x \rVert \langle a, b \rangle \lfloor x \rfloor \lceil x \rceil`)).toBe("∂∇⊙⊗⊕‖x‖‖x‖⟨a,b⟩⌊x⌋⌈x⌉");
    expect(words(T`\forall\exists\notin\subseteq\supset\emptyset\setminus\wedge\vee\neg\lnot\mapsto\leftarrow\leftrightarrow\Leftrightarrow\iff\gets\sim\simeq\cong\ll\gg\perp\parallel\star\bullet\prime\#`)).toBe("∀∃∉⊆⊃∅∖∧∨¬¬↦←↔⇔⟺←∼≃≅≪≫⊥∥⋆∙′#");
    expect(words(T`\ell\eta\zeta\kappa\nu\xi\chi\psi\Gamma\Theta\Lambda\Phi\Psi\Xi\varepsilon\varphi\vartheta\iota\upsilon`)).toBe("ℓηζκνξχψΓΘΛΦΨΞεφϑιυ");
  });

  it("reads words with their spaces, a text in a text, code and an operator's name", () => {
    expect(words(T`\text{a \text{b} c}\text{ d}`)).toBe("a b c\u00a0d");
    expect(ml(T`\texttt{my\_var}`)).toBe('<mtext mathvariant="monospace">my_var</mtext>');
    expect(ml(T`\operatorname{softmax}(z)`)).toMatch(/^<mi mathvariant="normal">softmax<\/mi><mo>\u2061<\/mo><mo stretchy="false">\(/);
    // Known names, and an unknown one as written.
    expect(words(T`\exp \tanh \softmax \nosuch`)).toBe(T`exptanhsoftmax\nosuch`);
  });

  it("puts limits under and over a sum, max, argmax and lim, and not beside a letter", () => {
    expect(ml(T`\sum_{i=1}^{n} x_i`, true)).toMatch(/^<munderover><mo largeop="true" movablelimits="true">∑<\/mo>/);
    expect(ml(T`\max_j z_j`)).toMatch(/^<munder><mo movablelimits="true"[^>]*>max<\/mo><mi>j<\/mi><\/munder>.*<msub>/);
    expect(ml(T`\argmax_x`)).toContain("arg\u2009max");
    expect(ml(T`\arg\min_{x}`)).toContain("<munder>");
    expect(ml(T`\sum\limits_{i} \displaystyle \color{red} x`)).toMatch(/^<munder>.*<mi>x<\/mi>$/);
    expect(ml(T`\int_0^1 x`)).toMatch(/^<msubsup>/);
    expect(ml(T`\underbrace{a+b}_{\text{two}}`)).toMatch(/^<munder><munder accentunder="true">.*⏟<\/mo><\/munder><mrow><mtext>two<\/mtext><\/mrow><\/munder>$/);
    expect(ml(T`\underset{x}{y} \overset{x}{y}`)).toBe("<munder><mrow><mi>y</mi></mrow><mrow><mi>x</mi></mrow></munder><mover><mrow><mi>y</mi></mrow><mrow><mi>x</mi></mrow></mover>");
  });

  it("grows brackets with left, right and big, and draws matrices, cases and lines", () => {
    expect(ml(T`\left\| \frac{a}{b} \right\|`)).toMatch(/<mo stretchy="true" form="prefix"[^>]*>‖.*<mo stretchy="true" form="postfix"[^>]*>‖/);
    expect(words(T`\left\{ x \right.`)).toBe("{x");
    expect(words(T`\big[ x \Bigr) \left\langle a \middle| b \right\rangle`)).toBe("[x)⟨a|b⟩");
    expect(ml(T`\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}`)).toBe('<mrow><mo stretchy="true">[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo stretchy="true">]</mo></mrow>');
    expect(words(T`f = \begin{cases} x & x > 0 \\ 0 & \text{else} \end{cases}`)).toBe("f={xx>00else");
    expect(ml(T`\begin{aligned} a &= b \\ &= c \end{aligned}`)).toContain('<mtable class="lg-lines">');
    expect(ml(T`a \\ b`, true).match(/<mtr>/g)).toHaveLength(2);
    expect(ml(T`\sum_{\substack{i \\ j}}`)).toContain('class="lg-stack"');
  });

  it("tells a sign from a difference, and reads primes and a half", () => {
    expect(ml("x - 1")).toContain("<mo>−</mo>");
    expect(ml("= -1")).toContain('<mo form="prefix" lspace="0" rspace="0">−</mo>');
    expect(words("f''(x)")).toBe("f′′(x)");
    expect(ml(T`\frac12`)).toBe("<mfrac><mn>1</mn><mn>2</mn></mfrac>");
  });

  it("never throws or hangs on TeX that is cut off", () => {
    const whole = T`\left( \frac{\hat{x}_i^2}{\sqrt[3]{y}} \right) \begin{bmatrix} a & b \\ c \end{bmatrix} \underbrace{x}_{\text{a}} \mathbf{x} \operatorname*{arg}_x \big| \not= \binom{a}{b} \substack{a \\ b} \xrightarrow{a} \pmod{2} f'^2 \color{red}`;
    for (let i = 0; i <= whole.length; i++) {
      ml(whole.slice(0, i));
      ml(whole.slice(i));
    }
    for (const bad of [T`\frac`, "x_", "^", "}", "{{{", T`\end{x} a & b`, T`\begin`, T`\right)`, "\\", "&", T`\\`, "[", T`\sqrt[`, "constructor", T`\constructor`, T`\begin{constructor}a\end{constructor}`]) ml(bad);
    // Too deep to read: the TeX itself.
    expect(words("{".repeat(20_000))).toContain("{{{");
  });
});

const SOURCES = { owner: null, visuals: [], lang: "en", media: [{ key: "graph", kind: "figure", alt: "The loss falls", url: "https://cdn/x.webp", width: 100, height: 50 }] } as unknown as RichSources;

describe("RichText", () => {
  it("draws formulas beside the text's own pictures, in a list, a table and a line of their own", async () => {
    const text = T`Take $x_1$ and [[img:graph]] now, $5 each, \$6.

$$\sum_i x_i$$

- one $a^2$ **$b$**

| n | f |
| --- | --- |
| 1 | $|x|$ |

[[img:nothing]]`;
    const { container } = render(
      <RichSourcesProvider value={SOURCES}>
        <RichText source={text} />
      </RichSourcesProvider>,
    );
    await waitFor(() => expect(container.querySelectorAll("math")).toHaveLength(5));
    expect(container.querySelector("p img")).toHaveAttribute("alt", "The loss falls");
    expect(container.querySelector(".lg-math-block math")!.getAttribute("display")).toBe("block");
    expect(container.querySelector("li math msup")).not.toBeNull();
    expect(container.querySelector("strong math")).not.toBeNull();
    expect(container.querySelector("td math")!.textContent).toBe("|x|");
    expect(container.textContent).toContain("$5 each, $6.");
    expect(container.textContent).not.toMatch(/\[\[|tex-/);
  });

  it("keeps a picture whose key is like a formula's", () => {
    const { md, key } = cutMaths("$x$ [[img:tex-0]]");
    expect(key).toBe("xtex-");
    expect(splitMarkers(md).filter((p) => p.kind === "img").map((p) => (p as { key: string }).key)).toEqual(["xtex-0", "tex-0"]);
  });
});

describe("a problem's page", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(SESSION, "pl_good");
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    window.history.replaceState(null, "", `/practice/${SITE}/problems/two-sum`);
  });
  afterEach(() => vi.restoreAllMocks());

  it("draws the statement's, the formats', the limits', the example's and the hints' maths, and axe finds nothing", async () => {
    const api = fakeApi();
    api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({ body: { submissions: [] } });
    const q = PROBLEM_EXTRAS.question as Extract<Problem["question"], { kind: "code" }>;
    const question = { ...q, stem: T`Rows $s_1$.` + "\n\n" + T`$$s_2 = \frac{a}{b}$$`, inputFormat: "$i_1$", outputFormat: "$o_1$", constraints: T`- $1 \le c_1$` + "\n- `$raw$`", samples: q.samples.map((s, i) => ({ ...s, explanation: i === 0 ? "So $e_1$." : null })) };
    api.routes["GET /practice/demo/problems/two-sum"] = () => ({ body: { ...PROBLEM_EXTRAS, question, hints: ["Try $h_1$."] } });
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: PROBLEM_EXTRAS.title });
    await waitFor(() => {
      const drawn = [...document.querySelectorAll("math")].map((m) => m.textContent);
      expect(drawn).toEqual(expect.arrayContaining(["s1", "s2=ab", "i1", "o1", "1≤c1", "e1", "h1"]));
    });
    expect(document.body.textContent).toContain("$raw$");
    await act(async () => undefined);
    const result = await axe.run(document.body, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
  it("draws the editorial's, in a part under its heading and in the summary", async () => {
    window.history.replaceState(null, "", `/practice/${SITE}/problems/two-sum/editorial`);
    const api = fakeApi();
    const editorial = ["## Problem", "Find $p_1$.", "## The idea", "### Optimal", T`$$\frac{a}{b}$$`, "```sh\necho $x$\n```", "## Testing / Reflection", "> [!SUMMARY]\n> It is $r_1$."].join("\n\n");
    api.routes["GET /practice/demo/problems/two-sum"] = () => ({ body: { ...PROBLEM_EXTRAS, editorial, editorialLocked: false } });
    renderLearn();
    await waitFor(() => expect([...document.querySelectorAll("math")].map((m) => m.textContent)).toEqual(expect.arrayContaining(["p1", "ab", "r1"])));
    expect(document.body.textContent).toContain("echo $x$");
  });
});
