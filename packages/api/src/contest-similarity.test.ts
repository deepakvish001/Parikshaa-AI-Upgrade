import { describe, expect, it } from "vitest";
import { fingerprintsOf, similarPairs } from "@parikshaa/core";
import { COMMON_FLOOR, contestPairs, contestPrints, type ContestCode } from "./contest-similarity.js";

/**
 * Contest-wide similarity (docs/learn/CONTEST.md §5.11, §9.5 #17; lane C1c): copies found through the index among many
 * entrants, the common template and the starter not counted, a probe's wrong answer before another's accepted one,
 * extensions first, and two thousand submissions in well under two seconds.
 */

/** A small seeded generator, so every run builds the same programs. */
function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0;
    s ^= s >>> 13;
    return (s >>> 0) / 4294967296;
  };
}

const OPS = ["+", "-", "*", "/", "%", "<<", ">>", "&", "|", "^", "&&", "||", "<", ">", "<=", ">=", "==", "!="];

/** A program of its own shape: statements of expressions built at random from a small grammar. */
function body(seed: number, statements = 24): string {
  const next = random(seed);
  const pick = <T>(xs: readonly T[]) => xs[Math.floor(next() * xs.length)]!;
  const expr = (depth: number): string => {
    const r = next();
    if (depth === 0 || r < 0.25) return pick(["a", "b", "c", "n", "1", "2", "dp[i]", "s.size()"]);
    if (r < 0.45) return `${pick(["f", "max", "min", "abs", "gcd"])}(${expr(depth - 1)}, ${expr(depth - 1)})`;
    if (r < 0.6) return `a[${expr(depth - 1)}]`;
    return `(${expr(depth - 1)} ${pick(OPS)} ${expr(depth - 1)})`;
  };
  const statement = (): string => {
    const r = next();
    if (r < 0.4) return `a = ${expr(3)};`;
    if (r < 0.6) return `if (${expr(2)}) b ${pick(["+=", "-=", "*=", "="])} ${expr(2)};`;
    if (r < 0.75) return `for (int i = 0; i < ${expr(1)}; i++) c += ${expr(2)};`;
    if (r < 0.9) return `while (${expr(2)}) { n--; }`;
    return `v.push_back(${expr(2)});`;
  };
  return Array.from({ length: statements }, () => `  ${statement()}`).join("\n");
}

/** What everyone writes around their answer: fast input and output, the usual include. */
const TEMPLATE_HEAD = `#include <bits/stdc++.h>
using namespace std;
int main() {
  ios::sync_with_stdio(false); cin.tie(nullptr); cout.tie(nullptr);
  long long n, k, t; cin >> n >> k >> t; vector<long long> arr(n); for (auto &x : arr) cin >> x;
  sort(arr.begin(), arr.end()); map<long long, int> seen; set<int> done; string line;`;
const TEMPLATE_TAIL = `  cout << answer << "\\n";
  return 0;
}`;

const program = (seed: number, statements = 24) => `${TEMPLATE_HEAD}\n${body(seed, statements)}\n${TEMPLATE_TAIL}`;

/** The same program with every name changed and comments added: what copying usually looks like. */
const disguised = (source: string) => source.replace(/\b([abcdgxyzqmv])\b/g, "$1_renamed").replace(/;\n/g, "; // mine\n");

let seq = 0;
const code = (over: Partial<ContestCode> & Pick<ContestCode, "attemptId" | "source">): ContestCode => ({
  id: `s-${String(++seq).padStart(6, "0")}`,
  letter: "A",
  language: "cpp",
  verdict: "accepted",
  seq,
  afterEnd: false,
  ...over,
});

