import type { CodeQuestionLanguage } from "@parikshaa/core";

/**
 * What the question engine (code-questions.ts) reads and writes in somebody's code, as text alone: where its loops end
 * and which plain variables they change, small changes of one line, and the same program with lines added that say what a
 * variable holds after a loop. Nothing is run here, and nothing here has to be right about every program: a program that
 * does not build or run as it did is thrown away by the engine.
 */

/**
 * Code nobody follows by hand in a few minutes: nothing is asked of it, and nothing here reads it. It also bounds the work
 * done on a learner's text in the API's own process.
 */
export const tooLong = (source: string): boolean => source.length > 12_000 || source.split("\n").length > 400;
/** Names of one loop looked up, at most. */
const MAX_NAMES = 8;

/** The code with its strings and comments blanked, each character in its place, so what is found is code. */
export function maskCode(source: string, language: CodeQuestionLanguage): string {
  const out = source.split("");
  const blank = (from: number, to: number) => {
    for (let k = from; k < Math.min(to, out.length); k++) if (out[k] !== "\n") out[k] = " ";
  };
  const python = language === "python";
  let i = 0;
  while (i < source.length) {
    const c = source[i]!;
    if (python ? c === "#" : source.startsWith("//", i)) {
      const end = source.indexOf("\n", i);
      blank(i, end < 0 ? source.length : end);
      i = end < 0 ? source.length : end;
    } else if (!python && source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2);
      const to = end < 0 ? source.length : end + 2;
      blank(i, to);
      i = to;
    } else if (language === "cpp" && c === "#" && /(^|\n)[ \t]*$/.test(source.slice(Math.max(0, i - 200), i))) {
      const end = source.indexOf("\n", i);
      blank(i, end < 0 ? source.length : end);
      i = end < 0 ? source.length : end;
    } else if (language === "cpp" && c === "'" && /[0-9a-fA-F]/.test(source[i - 1] ?? "") && /[0-9a-fA-F]/.test(source[i + 1] ?? "")) {
      i += 1; // 1'000'000
    } else if (c === '"' || c === "'" || (c === "`" && language === "javascript")) {
      const triple = (python || language === "java") && source.startsWith(c.repeat(3), i) && (python || c === '"');
      const quote = triple ? c.repeat(3) : c;
      let k = i + quote.length;
      while (k < source.length && !source.startsWith(quote, k)) {
        if (source[k] === "\n" && !triple && c !== "`") break;
        k += source[k] === "\\" ? 2 : 1;
      }
      blank(i, k + quote.length);
      i = k + quote.length;
    } else i += 1;
  }
  return out.join("");
}

const lineOf = (source: string, at: number): number => {
  let line = 1;
  for (let k = 0; k < at; k++) if (source[k] === "\n") line += 1;
  return line;
};

/** Where the bracket opened at `at` closes; -1 when it does not. */
function closes(masked: string, at: number): number {
  const open = masked[at]!;
  const close = open === "(" ? ")" : open === "[" ? "]" : "}";
  let depth = 0;
  for (let k = at; k < masked.length; k++) {
    if (masked[k] === open) depth += 1;
    else if (masked[k] === close && --depth === 0) return k;
  }
  return -1;
}

export interface FoundLoop {
  /** The 1-based line it starts on. */
  readonly line: number;
  /** Just after its closing brace. */
  readonly end: number;
  readonly variables: readonly string[];
}

/** The most loops, and variables of one, a program is asked about. */
const MAX_LOOPS = 6;
/** Loops looked at for them: each is read against the code before it. */
const LOOKED_AT = 24;
const MAX_VARIABLES = 3;

const TYPES: Readonly<Record<Exclude<CodeQuestionLanguage, "python">, string>> = {
  cpp: String.raw`(?:unsigned\s+|signed\s+|const\s+|static\s+)*(?:int|long\s+long|long|short|char|size_t|ll|lli|i64|int64|int64_t|uint64_t|ull|(?:std::)?string)`,
  java: String.raw`(?:final\s+|static\s+|private\s+|public\s+)*(?:int|long|short|char|String)`,
  javascript: "(?:let|var|const)",
};

