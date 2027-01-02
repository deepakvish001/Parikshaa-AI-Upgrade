/**
 * How alike two candidates' code answers are (ROADMAP §4).
 *
 * The method is winnowing (Schleimer, Wilkerson and Aiken, 2003), the idea
 * behind MOSS. Each answer is reduced to tokens that survive the usual ways of
 * disguising a copy: comments and layout are dropped, every name a candidate
 * chose becomes the same token, and so do every string and every number. The
 * token stream is cut into overlapping runs of K tokens, each run is hashed,
 * and the smallest hash in every window of W runs is kept as a fingerprint.
 * Two answers that share a stretch of at least K + W - 1 tokens are certain to
 * share a fingerprint, whatever is renamed or moved around it.
 *
 * What the exam gave everyone — the starter code — is taken out first, so
 * filling in the same template is not counted as copying.
 *
 * The result is a measure for a person to look at, never a finding: two short
 * answers to a narrow question can be honestly identical, and a pair is only
 * reported when both answers are long enough for the measure to mean something.
 */

export interface CodeSubmission {
  /** Whose answer this is, for the caller to name; opaque here. */
  readonly key: string;
  readonly language: string;
  readonly source: string;
}

export interface SimilarPair {
  readonly a: string;
  readonly b: string;
  /** Shared fingerprints over the fingerprints of the shorter answer, 0–1. */
  readonly similarity: number;
  readonly shared: number;
}

/** Tokens per hashed run. */
export const K = 5;
/** Runs per winnowing window. */
export const W = 4;
/** Below this many fingerprints an answer is too short for the measure to mean anything. */
export const MIN_FINGERPRINTS = 8;
/** Pairs at or above this are reported. */
export const REPORT_AT = 0.7;

const KEYWORDS: Record<string, ReadonlySet<string>> = {
  python: new Set(
    "and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None print range len input int str list dict set".split(" "),
  ),
  javascript: new Set(
    "break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield async await of null undefined true false console log require process".split(" "),
  ),
  c: new Set(
    "auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while include define printf scanf malloc free".split(" "),
  ),
  cpp: new Set(
    "auto bool break case catch char class const continue default delete do double else enum explicit extern false float for friend if inline int long namespace new operator private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while include define std cin cout endl vector string map set pair".split(" "),
  ),
  java: new Set(
    "abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws try void while true false String System out println Scanner".split(" "),
  ),
};

/**
 * `source` without its comments, each string as one control character: no name a candidate writes can be it. Read once,
 * from the start, so its cost is its length whatever is in it: what an open quote or comment looked for and did not find
 * is not looked for again. An open quote is a sign like any other; an open comment is dropped to the end.
 */
function withoutWords(source: string, python: boolean): string {
  const out: string[] = [];
  let from = 0;
  let i = 0;
  /** For each quote: up to here, one that opens finds no end. */
  const open = new Map<string, number>();
  const cut = (to: number, by: string) => {
    out.push(source.slice(from, i), by);
    i = from = to;
  };
  while (i < source.length) {
    const c = source[i]!;
    if (python ? c === "#" : c === "/" && source[i + 1] === "/") {
      const end = source.indexOf("\n", i);
      cut(end < 0 ? source.length : end, " ");
    } else if (!python && c === "/" && source[i + 1] === "*") {
      const end = source.indexOf("*/", i + 2);
      cut(end < 0 ? source.length : end + 2, " ");
    } else if (python && (c === '"' || c === "'") && source.startsWith(c.repeat(3), i) && (open.get(c.repeat(3)) ?? 0) <= i) {
      const end = source.indexOf(c.repeat(3), i + 3);
      if (end >= 0) cut(end + 3, " \u0001 ");
      else open.set(c.repeat(3), source.length);
    } else if ((c === '"' || c === "'" || c === "`") && (open.get(c) ?? 0) <= i) {
      let end = i + 1;
      while (end < source.length && source[end] !== c && (c === "`" || source[end] !== "\n")) end += source[end] === "\\" && (c === "`" || source[end + 1] !== "\n") ? 2 : 1;
      if (source[end] === c) cut(end + 1, " \u0001 ");
      else {
        open.set(c, Math.min(end, source.length));
        i++;
      }
    } else i++;
  }
  out.push(source.slice(from));
  return out.join("");
}

