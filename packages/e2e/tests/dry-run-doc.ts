import { layoutVisual } from "@parikshaa/core/visual";

/**
 * A dry run for Learn's browser tests (P25a): two pointers on a sorted array, frames worked out by running the
 * algorithm (as brand/src/dryrun-fixtures.ts `pair`, the mock's editorial-player-320-dark), laid out by core's own
 * `layoutVisual`, as a traced doc is. `DRY_RUN_SUMMARY` is how a problem's or lesson's view lists it, `dryRunDoc` how
 * its route answers.
 */

const A = [1, 3, 4, 6, 8, 11];
const TARGET = 10;
const bi = (en: string, hg: string) => ({ en, "hi-Latn": hg });

function pairDoc() {
  const frames = [];
  let L = 0;
  let R = A.length - 1;
  for (;;) {
    const sum = A[L]! + A[R]!;
    const found = sum === TARGET;
    const said = `a[${L}] + a[${R}] = ${A[L]} + ${A[R]} = ${sum}`;
    frames.push({
      step: found ? "found" : sum < TARGET ? "less" : "more",
      caption: found
        ? bi(`${said}. Found it: print ${L} ${R}.`, `${said}. Mil gaya: ${L} ${R} print karo.`)
        : sum < TARGET
          ? bi(`${said}, less than ${TARGET}, so L moves right.`, `${said}, ${TARGET} se kam, isliye L daayein.`)
          : bi(`${said}, more than ${TARGET}, so R moves left.`, `${said}, ${TARGET} se zyada, isliye R baayein.`),
      ...(found ? { done: true } : {}),
      state: {
        a: { t: "array" as const, cells: A.map((v, k) => (k === L || k === R ? { v, s: found ? ("done" as const) : ("compare" as const) } : { v })), pointers: [{ name: "L", at: L, tone: "pen" as const }, { name: "R", at: R, tone: "red" as const }] },
        v: { t: "vars" as const, vars: [{ name: "L", v: L }, { name: "R", v: R }, { name: "sum", v: sum }] },
      },
    });
    if (found) break;
    if (sum < TARGET) L++;
    else R--;
  }
  const lines = { more: 7, less: 6, found: 5 };
  return layoutVisual({
    gen: "trace:viz-harness@1",
    title: bi("Two pointers on a = [1, 3, 4, 6, 8, 11], target = 10", "Two pointers: a = [1, 3, 4, 6, 8, 11], target = 10"),
    alt: bi("Dry run of two pointers: L and R walk in until a[2] + a[3] = 10.", "Two pointers ka dry run: L aur R andar aate hain jab tak a[2] + a[3] = 10."),
    layers: [
      { id: "a", layer: "array", label: { en: "a" } },
      { id: "v", layer: "vars" },
    ],
    frames,
    code: {
      cpp: { src: "int L = 0, R = n - 1;\nwhile (L < R) {\n    long long sum = (long long)a[L] + a[R];\n    if (sum == target) { cout << L << ' ' << R; return 0; }\n    if (sum < target) L++;\n    else R--;\n}\ncout << -1;", lines },
      python: { src: "L, R = 0, n - 1\nwhile L < R:\n    s = a[L] + a[R]\n    if s == target: print(L, R); break\n    if s < target: L += 1\n    else: R -= 1\nelse:\n    print(-1)", lines },
    },
  });
}

export const DRY_RUN_DOC = pairDoc();
export const DRY_RUN_KEY = "pair-dry-run";
export const DRY_RUN_SUMMARY = { key: DRY_RUN_KEY, kind: "dry-run", source: "trace", alt: DRY_RUN_DOC.alt, size: DRY_RUN_DOC.size, frames: DRY_RUN_DOC.frames.length, hash: "e2e-pair-dry-run-1", takenDown: false };

/** The doc's route's answer (`GET …/visuals/<key>`). */
export const dryRunDoc = () => ({ key: DRY_RUN_KEY, kind: "dry-run", source: "trace", hash: DRY_RUN_SUMMARY.hash, doc: DRY_RUN_DOC });
