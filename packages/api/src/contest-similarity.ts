import { K, MIN_FINGERPRINTS, REPORT_AT, W, tokensOf, type VerdictCode } from "@parikshaa/core";

/**
 * Similar submissions across a whole contest (docs/learn/CONTEST.md §5.11; lane C1c): evidence for a person, never a
 * finding. The measure is core similarity.ts's (winnowed fingerprints, names and literals made alike), with what a
 * contest needs that an exam's pairwise report does not:
 *
 * - **Many submissions.** Two thousand to a problem cannot be compared pair by pair. An inverted index (fingerprint to
 *   the submissions that have it) finds only the pairs that share something, so the work follows what is shared.
 * - **What everyone writes.** The starter code the problem gave, and the fingerprints that a good share of the
 *   contest's entrants have (fast input and output, the usual includes and templates), are taken out before
 *   comparing: filling in the same template is not copying.
 * - **A solution handed round.** A whole answer that many entrants share (a leak in a group chat) would look like a
 *   template by that count. So entrants whose answers are near the same as a whole ({@link NEAR_SAME}, long enough to
 *   mean something: {@link GROUP_MIN_PRINTS}) count as one holder of its fingerprints, and the group is reported, each
 *   of them paired with the one who had it first. Only when half or more of a problem's entrants (twenty or more of
 *   them) hand in the same answer is it taken for the problem's usual answer ({@link USUAL_SHARE}).
 * - **Probes.** One account's answers that were not accepted (wrong, too slow, crashed, partly right) much like
 *   another's accepted answer that came after them: someone trying answers out on a throwaway account and then
 *   submitting cleanly on their own, where the throwaway's penalty costs nobody anything (§7.1). Every such answer of
 *   an attempt is looked at, up to the most a problem takes ({@link PROBE_LIMIT}), so junk sent after the real tries
 *   hides nothing. Such a pair is kept as kind `probe`.
 * - **C and C++ together.** C compiles as C++, so the two are compared as one language, read by C++'s rules.
 *
 * Within each problem and language: every attempt's accepted submissions, and its last judged one when none was
 * accepted. Submissions made after the contest's end (an extension) come first, as those who had finished could have
 * handed their code on. The work yields every so often ({@link contestPairsAsync}), so a run never holds up the server
 * for long. What it does not catch, plainly: a solution rewritten in another language, an idea shared and written
 * afresh, a short answer (under {@link GROUP_MIN_PRINTS} fingerprints) that many entrants share, and a solution that
 * four or more entrants share when each adds so much of their own that no two are near the same ({@link NEAR_SAME}).
 */

/** A submission's code, as the comparison needs it. */
export interface ContestCode {
  readonly id: string;
  readonly attemptId: string;
  readonly letter: string;
  readonly language: string;
  readonly verdict: VerdictCode;
  /** The order of submission (contest_submissions.seq). */
  readonly seq: number;
  readonly afterEnd: boolean;
  readonly source: string;
}

/** A pair found: a < b by submission id, as contest_similarity keeps it. */
export interface ContestPair {
  readonly letter: string;
  readonly a: string;
  readonly b: string;
  readonly similarity: number;
  readonly shared: number;
  readonly kind: "copy" | "probe";
  /** Either side was made after the contest's end: looked at first. */
  readonly afterEnd: boolean;
}

/** A fingerprint in at least this share of a problem's entrants (in one language) is a template's, not a copy's. */
export const COMMON_SHARE = 0.05;
/** ...and in at least this many entrants: in a small contest, two people sharing a line is what is being looked for. */
export const COMMON_FLOOR = 4;
/** An attempt's answers looked at as probes, its latest on a problem: as many as a problem takes from one entrant (§5.3). */
export const PROBE_LIMIT = 50;
/** Two answers are near the same when this share of the smaller one's fingerprints is in the other. */
export const NEAR_SAME = 0.9;
/** A fingerprint is a template's, whatever the problem, when this many entrants' accepted answers have it in two problems or more. */
export const CROSS_ENTRANTS = 2;
/** An answer is grouped with those near the same as it only when it has this many fingerprints (some ten lines of code). */
export const GROUP_MIN_PRINTS = 40;
/** A group of near-identical answers this share of a problem's entrants hand in is the problem's usual answer... */
export const USUAL_SHARE = 0.5;
/** ...when the problem has at least this many entrants. */
export const USUAL_MIN_ENTRANTS = 20;