/** `line` with each `<…>` as a space. */
function withoutAngles(line: string): string {
  let out = "";
  let from = 0;
  for (;;) {
    const a = line.indexOf("<", from);
    const b = a < 0 ? -1 : line.indexOf(">", a);
    if (b < 0) return out + line.slice(from);
    out += `${line.slice(from, a)} `;
    from = b + 1;
  }
}

/**
 * The answer as tokens that survive disguise: keywords stay as they are; names
 * become "v", numbers "n", strings "s"; comments and whitespace go.
 */
export function tokensOf(source: string, language: string): string[] {
  // Only a language of the table: a name every object has ("constructor") is no set of keywords.
  const keywords = Object.hasOwn(KEYWORDS, language) ? KEYWORDS[language]! : new Set<string>();
  const hashComments = language === "python";
  let text = withoutWords(source, hashComments);
  // A header's name in angle brackets is no code of the candidate's.
  if (!hashComments && text.includes("#")) text = text.split("\n").map((line) => (/^\s*#\s*(?:include|define)\b/.test(line) ? withoutAngles(line) : line)).join("\n");

  const tokens: string[] = [];
  for (const token of text.match(/[A-Za-z_]\w*|\d+(?:\.\d+)?|==|!=|<=|>=|&&|\|\||\+\+|--|<<|>>|->|\+=|-=|\*=|\/=|[^\s\w]/g) ?? []) {
    // By its first character: a contest asks this of thousands of answers at once.
    const first = token.charCodeAt(0);
    if (first >= 48 && first <= 57) tokens.push("n");
    else if ((first >= 97 && first <= 122) || (first >= 65 && first <= 90) || first === 95) tokens.push(keywords.has(token) ? token : "v");
    else tokens.push(token === "\u0001" ? "s" : token);
  }
  return tokens;
}

/** FNV-1a, 32-bit: fast, and good enough to tell runs of tokens apart. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** The winnowed fingerprints of an answer. */
export function fingerprintsOf(source: string, language: string): ReadonlySet<number> {
  const tokens = tokensOf(source, language);
  const runs: number[] = [];
  for (let i = 0; i + K <= tokens.length; i++) runs.push(hash(tokens.slice(i, i + K).join(" ")));
  const kept = new Set<number>();
  if (runs.length === 0) return kept;
  if (runs.length < W) {
    kept.add(Math.min(...runs));
    return kept;
  }
  for (let i = 0; i + W <= runs.length; i++) kept.add(Math.min(...runs.slice(i, i + W)));
  return kept;
}

/**
 * Every pair of answers, in the same language, alike enough to be worth a
 * look — most alike first.
 */
export function similarPairs(submissions: readonly CodeSubmission[], starter: string | null = null): SimilarPair[] {
  const byLanguage = new Map<string, { key: string; prints: ReadonlySet<number> }[]>();
  for (const s of submissions) {
    const given = starter === null ? new Set<number>() : fingerprintsOf(starter, s.language);
    const prints = new Set([...fingerprintsOf(s.source, s.language)].filter((p) => !given.has(p)));
    const list = byLanguage.get(s.language) ?? [];
    list.push({ key: s.key, prints });
    byLanguage.set(s.language, list);
  }

  const pairs: SimilarPair[] = [];
  for (const list of byLanguage.values()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const [x, y] = [list[i]!, list[j]!];
        const smaller = Math.min(x.prints.size, y.prints.size);
        if (smaller < MIN_FINGERPRINTS) continue;
        let shared = 0;
        for (const p of x.prints) if (y.prints.has(p)) shared++;
        const similarity = shared / smaller;
        if (similarity >= REPORT_AT) pairs.push({ a: x.key, b: y.key, similarity: Math.round(similarity * 1000) / 1000, shared });
      }
    }
  }
  return pairs.sort((p, q) => q.similarity - p.similarity || q.shared - p.shared);
}

/** Letters of code one report of pairs holds, at most. */
const REPORT_CHARS = 8_000_000;

/** The first of `pairs`, most alike first, whose two answers together stay within one report: many that are alike make a pair of every two. */
export function pairsWithin(pairs: readonly SimilarPair[], lengthOf: (key: string) => number, chars = REPORT_CHARS): readonly SimilarPair[] {
  let left = chars;
  const over = pairs.findIndex((p) => (left -= lengthOf(p.a) + lengthOf(p.b)) < 0);
  return over < 0 ? pairs : pairs.slice(0, over);
}