const NAME = /^[A-Za-z_$][\w$]*$/;
/** The plain names a piece of code gives a new value to. */
function assigned(text: string): string[] {
  const names: string[] = [];
  for (const m of text.matchAll(/(?<![\w$.>\])])([A-Za-z_$][\w$]*)\s*(?:(?:[-+*/%&|^]|<<|>>>?|\*\*)?=(?![=>])|\+\+|--)|(?:\+\+|--)\s*([A-Za-z_$][\w$]*)(?!\s*[[.\w(])/g)) {
    const name = m[1] ?? m[2];
    if (name !== undefined && NAME.test(name) && !names.includes(name)) names.push(name);
  }
  return names;
}

/** The code before `at` that a name there may come from: the blocks and brackets closed before it left out, a function's parameters kept. */
function visibleBefore(masked: string, at: number): string {
  let out = "";
  let k = at - 1;
  while (k >= 0) {
    if (masked[k] === "}" || masked[k] === "]") {
      const open = masked[k] === "}" ? "{" : "[";
      let depth = 0;
      const from = k;
      for (; k >= 0; k--) {
        if (masked[k] === masked[from]) depth += 1;
        else if (masked[k] === open && --depth === 0) break;
      }
      out = `;${out}`;
      k -= 1;
    } else {
      out = masked[k] + out;
      k -= 1;
    }
  }
  return out;
}

/**
 * Whether `text` declares `name` as something a question can ask the value of. `set`: with a value given there, or as a
 * function's own. Read a statement at a time (no declaration goes past a `;` or a brace), each from its first type on, so
 * a long list of names costs its length.
 */
function declares(text: string, name: string, language: Exclude<CodeQuestionLanguage, "python">, set: boolean): boolean {
  const n = `&?${name.replace(/\$/g, "\\$")}\\s*`;
  const type = String.raw`(?:^|[(,])\s*${TYPES[language]}\s+`;
  const after = set ? "(=(?!=)|[,)])" : String.raw`([=,)(]|$|of\b|in\b)`;
  const first = new RegExp(type);
  const itself = new RegExp(type + n + after);
  const listed = new RegExp(String.raw`,\s*${n}${after}`);
  /** What was found counts: a value given; a function's own, when its body opens before the next `;`; else a name that is declared, not one a brace cuts off. */
  const counts = (m: RegExpExecArray | null, end: number): boolean => {
    if (m === null) return false;
    if (!set) return m[1] !== "" || end === text.length || text[end] === ";";
    if (m[1] === "=") return true;
    const body = text.indexOf("{", end);
    const stop = text.indexOf(";", end);
    return body >= 0 && (stop < 0 || body < stop);
  };
  for (let from = 0; from <= text.length; ) {
    const rest = text.slice(from).search(/[;{}]/);
    const end = rest < 0 ? text.length : from + rest;
    const piece = text.slice(from, end);
    const typed = first.exec(piece);
    if (typed !== null) {
      if (counts(itself.exec(piece), end)) return true;
      if (counts(listed.exec(piece.slice(typed.index + typed[0].length)), end)) return true;
      // A value given further on in the same list: `for (int i, …; …)` names it before.
      if (set && new RegExp(String.raw`(?:${type}|,\s*)${n}=(?!=)`).test(piece.slice(typed.index))) return true;
    }
    from = end + 1;
  }
  return false;
}