describe("contestPairs", () => {
  it("finds a disguised copy among many entrants, and nothing among those who only share the template", () => {
    const codes = Array.from({ length: 30 }, (_, i) => code({ attemptId: `att-${i}`, source: program(1000 + i) }));
    const copied = code({ attemptId: "att-copy", source: disguised(codes[7]!.source) });
    const pairs = contestPairs([...codes, copied]);
    expect(pairs).toHaveLength(1);
    expect(pairs[0]).toMatchObject({ letter: "A", kind: "copy", a: codes[7]!.id, b: copied.id, afterEnd: false });
    expect(pairs[0]!.similarity).toBeGreaterThan(0.9);
  });

  it("does not count the template that a good share of entrants have", () => {
    // Short answers inside the same template: core's pairwise measure, which sees the template, calls them alike.
    const codes = Array.from({ length: 12 }, (_, i) => code({ attemptId: `att-${i}`, source: program(2000 + i, 2) }));
    expect(similarPairs(codes.map((c) => ({ key: c.id, language: c.language, source: c.source }))).length).toBeGreaterThan(0);
    expect(contestPairs(codes)).toEqual([]);
  });

  it("keeps a template's fingerprints when too few entrants have them to be one: in a small contest, two alike are a pair", () => {
    const two = [code({ attemptId: "att-1", source: program(3000) }), code({ attemptId: "att-2", source: program(3000) })];
    expect(COMMON_FLOOR).toBeGreaterThan(2);
    expect(contestPairs(two)).toHaveLength(1);
  });

  it("takes the problem's starter code out before comparing", () => {
    const starter = program(4000);
    const two = [code({ attemptId: "att-1", source: `${starter}\n  int answer = 1;` }), code({ attemptId: "att-2", source: `${starter}\n  int answer = 2;` })];
    expect(contestPairs(two)).toHaveLength(1);
    expect(contestPairs(two, (letter) => (letter === "A" ? starter : null))).toEqual([]);
  });

  it("compares only within a problem and a language, never an attempt with itself, one pair for two attempts' resubmissions", () => {
    const source = program(5000);
    const codes = [
      code({ attemptId: "att-1", source }),
      code({ attemptId: "att-1", source }),
      code({ attemptId: "att-2", source }),
      code({ attemptId: "att-2", source: disguised(source) }),
      code({ attemptId: "att-3", source, letter: "B" }),
      code({ attemptId: "att-4", source: source.replace("#include", "#include"), language: "java" }),
    ];
    const pairs = contestPairs(codes);
    expect(pairs).toHaveLength(1);
    expect(pairs[0]).toMatchObject({ letter: "A", kind: "copy", similarity: 1 });
    const attempts = new Map(codes.map((c) => [c.id, c.attemptId]));
    expect(new Set([attempts.get(pairs[0]!.a), attempts.get(pairs[0]!.b)])).toEqual(new Set(["att-1", "att-2"]));
  });

  it("finds a probe: one account's wrong answers much like another's accepted answer that came after them", () => {
    const answer = program(6000);
    const crowd = Array.from({ length: 10 }, (_, i) => code({ attemptId: `att-${i}`, source: program(6100 + i) }));
    const tries = [1, 2, 3].map((n) => code({ attemptId: "att-alt", verdict: "wrong_answer", source: `${answer}\n  // try ${n}` }));
    const clean = code({ attemptId: "att-main", source: disguised(answer) });
    const pairs = contestPairs([...crowd, ...tries, clean]);
    expect(pairs).toEqual([expect.objectContaining({ kind: "probe", b: clean.id })]);
    expect(tries.map((t) => t.id)).toContain(pairs[0]!.a);

    // A wrong answer after the accepted one is no probe: it is compared as a copy (the attempt's last, none accepted).
    const late = code({ attemptId: "att-late", verdict: "wrong_answer", source: answer, seq: clean.seq + 100 });
    const pairsLate = contestPairs([...crowd, clean, late]);
    expect(pairsLate).toEqual([expect.objectContaining({ kind: "copy" })]);
  });

  it("puts pairs made after the contest's end first", () => {
    const one = program(7000);
    const two = program(7001);
    const codes = [
      code({ attemptId: "att-1", source: one }),
      code({ attemptId: "att-2", source: one }),
      code({ attemptId: "att-3", source: two }),
      code({ attemptId: "att-4", source: disguised(two), afterEnd: true }),
    ];
    const pairs = contestPairs(codes);
    expect(pairs.map((p) => p.afterEnd)).toEqual([true, false]);
  });

  it("fingerprints an answer exactly as core similarity.ts does", () => {
    const answers: [string, string][] = [
      [program(42), "cpp"],
      [disguised(program(43)), "cpp"],
      ["int main() { return 0; }", "cpp"],
      ["a b", "cpp"],
      ["", "cpp"],
      ["def f(xs):\n    # sum them\n    return sum(x * 2 for x in xs if x > 3)\nprint(f([1, 2, 3, 4, 5]))\n", "python"],
      ['public class Main { public static void main(String[] a) { System.out.println("hi " + a.length); } }', "java"],
    ];
    for (const [source, language] of answers) expect(new Set(contestPrints(source, language))).toEqual(fingerprintsOf(source, language));
  });

  it("compares two thousand submissions to a problem in well under two seconds, and finds the copies planted among them", () => {
    const codes: ContestCode[] = [];
    for (let i = 0; i < 1_900; i++) codes.push(code({ attemptId: `att-${i}`, source: program(100_000 + i, 30) }));
    const planted: [string, string][] = [];
    for (let i = 0; i < 50; i++) {
      const original = codes[i * 31]!;
      const copy = code({ attemptId: `copy-${i}`, source: disguised(original.source) });
      codes.push(copy);
      planted.push([original.id, copy.id]);
    }
    for (let i = 0; i < 50; i++) codes.push(code({ attemptId: `wrong-${i}`, verdict: "wrong_answer", source: program(200_000 + i, 30) }));
    expect(codes).toHaveLength(2_000);

    // The work's own time (this process's CPU), not the wall clock: the machine running the tests is often shared.
    const started = process.cpuUsage();
    const pairs = contestPairs(codes);
    const { user, system } = process.cpuUsage(started);
    expect((user + system) / 1000).toBeLessThan(2_000);
    const found = new Set(pairs.map((p) => `${p.a}|${p.b}`));
    for (const [a, b] of planted) expect(found.has(`${a}|${b}`)).toBe(true);
    expect(pairs.length).toBeLessThan(80);
  });
});
