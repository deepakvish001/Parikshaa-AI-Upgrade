import { describe, expect, it } from "vitest";
import { fingerprintsOf, similarPairs } from "@parikshaa/core";
import { COMMON_FLOOR, GROUP_MIN_PRINTS, PROBE_LIMIT, contestPairs, contestPairsAsync, contestPrints, type ContestCode } from "./contest-similarity.js";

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

  it("finds a solution handed round a group, however many share it, and reports it as one star from the first to have it", () => {
    for (const ring of [2, 3, 4, 5, 10]) {
      const honest = Array.from({ length: 30 }, (_, i) => code({ attemptId: `h-${ring}-${i}`, source: program(1000 + i) }));
      const leaked = program(9999);
      const members = Array.from({ length: ring }, (_, i) => code({ attemptId: `ring-${ring}-${i}`, source: i % 2 === 1 ? disguised(leaked) : leaked }));
      const pairs = contestPairs([...honest, ...members]);
      const ids = new Set(members.map((m) => m.id));
      const inRing = pairs.filter((p) => ids.has(p.a) && ids.has(p.b));
      // Everyone in it is named, each once beside the first; nothing among the honest.
      expect(new Set(inRing.flatMap((p) => [p.a, p.b])), `ring of ${ring}`).toEqual(ids);
      expect(inRing, `ring of ${ring}`).toHaveLength(ring - 1);
      if (ring >= 3) for (const p of inRing) expect([p.a, p.b]).toContain(members[0]!.id);
      expect(pairs.filter((p) => !ids.has(p.a) || !ids.has(p.b))).toEqual([]);
    }
  });

  it("finds a hundred sharing one solution among two thousand, and does not take it for a template", () => {
    const honest = Array.from({ length: 1_900 }, (_, i) => code({ attemptId: `h-${i}`, source: program(100_000 + i, 30) }));
    const leaked = program(999_999, 30);
    const members = Array.from({ length: 100 }, (_, i) => code({ attemptId: `ring-${i}`, source: i % 2 === 1 ? disguised(leaked) : leaked }));
    const pairs = contestPairs([...honest, ...members]);
    const ids = new Set(members.map((m) => m.id));
    expect(pairs.filter((p) => ids.has(p.a) && ids.has(p.b))).toHaveLength(99);
    expect(pairs).toHaveLength(99);
  });

  it("leaves a problem's usual answer alone: a template filled in with the obvious answer, and a long one most hand in", () => {
    // A college's template, used by 25 of 60 in both problems: in A, all 25 write the obvious line into it. What they
    // also write in B is their template, not A's answer, so the 25 make no group, and the template is filtered as ever.
    const college = (inside: string) => `#include <bits/stdc++.h>
#define ll long long
#define pb push_back
#define all(x) (x).begin(), (x).end()
using namespace std;
const int MOD = 1e9 + 7;
void solve() {
  ll n, m; cin >> n >> m; vector<ll> a(n); for (auto &x : a) cin >> x; sort(all(a)); map<ll, int> cnt; for (auto x : a) cnt[x]++;
${inside}
}
int main() { ios::sync_with_stdio(0); cin.tie(0); int t = 1; cin >> t; while (t--) solve(); return 0; }`;
    const codes: ContestCode[] = [];
    for (let i = 0; i < 60; i++) {
      const theirs = i < 25;
      codes.push(code({ attemptId: `u-${i}`, letter: "A", source: theirs ? college('  cout << n + m << "\\n";') : program(50_000 + i, 3) }));
      codes.push(code({ attemptId: `u-${i}`, letter: "B", source: theirs ? college(body(51_000 + i, 20)) : program(52_000 + i) }));
    }
    expect(contestPairs(codes)).toEqual([]);

    // Long: thirty of forty hand in one answer word for word (the textbook's): the problem's usual answer, not a leak.
    const textbook = program(31_337);
    const most = Array.from({ length: 40 }, (_, i) => code({ attemptId: `t-${i}`, source: i < 30 ? textbook : program(40_000 + i) }));
    expect(contestPairs(most)).toEqual([]);
  });

  it("still finds a leaked answer in a problem when its entrants share a template across problems", () => {
    const leaked = body(77_777, 40);
    const codes: ContestCode[] = [];
    for (let i = 0; i < 40; i++) {
      const inRing = i < 6;
      codes.push(code({ attemptId: `r-${i}`, letter: "A", source: program(60_000 + i) }));
      codes.push(code({ attemptId: `r-${i}`, letter: "C", source: `${TEMPLATE_HEAD}\n${inRing ? leaked : body(61_000 + i, 40)}\n${TEMPLATE_TAIL}` }));
    }
    const ring = new Set(codes.filter((c) => c.letter === "C" && Number(c.attemptId.slice(2)) < 6).map((c) => c.id));
    const pairs = contestPairs(codes);
    expect(pairs.filter((p) => p.letter === "C" && ring.has(p.a) && ring.has(p.b))).toHaveLength(5);
    expect(pairs.filter((p) => !ring.has(p.a) || !ring.has(p.b))).toEqual([]);
  });

  it("still finds it when it was handed in to another problem too, without solving that one, or by one of them alone", () => {
    for (const other of [{ verdict: "wrong_answer", by: 6 }, { verdict: "accepted", by: 1 }] as const) {
      const leaked = program(88_888, 40);
      const codes: ContestCode[] = [];
      for (let i = 0; i < 40; i++) {
        codes.push(code({ attemptId: `x-${i}`, letter: "A", source: i < 6 ? leaked : program(62_000 + i, 40) }));
        codes.push(code({ attemptId: `x-${i}`, letter: "B", source: program(63_000 + i) }));
        if (i < other.by) codes.push(code({ attemptId: `x-${i}`, letter: "B", verdict: other.verdict, source: leaked }));
      }
      const ring = new Set(codes.filter((c) => c.letter === "A" && Number(c.attemptId.slice(2)) < 6).map((c) => c.id));
      const pairs = contestPairs(codes).filter((p) => p.letter === "A");
      expect(pairs.filter((p) => ring.has(p.a) && ring.has(p.b)), other.verdict).toHaveLength(5);
      expect(pairs.filter((p) => !ring.has(p.a) || !ring.has(p.b)), other.verdict).toEqual([]);
    }
  });

  it("finds a probe behind junk sent after it, and in answers too slow or crashing, not only wrong ones", () => {
    const answer = program(6000);
    const crowd = Array.from({ length: 10 }, (_, i) => code({ attemptId: `pj-${i}`, source: program(6100 + i) }));
    const tries = [1, 2, 3].map((n) => code({ attemptId: "alt", verdict: "wrong_answer", source: `${answer}\n  // try ${n}` }));
    const junk = [1, 2, 3].map((n) => code({ attemptId: "alt", verdict: "wrong_answer", source: `int main() { return ${n}; }` }));
    const clean = code({ attemptId: "main", source: disguised(answer) });
    expect(contestPairs([...crowd, ...tries, ...junk, clean]).map((p) => p.kind)).toEqual(["probe"]);

    const slow = [1, 2].map((n) => code({ attemptId: "alt-2", verdict: n === 1 ? "time_limit" : "runtime_error", source: `${answer}\n  // try ${n}` }));
    const broken = code({ attemptId: "alt-2", verdict: "compile_error", source: "x" });
    const clean2 = code({ attemptId: "main-2", source: disguised(answer) });
    expect(contestPairs([...crowd, ...slow, broken, clean2])).toEqual([expect.objectContaining({ kind: "probe", b: clean2.id })]);
    expect(PROBE_LIMIT).toBe(50);
  });

  it("compares C with C++: the same C code handed in as either is one language", () => {
    const c = `#include <stdio.h>\nint main(){ int n; scanf("%d",&n); long long s=0; for(int i=0;i<n;i++){ int x; scanf("%d",&x); if(x%2==0) s+=x*3; else s-=x/2; while(s>1000){ s-=7; } } for(int j=0;j<n;j++){ s = s*31 % 1000003; if (s < 0) s = -s; } printf("%lld\\n", s); return 0; }`;
    const crowd = Array.from({ length: 10 }, (_, i) => code({ attemptId: `cc-${i}`, source: program(7100 + i) }));
    const original = code({ attemptId: "orig", source: c, language: "c" });
    const copy = code({ attemptId: "copy", source: c, language: "cpp" });
    expect(contestPairs([...crowd, original, copy])).toEqual([expect.objectContaining({ a: original.id, b: copy.id, similarity: 1 })]);
  });

  it("gives the server's other work its turn while it runs, and finds the same pairs", async () => {
    const codes = Array.from({ length: 300 }, (_, i) => code({ attemptId: `y-${i}`, source: program(80_000 + i) }));
    codes.push(code({ attemptId: "y-copy", source: disguised(codes[5]!.source) }));
    let pauses = 0;
    const pairs = await contestPairsAsync(codes, () => null, async () => void (pauses += 1));
    expect(pauses).toBeGreaterThan(5);
    expect(pairs).toEqual(contestPairs(codes));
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