/** The loops of a C++, Java or JavaScript program that are in no other loop, each with a braced body. */
export function loopsOf(source: string, language: Exclude<CodeQuestionLanguage, "python">): readonly FoundLoop[] {
  const masked = maskCode(source, language);
  const found: FoundLoop[] = [];
  let after = 0;
  let looked = 0;
  for (const m of masked.matchAll(/\b(?:for|while)\b/g)) {
    const at = m.index;
    if (at < after || found.length >= MAX_LOOPS) continue;
    const before = masked.slice(0, at).trimEnd();
    if (before !== "" && !/[{};]$/.test(before)) continue;
    const head = /^\s*\(/.exec(masked.slice(at + m[0].length));
    if (head === null) continue;
    const opened = at + m[0].length + head[0].length - 1;
    const closed = closes(masked, opened);
    const body = closed < 0 ? null : /^\s*\{/.exec(masked.slice(closed + 1));
    if (body === null) continue;
    const start = closed + body[0].length;
    const end = closes(masked, start);
    if (end < 0) continue;
    after = end + 1;
    const header = masked.slice(opened + 1, closed);
    // Java refuses code after a loop that never ends by itself.
    if (language === "java" && (/^\s*true\s*$/.test(header) || /;\s*;/.test(header))) continue;
    const loop = masked.slice(at, end + 1);
    if (++looked > LOOKED_AT) break;
    const visible = visibleBefore(masked, at);
    const variables = assigned(loop)
      .slice(0, MAX_NAMES)
      .filter((name) => !name.startsWith("pkq") && !declares(loop, name, language, false) && declares(visible, name, language, language === "java"))
      .slice(0, MAX_VARIABLES);
    if (variables.length > 0) found.push({ line: lineOf(source, at), end: end + 1, variables });
  }
  return found;
}

export interface ProbedCode {
  readonly source: string;
  /** What each said line starts with on standard error. */
  readonly mark: string;
}

/** The code with lines added that say, the first two times each loop ends, what its variables hold; null when there is nothing to say. `mark`: letters and digits nobody's program prints. */
export function probed(source: string, language: CodeQuestionLanguage, mark: string): ProbedCode | null {
  if (language === "python") return { source: pythonProbe(source, mark), mark };
  const loops = loopsOf(source, language);
  if (loops.length === 0) return null;
  let out = "";
  let from = 0;
  loops.forEach((loop, i) => {
    out += source.slice(from, loop.end) + sayings(loop, i, language);
    from = loop.end;
  });
  out += source.slice(from);
  switch (language) {
    case "cpp":
      return {
        source: `#include <iostream>
#include <string>
static int pkq_n[${loops.length}];
template <class T> static void pkq_s(int line, const char* name, const T& v) { std::cerr << "\\n${mark}" << line << ":" << name << "=" << v << "\\n" << std::flush; }
#line 1
${out}`,
        mark,
      };
    case "java":
      return { source: `${out}\nfinal class PkqSays { static final int[] n = new int[${loops.length}]; static void s(int line, String name, Object v) { System.err.print("\\n${mark}" + line + ":" + name + "=" + v + "\\n"); System.err.flush(); } }\n`, mark };
    default:
      return { source: `${out}\n;function pkq_s(line, name, v) { process.stderr.write("\\n${mark}" + line + ":" + name + "=" + (typeof v === "number" || typeof v === "string" ? v : "") + "\\n"); }\nvar pkq_n;\n`, mark };
  }
}

function sayings(loop: FoundLoop, i: number, language: Exclude<CodeQuestionLanguage, "python">): string {
  const each = (say: (name: string) => string) => loop.variables.map(say).join(" ");
  switch (language) {
    case "cpp":
      return ` if (pkq_n[${i}]++ < 2) { ${each((v) => `pkq_s(${loop.line}, "${v}", ${v});`)} }`;
    case "java":
      return ` if (PkqSays.n[${i}]++ < 2) { ${each((v) => `PkqSays.s(${loop.line}, "${v}", ${v});`)} }`;
    default:
      return ` ;pkq_n = pkq_n || {}; if ((pkq_n[${i}] = (pkq_n[${i}] || 0) + 1) <= 2) { ${each((v) => `pkq_s(${loop.line}, "${v}", ${v});`)} }`;
  }
}

/** Python reads the code as Python does: the lines are added to its tree, which needs no guess about blocks. */
function pythonProbe(source: string, mark: string): string {
  return `import ast as pkq_ast, sys as pkq_sys
pkq_tree = pkq_ast.parse(${JSON.stringify(source)}, "main.py")
pkq_seen, pkq_locals = {}, locals
def pkq_say(line, names, now):
    pkq_seen[line] = pkq_seen.get(line, 0) + 1
    if pkq_seen[line] > 2: return
    for name in names:
        v = now.get(name)
        if type(v) is int or (type(v) is str and len(v) <= 40 and "\\n" not in v):
            pkq_sys.stderr.write("\\n${mark}%d:%s=%s\\n" % (line, name, v))
    pkq_sys.stderr.flush()
def pkq_names(loop):
    names = []
    for n in pkq_ast.walk(loop):
        if isinstance(n, pkq_ast.Name) and isinstance(n.ctx, pkq_ast.Store) and n.id not in names: names.append(n.id)
    return names[:${MAX_VARIABLES + 1}]
pkq_count = [0]
def pkq_add(node):
    for field in ("body", "orelse", "finalbody"):
        block = getattr(node, field, None)
        if not isinstance(block, list): continue
        out = []
        for s in block:
            out.append(s)
            if isinstance(s, (pkq_ast.For, pkq_ast.While)):
                names = pkq_names(s)
                if names and pkq_count[0] < ${MAX_LOOPS}:
                    pkq_count[0] += 1
                    say = pkq_ast.parse("pkq_say(%d, %r, pkq_locals())" % (s.lineno, tuple(names))).body[0]
                    for n in pkq_ast.walk(say):
                        if hasattr(n, "lineno"): n.lineno = n.end_lineno = s.lineno
                    out.append(say)
            else: pkq_add(s)
        setattr(node, field, out)
    for h in getattr(node, "handlers", []): pkq_add(h)
pkq_add(pkq_tree)
exec(compile(pkq_tree, "main.py", "exec"), globals())
`;
}

export interface SaidValue {
  readonly line: number;
  readonly name: string;
  readonly value: string;
}
/** What a probed run said, of each loop that ended once alone. Text from a stranger's program: read strictly. */
export function saidValues(stderr: string, mark: string): readonly SaidValue[] {
  const said: SaidValue[] = [];
  for (const line of stderr.split("\n")) {
    if (!line.startsWith(mark)) continue;
    const m = /^(\d{1,5}):([A-Za-z_$][\w$]{0,39})=(-?\d{1,18}|[A-Za-z0-9_-]{1,20})$/.exec(line.slice(mark.length));
    if (m !== null) said.push({ line: Number(m[1]), name: m[2]!, value: m[3]! });
  }
  return said.filter((s) => said.filter((x) => x.line === s.line && x.name === s.name).length === 1);
}

export interface LineChange {
  readonly line: number;
  readonly from: string;
  readonly to: string;
  readonly source: string;
}

/** What one place of a line may be changed to. Spaces are asked for around the signs that other things are written with too. */
const CHANGES: readonly (readonly [RegExp, string, readonly CodeQuestionLanguage[] | null])[] = [
  [/(?<=[\w)\]] ?)<=(?= ?[\w(-])/g, "<", null],
  [/(?<=[\w)\]] ?)>=(?= ?[\w(-])/g, ">", null],
  [/(?<=[\w)\]] )<(?= [\w(-])/g, "<=", null],
  [/(?<=[\w)\]] )>(?= [\w(-])/g, ">=", null],
  [/(?<=[\w)\]] ?)\+=(?= ?[\w(])/g, "-=", null],
  [/(?<=[\w)\]] ?)==(?!=)(?= ?[\w(-])/g, "!=", null],
  [/(?<=[\w)\]] ?)\+ ?1\b(?![\w.])/g, "- 1", null],
  [/(?<=[\w)\]] ?)- ?1\b(?![\w.])/g, "+ 1", null],
  [/(?<=[\w)\]] )\+(?= [A-Za-z(])/g, "-", null],
  [/\bmax(?=\s*\()/g, "min", null],
  [/\bmin(?=\s*\()/g, "max", null],
  [/&&/g, "||", ["cpp", "java", "javascript"]],
  [/\|\|/g, "&&", ["cpp", "java", "javascript"]],
  [/(?<= )and(?= )/g, "or", ["python"]],
  [/(?<= )or(?= )/g, "and", ["python"]],
  [/(?<=\w = )0\b(?![\w.])/g, "1", null],
];
/** Lines that only bring things in, read the input or open the program: a change there says nothing about the idea. */
const NOT_THE_IDEA = /^\s*(?:#|import\b|from\b|using\b|typedef\b|package\b|const\s+\w+\s*=\s*require|class\b|(?:public\s+)?(?:static\s+)?(?:final\s+)?class\b|def\b)|\bmain\s*\(|\binput\s*\(|\bcin\b|\bscanf\b|readline|\bScanner\b|\bnext(?:Int|Long|Line)?\s*\(|\bstdin\b|readFileSync/i;
/** The most a line shown in a question may have. */
const LINE_MAX = 120;

/** Every small change of one line, in the order of the lines. */
export function changesOf(source: string, language: CodeQuestionLanguage): readonly LineChange[] {
  const lines = source.split("\n");
  const masked = maskCode(source, language).split("\n");
  const out: LineChange[] = [];
  masked.forEach((line, i) => {
    const whole = lines[i]!;
    if (line.trim() === "" || whole.trim().length > LINE_MAX || NOT_THE_IDEA.test(whole)) return;
    for (const [what, to, only] of CHANGES) {
      if (only !== null && !only.includes(language)) continue;
      for (const m of line.matchAll(what)) {
        const next = whole.slice(0, m.index) + to + whole.slice(m.index + m[0].length);
        out.push({ line: i + 1, from: whole.trim(), to: next.trim(), source: [...lines.slice(0, i), next, ...lines.slice(i + 1)].join("\n") });
      }
    }
  });
  return out;
}