/** The verdicts of an answer tried and not accepted: a probe's. A compile error says nothing of the answer. */
const PROBE_VERDICTS: ReadonlySet<VerdictCode> = new Set(["partial", "wrong_answer", "time_limit", "memory_limit", "runtime_error"]);
/** Of an answer's rarest prints, this many more than must be shared are looked up, so most unlike answers fall out by count. */
const LOOK_MORE = 5;
/** How often the work stops for the server's other work: every this many submissions handled. */
const YIELD_EVERY = 64;

/** The language a submission is compared in: C with C++, read by C++'s rules (C compiles as C++). */
export const familyOf = (language: string): string => (language === "c" ? "cpp" : language);

/**
 * An answer's winnowed fingerprints: core similarity.ts's fingerprintsOf, the same numbers (its test says so), worked
 * out without a string for every run of tokens, since a contest asks it of thousands of answers at once. FNV-1a over a
 * run's tokens joined by a space; the least of each window of W runs; each print once, in ascending order.
 */
export function contestPrints(source: string, language: string): readonly number[] {
  const tokens = tokensOf(source, language);
  const runs = tokens.length - K + 1;
  if (runs <= 0) return [];
  // The tokens' characters in one row, a space after each: every run is a piece of it, without the last space.
  let length = 0;
  for (const token of tokens) length += token.length + 1;
  const row = new Uint16Array(length);
  const starts = new Int32Array(tokens.length + 1);
  let to = 0;
  tokens.forEach((token, i) => {
    for (let c = 0; c < token.length; c++) row[to++] = token.charCodeAt(c);
    row[to++] = 32;
    starts[i + 1] = to;
  });
  const hashes = new Uint32Array(runs);
  for (let i = 0; i < runs; i++) {
    let h = 0x811c9dc5;
    for (let c = starts[i]!, end = starts[i + K]! - 1; c < end; c++) h = Math.imul(h ^ row[c]!, 0x01000193);
    hashes[i] = h;
  }
  const windows = Math.max(1, runs - W + 1);
  const least = new Uint32Array(windows);
  for (let i = 0; i < windows; i++) {
    let min = hashes[i]!;
    const end = Math.min(i + W, runs);
    for (let j = i + 1; j < end; j++) if (hashes[j]! < min) min = hashes[j]!;
    least[i] = min;
  }
  least.sort();
  const kept: number[] = [];
  for (let i = 0; i < windows; i++) if (i === 0 || least[i] !== least[i - 1]) kept.push(least[i]!);
  return kept;
}

/**
 * A number for each fingerprint, from 0 up as they come: an open table of 32-bit hashes. They are spread well already,
 * so each is looked for at its own low bits and, when another stands there, in the places after.
 */
class Numbers {
  size = 0;
  #prints = new Uint32Array(1 << 12);
  /** Each place's number and one; 0 where the place is free. */
  #given = new Uint32Array(1 << 12);

