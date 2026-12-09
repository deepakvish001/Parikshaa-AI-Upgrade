import { K, MIN_FINGERPRINTS, REPORT_AT, W, tokensOf, type VerdictCode } from "@parikshaa/core";

/**
 * Similar submissions across a whole contest (docs/learn/CONTEST.md §5.11; lane C1c): evidence for a person, never a
 * finding. The measure is core similarity.ts's (winnowed fingerprints, names and literals made alike), with three
 * things a contest needs that an exam's pairwise report does not:
 *
 * - **Many submissions.** Two thousand to a problem cannot be compared pair by pair. An inverted index (fingerprint to
 *   the submissions that have it) finds only the pairs that share something, so the work follows what is shared.
 * - **What everyone writes.** The starter code the problem gave, and the fingerprints that a good share of the
 *   contest's entrants have (fast input and output, the usual includes and templates), are taken out before
 *   comparing: filling in the same template is not copying.
 * - **Probes.** One account's wrong answers much like another's accepted answer that came after them: someone trying
 *   answers out on a throwaway account and then submitting cleanly on their own, where the throwaway's penalty costs
 *   nobody anything (§7.1). Such a pair is kept as kind `probe`.
 *
 * Within each problem and language: every attempt's accepted submissions, and its last one when none was accepted;
 * for probes, each attempt's last three wrong answers against later accepted ones of other attempts. Submissions made
 * after the contest's end (an extension) come first, as those who had finished could have handed their code on.
 * What it does not catch, plainly: a solution rewritten in another language, or an idea shared and written afresh.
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
/** A probe is an attempt's last few wrong answers. */
export const PROBE_WRONG = 3;

/**
 * An answer's winnowed fingerprints: core similarity.ts's fingerprintsOf, the same numbers (its test says so), worked
 * out without a string for every run of tokens, since a contest asks it of thousands of answers at once. FNV-1a over a
 * run's tokens joined by a space; the least of each window of W runs; each print once, in ascending order.
 */