  #place(print: number): number {
    const last = this.#prints.length - 1;
    let at = print & last;
    while (this.#given[at] !== 0 && this.#prints[at] !== print) at = (at + 1) & last;
    return at;
  }
  get(print: number): number | undefined {
    const given = this.#given[this.#place(print)]!;
    return given === 0 ? undefined : given - 1;
  }
  add(print: number): number {
    let at = this.#place(print);
    if (this.#given[at] !== 0) return this.#given[at]! - 1;
    // At most half full, so a search stays short.
    if (this.size * 2 >= this.#prints.length) {
      const [prints, given] = [this.#prints, this.#given];
      this.#prints = new Uint32Array(prints.length * 2);
      this.#given = new Uint32Array(prints.length * 2);
      for (let i = 0; i < prints.length; i++) {
        if (given[i] === 0) continue;
        const to = this.#place(prints[i]!);
        this.#prints[to] = prints[i]!;
        this.#given[to] = given[i]!;
      }
      at = this.#place(print);
    }
    this.#prints[at] = print;
    this.#given[at] = ++this.size;
    return this.size - 1;
  }
}

/**
 * Which answers hold each fingerprint, as one list cut in pieces: those of `p` stand from `from[p]` to `from[p + 1]`, in
 * the answers' own order. Here a fingerprint is its number in the contest's list ({@link pairSteps}), from 0 up without a
 * gap, so arrays do what maps of 32-bit hashes did, at a fraction of their time.
 */
interface Index {
  readonly from: Int32Array;
  readonly holders: Int32Array;
}

function indexOf(answers: readonly Int32Array[], known: number): Index {
  const from = new Int32Array(known + 1);
  for (const prints of answers) for (const p of prints) from[p + 1] = from[p + 1]! + 1;
  for (let p = 0; p < known; p++) from[p + 1] = from[p + 1]! + from[p]!;
  const next = from.slice(0, known);
  const holders = new Int32Array(from[known]!);
  answers.forEach((prints, j) => {
    for (const p of prints) {
      const at = next[p]!;
      holders[at] = j;
      next[p] = at + 1;
    }
  });
  return { from, holders };
}

interface Prints {
  readonly code: ContestCode;
  readonly prints: Int32Array;
}

/** Work that stops (yields) every so often: run straight through, or with the server's other work between. */
type Steps<T> = Generator<void, T, void>;

/**
 * Every pair of a contest's submissions alike enough to be worth a look: problem by problem, language by language,
 * most alike first, those made after the end before the rest. `starterOf`: a problem's starter code in a language.
 */
export function contestPairs(codes: readonly ContestCode[], starterOf: (letter: string, language: string) => string | null = () => null): readonly ContestPair[] {
  const steps = pairSteps(codes, starterOf);
  for (;;) {
    const next = steps.next();
    if (next.done === true) return next.value;
  }
}

/**
 * {@link contestPairs}, letting the server's other work (contestants' beats and submissions) run between its steps:
 * a run over a large contest never holds the event loop for more than a few dozen submissions' work at a time.
 */
export async function contestPairsAsync(
  codes: readonly ContestCode[],
  starterOf: (letter: string, language: string) => string | null = () => null,
  pause: () => Promise<void> = () => new Promise((resolve) => setImmediate(resolve)),
): Promise<readonly ContestPair[]> {
  const steps = pairSteps(codes, starterOf);
  for (;;) {
    const next = steps.next();
    if (next.done === true) return next.value;
    await pause();
  }
}

function* pairSteps(codes: readonly ContestCode[], starterOf: (letter: string, language: string) => string | null): Steps<readonly ContestPair[]> {
  // Every fingerprint's number here, as they come.
  const numbers = new Numbers();
  // Every answer's fingerprints, once, by those numbers, ascending.
  const prints = new Map<string, Int32Array>();
  let done = 0;
  for (const c of codes) {
    const family = familyOf(c.language);
    let mine = prints.get(c.id);
    if (mine === undefined) {
      mine = Int32Array.from(contestPrints(c.source, family), (p) => numbers.add(p)).sort();
      prints.set(c.id, mine);
      if (++done % YIELD_EVERY === 0) yield;
    }
  }
  const groups = new Map<string, ContestCode[]>();
  for (const c of codes) {
    const key = `${c.letter}\u0000${familyOf(c.language)}`;
    const list = groups.get(key);
    if (list === undefined) groups.set(key, [c]);
    else list.push(c);
  }
  // In each language, the one problem whose solutions have a fingerprint, by its place among the problems; SEVERAL when
  // more than one do: what entrants write whatever the problem (their templates), never what one problem's solution is.
  // A problem's solutions have it when CROSS_ENTRANTS entrants' accepted answers do: an answer handed in to a problem it
  // does not solve, or by one entrant alone, says nothing of what everyone writes.
  const SEVERAL = -1;
  const letterOf = new Map<string, Int32Array>();
  let place = 0;
  for (const list of groups.values()) {
    place++;
    const family = familyOf(list[0]!.language);
    let letters = letterOf.get(family);
    if (letters === undefined) letterOf.set(family, (letters = new Int32Array(numbers.size)));
    const byEntrant = new Map<string, ContestCode[]>();
    for (const c of list) {
      if (c.verdict !== "accepted") continue;
      const mine = byEntrant.get(c.attemptId);
      if (mine === undefined) byEntrant.set(c.attemptId, [c]);
      else mine.push(c);
    }
    const last = new Int32Array(numbers.size);
    const entrants = new Int32Array(numbers.size);
    let entrant = 0;
    for (const mine of byEntrant.values()) {
      entrant++;
      for (const c of mine) {
        for (const p of prints.get(c.id)!) {
          if (last[p] === entrant) continue;
          last[p] = entrant;
          entrants[p] = entrants[p]! + 1;
          if (entrants[p] === CROSS_ENTRANTS) letters[p] = letters[p] === 0 ? place : SEVERAL;
        }
        if (++done % YIELD_EVERY === 0) yield;
      }
    }
  }
  const found = new Map<string, ContestPair>();
  for (const list of groups.values()) {
    const first = list[0]!;
    const family = familyOf(first.language);
    const starters = [...new Set(list.map((c) => c.language))].flatMap((language) => {
      const starter = starterOf(first.letter, language);
      return starter === null ? [] : [starter];
    });
    const letters = letterOf.get(family)!;
    const everywhere = (p: number) => letters[p] === SEVERAL;
    // A starter's fingerprint that no answer has is no matter.
    const given = new Set(starters.flatMap((s) => contestPrints(s, family).flatMap((p) => numbers.get(p) ?? [])));
    for (const pair of yield* pairsOf(list, given, (c) => prints.get(c.id)!, everywhere, numbers.size)) {
      const key = `${pair.a}\u0000${pair.b}`;
      const before = found.get(key);
      if (before === undefined || (before.kind === "copy" && pair.kind === "probe")) found.set(key, pair);
    }
    yield;
  }
  return [...found.values()].sort(
    (p, q) => Number(q.afterEnd) - Number(p.afterEnd) || p.letter.localeCompare(q.letter) || q.similarity - p.similarity || q.shared - p.shared || p.a.localeCompare(q.a) || p.b.localeCompare(q.b),
  );
}

/** One problem in one language (C and C++ as one). */
function* pairsOf(
  list: readonly ContestCode[],
  given: ReadonlySet<number>,
  rawPrints: (c: ContestCode) => Int32Array,
  everywhere: (print: number) => boolean,
  known: number,
): Steps<readonly ContestPair[]> {
  const byAttempt = new Map<string, ContestCode[]>();
  for (const c of [...list].sort((x, y) => x.seq - y.seq)) {
    const mine = byAttempt.get(c.attemptId);
    if (mine === undefined) byAttempt.set(c.attemptId, [c]);
    else mine.push(c);
  }
  const attempts = [...byAttempt.keys()];
  const who = new Map(attempts.map((a, i) => [a, i]));
  const compared: ContestCode[] = [];
  const tries: ContestCode[] = [];
  const picked: ContestCode[][] = [];
  for (const mine of byAttempt.values()) {
    const accepted = mine.filter((c) => c.verdict === "accepted");
    const judged = mine.filter((c) => c.verdict !== "compile_error");
    const kept = accepted.length > 0 ? accepted : [(judged.at(-1) ?? mine.at(-1))!];
    const tried = mine.filter((c) => PROBE_VERDICTS.has(c.verdict)).slice(-PROBE_LIMIT);
    compared.push(...kept);
    tries.push(...tried);
    picked.push([...new Set([...kept, ...tried])]);
  }
  if (compared.length + tries.length < 2) return [];

  const prints = new Map<string, Int32Array>();
  const printsOf = (c: ContestCode): Int32Array => {
    let mine = prints.get(c.id);
    if (mine === undefined) {
      mine = given.size === 0 ? rawPrints(c) : rawPrints(c).filter((p) => !given.has(p));
      prints.set(c.id, mine);
    }
    return mine;
  };
  // What is this problem's own in an answer: not the starter, nor what its entrants write in other problems' answers too.
  const ownOf = (c: ContestCode): Int32Array => printsOf(c).filter((p) => !everywhere(p));

  // Entrants whose whole answers are near the same: one holder of what they share, and one group to report.
  const group = yield* nearGroups(compared, (c) => who.get(c.attemptId)!, ownOf, attempts.length, known);

  // Templates: fingerprints that many entrants have, counted once an entrant (a group once) however often they submitted.
  const holders = new Int32Array(known);
  const lastHolder = new Int32Array(known).fill(-1);
  const order = attempts.map((_, i) => i).sort((x, y) => group.root[x]! - group.root[y]! || x - y);
  for (const i of order) {
    const root = group.root[i]!;
    for (const c of picked[i]!) {
      for (const p of printsOf(c)) {
        if (lastHolder[p] === root) continue;
        lastHolder[p] = root;
        holders[p] = holders[p]! + 1;
      }
    }
  }
  const common = Math.max(COMMON_FLOOR, Math.ceil(COMMON_SHARE * attempts.length));
  const own = (c: ContestCode): Prints => ({ code: c, prints: printsOf(c).filter((p) => holders[p]! < common) });

  const left = compared.map(own);
  const out: Found[] = [...(yield* matches(left, left, "copy", known))];
  const accepted = left.filter((x) => x.code.verdict === "accepted");
  if (accepted.length > 0 && tries.length > 0) out.push(...(yield* matches(tries.map(own), accepted, "probe", known)));
  const best = bestPerAttempts(out);
  return starred(best, (attemptId) => {
    const i = who.get(attemptId)!;
    const root = group.root[i]!;
    return group.size[root]! >= 3 ? group.first[root]! : null;
  }).map(({ attempts: _, accepted: __, sides: ___, ...pair }) => pair);
}

/** Which attempts' answers are near the same as a whole: each attempt's group (its root), the group's size, and who in it submitted first. */
interface Groups {
  readonly root: Int32Array;
  readonly size: Int32Array;
  /** By root: the attempt (its id) whose grouped answer came first. */
  readonly first: readonly (string | undefined)[];
}

/**
 * Group the attempts whose compared answers are near the same ({@link NEAR_SAME} of the smaller's fingerprints in the
 * other), among answers of at least {@link GROUP_MIN_PRINTS}, counting only the problem's own fingerprints (`ownOf`: not
 * those its entrants also write in other problems' answers, their templates), so a template filled in with an obvious
 * answer makes no group. An answer y that near x holds all but `|x| - ⌈0.9·|x|⌉`
 * of x's fingerprints, so of x's rarest `|x| - ⌈0.9·|x|⌉ + 1 + LOOK_MORE` it holds at least LOOK_MORE + 1: only those
 * are looked up, and only answers holding that many are compared in full. The lists followed are short, except where
 * many share a whole answer, which is what is being looked for. A group that is a problem's usual answer
 * ({@link USUAL_SHARE}) is no group.
 */
function* nearGroups(compared: readonly ContestCode[], attemptOf: (c: ContestCode) => number, ownOf: (c: ContestCode) => Int32Array, attempts: number, known: number): Steps<Groups> {
  const parent = Int32Array.from({ length: attempts }, (_, i) => i);
  const find = (x: number): number => {
    let at = x;
    while (parent[at] !== at) {
      parent[at] = parent[parent[at]!]!;
      at = parent[at]!;
    }
    return at;
  };
  const owned = new Map(compared.map((c) => [c.id, ownOf(c)]));
  const printsOf = (c: ContestCode): Int32Array => owned.get(c.id)!;
  const long = compared.filter((c) => printsOf(c).length >= GROUP_MIN_PRINTS);
  if (long.length >= 2) {
    const { from, holders } = indexOf(long.map(printsOf), known);
    const hits = new Int32Array(long.length);
    const touched: number[] = [];
    for (let i = 0; i < long.length; i++) {
      const x = long[i]!;
      const xs = printsOf(x);
      const need = Math.ceil(NEAR_SAME * xs.length);
      // x's rarest prints, `|x| - need + 1 + LOOK_MORE` of them: an answer that near x holds at least LOOK_MORE + 1.
      const look = Math.min(xs.length, xs.length - need + 1 + LOOK_MORE);
      const keyed = new Float64Array(xs.length);
      for (let k = 0; k < xs.length; k++) keyed[k] = (from[xs[k]! + 1]! - from[xs[k]!]!) * 4_294_967_296 + xs[k]!;
      keyed.sort();
      const atLeast = look - (xs.length - need);
      touched.length = 0;
      for (let k = 0; k < look; k++) {
        const p = keyed[k]! % 4_294_967_296;
        for (let at = from[p]!, end = from[p + 1]!; at < end; at++) {
          const j = holders[at]!;
          if (j === i) continue;
          if (hits[j] === 0) touched.push(j);
          hits[j] = hits[j]! + 1;
        }
      }
      for (const j of touched) {
        const count = hits[j]!;
        hits[j] = 0;
        if (count < atLeast) continue;
        const y = long[j]!;
        const ys = printsOf(y);
        // x is the smaller of the two (the first, when they are as long): the other way round, y's own look finds x.
        if (ys.length < xs.length || (ys.length === xs.length && j < i)) continue;
        const a = find(attemptOf(x));
        const b = find(attemptOf(y));
        if (a === b) continue;
        if (holds(xs, ys, need)) parent[Math.max(a, b)] = Math.min(a, b);
      }
      if ((i + 1) % YIELD_EVERY === 0) yield;
    }
  }
  const root = Int32Array.from({ length: attempts }, (_, i) => find(i));
  const size = new Int32Array(attempts);
  for (const r of root) size[r] = size[r]! + 1;
  // A problem's usual answer: no group, every entrant their own holder again.
  if (attempts >= USUAL_MIN_ENTRANTS) {
    const usual = Math.ceil(USUAL_SHARE * attempts);
    for (let i = 0; i < attempts; i++) {
      if (size[root[i]!]! >= usual) root[i] = i;
    }
    size.fill(0);
    for (const r of root) size[r] = size[r]! + 1;
  }
  const first: (string | undefined)[] = [];
  const firstSeq: number[] = [];
  for (const c of compared) {
    const r = root[attemptOf(c)]!;
    if (size[r]! < 2) continue;
    if (firstSeq[r] === undefined || c.seq < firstSeq[r]!) {
      firstSeq[r] = c.seq;
      first[r] = c.attemptId;
    }
  }
  return { root, size, first };
}

/** Whether `ys` holds at least `need` of `xs`'s fingerprints (both ascending): stops once too many are missing. */
function holds(xs: Int32Array, ys: Int32Array, need: number): boolean {
  const spare = xs.length - need;
  let missing = 0;
  let i = 0;
  let j = 0;
  while (i < xs.length) {
    if (j >= ys.length || xs[i]! < ys[j]!) {
      if (++missing > spare) return false;
      i++;
    } else if (xs[i] === ys[j]) {
      i++;
      j++;
    } else j++;
  }
  return true;
}

/** A pair as found, with the attempts on each side, and whether both sides were accepted. */
interface Found extends ContestPair {
  readonly attempts: string;
  readonly sides: readonly [string, string];
  readonly accepted: boolean;
}

/**
 * Pairs of `from` and `to` that share enough, found through an index of `to`'s fingerprints. Never two submissions of
 * one attempt. A probe: `from` is an answer not accepted, made before the accepted one in `to`.
 */
function* matches(from: readonly Prints[], to: readonly Prints[], kind: "copy" | "probe", known: number): Steps<readonly Found[]> {
  const index = indexOf(to.map((t) => t.prints), known);
  // Where each fingerprint's list goes on: a copy pair is met once, from its first side, so what lies behind is passed for good.
  const start = index.from.slice();
  const out: Found[] = [];
  // How many prints each of `to` shares with the one being looked at, and which were touched (to reset them after).
  const shared = new Int32Array(to.length);
  const touched: number[] = [];
  for (let i = 0; i < from.length; i++) {
    if (i > 0 && i % YIELD_EVERY === 0) yield;
    const f = from[i]!;
    if (f.prints.length < MIN_FINGERPRINTS) continue;
    touched.length = 0;
    for (const p of f.prints) {
      const end = index.from[p + 1]!;
      let at = start[p]!;
      // A probe's answer is looked at against every accepted one.
      if (kind === "copy") {
        while (at < end && index.holders[at]! <= i) at++;
        start[p] = at;
      }
      for (; at < end; at++) {
        const j = index.holders[at]!;
        if (shared[j] === 0) touched.push(j);
        shared[j] = shared[j]! + 1;
      }
    }
    for (const j of touched) {
      const count = shared[j]!;
      shared[j] = 0;
      const t = to[j]!;
      if (t.code.attemptId === f.code.attemptId || count < MIN_FINGERPRINTS) continue;
      if (kind === "probe" && t.code.seq <= f.code.seq) continue;
      const smaller = Math.min(f.prints.length, t.prints.length);
      if (smaller < MIN_FINGERPRINTS) continue;
      const similarity = Math.min(1, count / smaller);
      if (similarity < REPORT_AT) continue;
      const [a, b] = f.code.id < t.code.id ? [f.code, t.code] : [t.code, f.code];
      out.push({
        letter: f.code.letter,
        a: a.id,
        b: b.id,
        similarity: Math.round(similarity * 1000) / 1000,
        shared: count,
        kind,
        afterEnd: a.afterEnd || b.afterEnd,
        attempts: [a.attemptId, b.attemptId].sort().join("\u0000"),
        sides: [a.attemptId, b.attemptId],
        accepted: a.verdict === "accepted" && b.verdict === "accepted",
      });
    }
  }
  return out;
}

/**
 * Of the pairs two attempts make on one problem, the one to look at, not one per resubmission: two accepted answers
 * alike first (a copy, plainly); then a probe (answers not accepted before the other's accepted one); then the rest;
 * the most alike of those.
 */
function bestPerAttempts(pairs: readonly Found[]): readonly Found[] {
  const rank = (p: Found) => (p.kind === "copy" && p.accepted ? 2 : p.kind === "probe" ? 1 : 0);
  const best = new Map<string, Found>();
  for (const p of pairs) {
    const before = best.get(p.attempts);
    if (
      before === undefined ||
      rank(p) > rank(before) ||
      (rank(p) === rank(before) && (p.similarity > before.similarity || (p.similarity === before.similarity && p.shared > before.shared)))
    ) {
      best.set(p.attempts, p);
    }
  }
  return [...best.values()];
}

/**
 * A group of three or more entrants with near the same answer, reported as one star, not every pair of them: each
 * member paired with the one who had it first (`firstOf`, null for an attempt in no such group), or, where those two
 * did not come out alike enough, with whoever in the group it is most like. Pairs across groups stay as they are.
 */
function starred(pairs: readonly Found[], firstOf: (attemptId: string) => string | null): readonly Found[] {
  const kept: Found[] = [];
  const member = new Map<string, Found>();
  const rank = (p: Found, m: string) => (p.sides.includes(firstOf(m)!) ? 1 : 0);
  for (const p of pairs) {
    const [x, y] = p.sides;
    const first = firstOf(x);
    if (first === null || first !== firstOf(y)) {
      kept.push(p);
      continue;
    }
    for (const m of [x, y]) {
      if (m === first) continue;
      const before = member.get(m);
      if (before === undefined || rank(p, m) > rank(before, m) || (rank(p, m) === rank(before, m) && p.similarity > before.similarity)) member.set(m, p);
    }
  }
  return [...kept, ...new Set(member.values())];
}