export function contestPrints(source: string, language: string): readonly number[] {
  const tokens = tokensOf(source, language);
  const runs = tokens.length - K + 1;
  if (runs <= 0) return [];
  const hashes = new Uint32Array(runs);
  for (let i = 0; i < runs; i++) {
    let h = 0x811c9dc5;
    for (let k = 0; k < K; k++) {
      if (k > 0) {
        h ^= 32;
        h = Math.imul(h, 0x01000193);
      }
      const token = tokens[i + k]!;
      for (let c = 0; c < token.length; c++) {
        h ^= token.charCodeAt(c);
        h = Math.imul(h, 0x01000193);
      }
    }
    hashes[i] = h >>> 0;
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

interface Prints {
  readonly code: ContestCode;
  readonly prints: readonly number[];
}

/**
 * Every pair of a contest's submissions alike enough to be worth a look: problem by problem, language by language,
 * most alike first, those made after the end before the rest. `starterOf`: a problem's starter code in a language.
 */
export function contestPairs(codes: readonly ContestCode[], starterOf: (letter: string, language: string) => string | null = () => null): readonly ContestPair[] {
  const groups = new Map<string, ContestCode[]>();
  for (const c of codes) {
    const key = `${c.letter}\u0000${c.language}`;
    const list = groups.get(key);
    if (list === undefined) groups.set(key, [c]);
    else list.push(c);
  }
  const found = new Map<string, ContestPair>();
  for (const list of groups.values()) {
    const first = list[0]!;
    for (const pair of pairsOf(list, starterOf(first.letter, first.language))) {
      const key = `${pair.a}\u0000${pair.b}`;
      const before = found.get(key);
      if (before === undefined || (before.kind === "copy" && pair.kind === "probe")) found.set(key, pair);
    }
  }
  return [...found.values()].sort(
    (p, q) => Number(q.afterEnd) - Number(p.afterEnd) || p.letter.localeCompare(q.letter) || q.similarity - p.similarity || q.shared - p.shared || p.a.localeCompare(q.a) || p.b.localeCompare(q.b),
  );
}

/** One problem in one language. */
function pairsOf(list: readonly ContestCode[], starter: string | null): readonly ContestPair[] {
  const byAttempt = new Map<string, ContestCode[]>();
  for (const c of [...list].sort((x, y) => x.seq - y.seq)) {
    const mine = byAttempt.get(c.attemptId);
    if (mine === undefined) byAttempt.set(c.attemptId, [c]);
    else mine.push(c);
  }
  const compared: ContestCode[] = [];
  const wrong: ContestCode[] = [];
  const picked: ContestCode[][] = [];
  for (const mine of byAttempt.values()) {
    const accepted = mine.filter((c) => c.verdict === "accepted");
    const kept = accepted.length > 0 ? accepted : [mine.at(-1)!];
    const tries = mine.filter((c) => c.verdict === "wrong_answer").slice(-PROBE_WRONG);
    compared.push(...kept);
    wrong.push(...tries);
    picked.push([...kept, ...tries]);
  }
  if (compared.length + wrong.length < 2) return [];

  const language = list[0]!.language;
  const given = new Set(starter === null ? [] : contestPrints(starter, language));
  const cache = new Map<string, readonly number[]>();
  const printsOf = (c: ContestCode): readonly number[] => {
    let prints = cache.get(c.id);
    if (prints === undefined) {
      prints = contestPrints(c.source, language).filter((p) => !given.has(p));
      cache.set(c.id, prints);
    }
    return prints;
  };

  // Templates: fingerprints that many entrants have, counted once an entrant however often they submitted.
  const holders = new Map<number, number>();
  const lastHolder = new Map<number, number>();
  picked.forEach((mine, who) => {
    for (const c of mine) {
      for (const p of printsOf(c)) {
        if (lastHolder.get(p) === who) continue;
        lastHolder.set(p, who);
        holders.set(p, (holders.get(p) ?? 0) + 1);
      }
    }
  });
  const common = Math.max(COMMON_FLOOR, Math.ceil(COMMON_SHARE * byAttempt.size));
  const own = (c: ContestCode): Prints => ({ code: c, prints: printsOf(c).filter((p) => (holders.get(p) ?? 0) < common) });

  const left = compared.map(own);
  const out: Found[] = [];
  out.push(...matches(left, left, "copy"));
  const accepted = left.filter((x) => x.code.verdict === "accepted");
  if (accepted.length > 0 && wrong.length > 0) out.push(...matches(wrong.map(own), accepted, "probe"));
  return bestPerAttempts(out);
}

/** A pair as found, with the attempts on each side, and whether both sides were accepted. */
interface Found extends ContestPair {
  readonly attempts: string;
  readonly accepted: boolean;
}

/**
 * Pairs of `from` and `to` that share enough, found through an index of `to`'s fingerprints. Never two submissions of
 * one attempt. A probe: `from` is a wrong answer made before the accepted one in `to`.
 */
function matches(from: readonly Prints[], to: readonly Prints[], kind: "copy" | "probe"): readonly Found[] {
  const index = new Map<number, number[]>();
  to.forEach((t, j) => {
    for (const p of t.prints) {
      const posting = index.get(p);
      if (posting === undefined) index.set(p, [j]);
      else posting.push(j);
    }
  });
  const out: Found[] = [];
  // How many prints each of `to` shares with the one being looked at, and which were touched (to reset them after).
  const shared = new Int32Array(to.length);
  const touched: number[] = [];
  from.forEach((f, i) => {
    if (f.prints.length < MIN_FINGERPRINTS) return;
    touched.length = 0;
    for (const p of f.prints) {
      const posting = index.get(p);
      if (posting === undefined) continue;
      for (const j of posting) {
        // A copy pair once, from its first side; a probe's wrong answer against every accepted one.
        if (kind === "copy" && j <= i) continue;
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
        accepted: a.verdict === "accepted" && b.verdict === "accepted",
      });
    }
  });
  return out;
}

/**
 * Of the pairs two attempts make on one problem, the one to look at, not one per resubmission: two accepted answers
 * alike first (a copy, plainly); then a probe (wrong answers before the other's accepted one); then the rest; the most
 * alike of those.
 */
function bestPerAttempts(pairs: readonly Found[]): readonly ContestPair[] {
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
  return [...best.values()].map(({ attempts: _, accepted: __, ...pair }) => pair);
}
