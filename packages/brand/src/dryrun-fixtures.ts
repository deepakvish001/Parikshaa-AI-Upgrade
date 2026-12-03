import { buildAuthored, layoutVisual, type VisualCellState, type VisualDoc, type VisualFrame, type VisualLayerState, type VisualText, type VisualVal } from "@parikshaa/core/visual";

/**
 * Dry-run docs for the player's tests, the console preview and the Learn
 * screens' fakes (PLAN P15): one per layer the S0–S5 content uses, both
 * languages, the 400-element doc the motion budget is held on, and docs the
 * guard must refuse. Like the mock's (`mock-v3/app/src/lib/dryrun-docs.ts`),
 * every frame is computed by running the algorithm here, never typed in, and
 * each doc goes through the same `layoutVisual` / `buildAuthored` the real
 * ones do.
 */

const bi = (en: string, hi?: string): VisualText => (hi === undefined ? { en } : { en, "hi-Latn": hi });
type Vars = readonly { readonly name: string; readonly v: VisualVal; readonly changed?: boolean }[];
/** `changed` by comparing with the frame before, as the harness does. */
const vars = (prev: Vars | undefined, cur: { name: string; v: string | number }[]): Extract<VisualLayerState, { t: "vars" }> => ({
  t: "vars",
  vars: cur.map((x) => ({ ...x, changed: !prev?.some((p) => p.name === x.name && p.v === x.v) })),
});

/* ---------------- array + pointers: pair with a target sum ---------------- */

const PAIR_CPP = `vector<int> pairWithSum(vector<int>& a, long long target) {
    int L = 0, R = a.size() - 1;
    while (L < R) {
        long long sum = (long long)a[L] + a[R];
        if (sum == target) return {L, R};
        if (sum < target) L++;
        else R--;
    }
    return {-1};
}`;
const PAIR_JAVA = `int[] pairWithSum(int[] a, long target) {
    int L = 0, R = a.length - 1;
    while (L < R) {
        long sum = (long) a[L] + a[R];
        if (sum == target) return new int[]{L, R};
        if (sum < target) L++;
        else R--;
    }
    return new int[]{-1};
}`;
const PAIR_PY = `def pair_with_sum(a, target):
    L, R = 0, len(a) - 1
    while L < R:
        s = a[L] + a[R]
        if s == target: return [L, R]
        if s < target: L += 1
        else: R -= 1
    return [-1]`;

function pair(): VisualDoc {
  const a = [1, 3, 4, 6, 8, 11];
  const target = 10;
  const frames: VisualFrame[] = [];
  let L = 0;
  let R = a.length - 1;
  let prev: Vars | undefined;
  for (;;) {
    const sum = a[L]! + a[R]!;
    const found = sum === target;
    const moving = found ? -1 : sum < target ? L : R;
    const cells = a.map((v, k) => {
      const s: VisualCellState | undefined = found && (k === L || k === R) ? "done" : k === moving ? "active" : k === L || k === R ? "compare" : k < L || k > R ? "muted" : undefined;
      return s === undefined ? { v } : { v, s };
    });
    const said = `a[${L}] + a[${R}] = ${a[L]} + ${a[R]} = ${sum}`;
    const caption = found
      ? bi(`${said}. Found it: print ${L} ${R}.`, `${said}. Mil gaya: ${L} ${R} print karo.`)
      : sum < target
        ? bi(`${said}, less than ${target}. a[${L}] is too small for every pair left, so L moves right.`, `${said}, ${target} se kam. a[${L}] har bache pair ke liye chhota hai, isliye L daayein.`)
        : bi(`${said}, more than ${target}. a[${R}] is too big for every pair left, so R moves left.`, `${said}, ${target} se zyada. a[${R}] har bache pair ke liye bada hai, isliye R baayein.`);
    const v = vars(prev, [
      { name: "L", v: L },
      { name: "R", v: R },
      { name: "sum", v: sum },
    ]);
    prev = v.vars;
    frames.push({
      step: found ? "found" : sum < target ? "less" : "more",
      caption,
      ...(found ? { done: true } : {}),
      state: {
        note: { t: "text", text: bi(`target = ${target}`) },
        a: { t: "array", cells, pointers: [{ name: "L", at: L, tone: "pen" }, { name: "R", at: R, tone: "red" }] },
        v,
        out: { t: "output", lines: found ? [`${L} ${R}`] : [] },
      },
    });
    if (found) break;
    if (sum < target) L++;
    else R--;
  }
  const lines = { more: 7, less: 6, found: 5 };
  return layoutVisual({
    gen: "trace:viz-harness@1",
    title: bi("Two pointers on a = [1, 3, 4, 6, 8, 11], target = 10", "Two pointers: a = [1, 3, 4, 6, 8, 11], target = 10"),
    alt: bi(
      "Dry run of two pointers: L starts at 0 and R at 5; each step adds a[L] and a[R], moves the side that cannot be in any pair, and stops at positions 2 and 3, whose values 4 and 6 add to 10.",
      "Two pointers ka dry run: L 0 se aur R 5 se shuru; har kadam a[L] + a[R] jodta hai, jo side kisi pair me nahi aa sakti use hilata hai, aur 2 aur 3 par rukta hai, jinka 4 + 6 = 10.",
    ),
    layers: [
      { id: "note", layer: "text" },
      { id: "a", layer: "array", label: bi("a") },
      { id: "v", layer: "vars" },
      { id: "out", layer: "output", label: bi("output") },
    ],
    frames,
    code: { cpp: { src: PAIR_CPP, lines }, java: { src: PAIR_JAVA, lines }, python: { src: PAIR_PY, lines } },
    report: { test: "samples-1", hits: frames.length, kept: frames.length },
  });
}

/* ---------------- array + stack: valid brackets ---------------- */

const BR_CPP = `bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty() || !matches(st.top(), c)) return false;
            st.pop();
        }
    }
    return st.empty();
}`;

function brackets(): VisualDoc {
  const s = "([]{})";
  const pairOf: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const st: { ch: string; at: number }[] = [];
  const closed = new Set<number>();
  const frames: VisualFrame[] = [];
  let prev: Vars | undefined;
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    let caption: VisualText;
    let step: string;
    if ("([{".includes(c)) {
      st.push({ ch: c, at: i });
      step = "push";
      caption = bi(`'${c}' opens a bracket: push it.`, `'${c}' bracket kholta hai: stack par push karo.`);
    } else {
      const top = st.pop()!;
      if (top.ch !== pairOf[c]) throw new Error("the sample is valid");
      closed.add(i).add(top.at);
      step = "pop";
      caption = bi(`'${c}' closes the '${top.ch}' on top: they match, pop it.`, `'${c}' upar wale '${top.ch}' ko band karta hai: match, pop karo.`);
    }
    const v = vars(prev, [
      { name: "i", v: i },
      { name: "c", v: `'${c}'` },
      { name: "size", v: st.length },
    ]);
    prev = v.vars;
    frames.push({
      step,
      caption,
      state: {
        s: { t: "array", cells: [...s].map((v, k) => (k === i ? { v, s: "active" as const } : closed.has(k) ? { v, s: "done" as const } : { v })), pointers: [{ name: "i", at: i, tone: "pen" }] },
        st: { t: "stack", items: st.map((x) => ({ v: x.ch })) },
        v,
        out: { t: "output", lines: [] },
      },
    });
  }
  frames.push({
    step: "end",
    done: true,
    caption: bi("The string ended and the stack is empty: valid, print true.", "String khatam aur stack khaali: valid, true print karo."),
    state: {
      s: { t: "array", cells: [...s].map((v) => ({ v, s: "done" as const })), pointers: [] },
      st: { t: "stack", items: [] },
      v: vars(prev, [
        { name: "i", v: s.length },
        { name: "c", v: "—" },
        { name: "size", v: 0 },
      ]),
      out: { t: "output", lines: ["true"] },
    },
  });
  return layoutVisual({
    gen: "trace:viz-harness@1",
    title: bi("A stack on s = ([]{})", "Stack: s = ([]{})"),
    alt: bi(
      "Dry run of a bracket stack on ([]{}): each opening bracket is pushed, each closing one pops the matching bracket on top, and the stack is empty at the end, so the answer is true.",
      "([]{}) par bracket stack ka dry run: har kholne wala bracket push hota, har band karne wala upar ka matching bracket pop karta, aur ant me stack khaali, isliye jawab true.",
    ),
    layers: [
      { id: "s", layer: "array", label: bi("s") },
      { id: "st", layer: "stack", label: bi("stack") },
      { id: "v", layer: "vars" },
      { id: "out", layer: "output", label: bi("output") },
    ],
    frames,
    code: { cpp: { src: BR_CPP, lines: { push: 4, pop: 7, end: 10 } } },
    report: { test: "samples-1", hits: frames.length, kept: frames.length },
  });
}

/* ---------------- grid: paths around a wall (a DP table) ---------------- */

function grid(): VisualDoc {
  const g = ["....", "..#.", "...."];
  const R = g.length;
  const C = g[0]!.length;
  const dp: (number | null)[][] = g.map((row) => [...row].map(() => null));
  const frames: VisualFrame[] = [];
  const snap = (cur: [number, number] | null, cmp: [number, number][], done = false) =>
    dp.map((row, r) =>
      row.map((v, c) => {
        const s: VisualCellState | undefined =
          cur?.[0] === r && cur[1] === c ? "active" : g[r]![c] === "#" ? "muted" : done && r === R - 1 && c === C - 1 ? "done" : cmp.some(([a, b]) => a === r && b === c) ? "compare" : undefined;
        const value = g[r]![c] === "#" ? "#" : v;
        return s === undefined ? { v: value } : { v: value, s };
      }),
    );
  let prev: Vars | undefined;
  const push = (step: string, caption: VisualText, cur: [number, number] | null, cmp: [number, number][], cur2: { name: string; v: number }[], done = false) => {
    const v = vars(prev, cur2);
    prev = v.vars;
    frames.push({
      step,
      caption,
      ...(done ? { done: true } : {}),
      state: { dp: { t: "grid", rows: snap(cur, cmp, done), rowLabels: ["r0", "r1", "r2"], colLabels: ["c0", "c1", "c2", "c3"] }, v, out: { t: "output", lines: done ? [String(dp[R - 1]![C - 1])] : [] } },
    });
  };
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (g[r]![c] === "#") {
        dp[r]![c] = 0;
        push("wall", bi(`(${r}, ${c}) is a wall: 0 ways go through it.`, `(${r}, ${c}) deewar hai: isse 0 raaste guzarte hain.`), [r, c], [], [{ name: "r", v: r }, { name: "c", v: c }]);
        continue;
      }
      if (r === 0 && c === 0) {
        dp[0]![0] = 1;
        push("start", bi("dp[0][0] = 1: there is one way to stand at the start.", "dp[0][0] = 1: shuru par khade rehne ka ek raasta."), [0, 0], [], [{ name: "r", v: 0 }, { name: "c", v: 0 }]);
        continue;
      }
      const up = r > 0 ? (dp[r - 1]![c] ?? 0) : 0;
      const left = c > 0 ? (dp[r]![c - 1] ?? 0) : 0;
      dp[r]![c] = up + left;
      if (r === 0 && c < C - 1) continue;
      const cmp: [number, number][] = [];
      if (r > 0) cmp.push([r - 1, c]);
      if (c > 0) cmp.push([r, c - 1]);
      push("fill", bi(`dp[${r}][${c}] = up ${up} + left ${left} = ${up + left}.`, `dp[${r}][${c}] = upar ${up} + baayein ${left} = ${up + left}.`), [r, c], cmp, [
        { name: "r", v: r },
        { name: "c", v: c },
        { name: "up", v: up },
        { name: "left", v: left },
      ]);
    }
  push("end", bi(`The bottom-right cell holds the answer: ${dp[R - 1]![C - 1]} paths.`, `Neeche-daayein cell me jawab: ${dp[R - 1]![C - 1]} raaste.`), null, [], [{ name: "answer", v: dp[R - 1]![C - 1]! }], true);
  // The path the answer counts is drawn on the last frame.
  const lastFrame = frames[frames.length - 1]!;
  const dpLast = lastFrame.state.dp as Extract<VisualLayerState, { t: "grid" }>;
  frames[frames.length - 1] = { ...lastFrame, state: { ...lastFrame.state, dp: { ...dpLast, path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3]] } } };
  return layoutVisual({
    gen: "trace:viz-harness@1",
    title: bi("A DP table on a 3 × 4 grid with one wall", "DP table: 3 × 4 grid, ek deewar"),
    alt: bi(
      "Dry run of a DP table: each cell of a 3 by 4 grid holds the number of paths to it, the sum of the cell above and the cell to the left; the wall at row 1, column 2 holds 0, and the bottom-right cell ends with 4.",
      "DP table ka dry run: 3 × 4 grid ke har cell me waha tak ke raaston ki ginti; row 1, column 2 ki deewar me 0, aur neeche-daayein cell me ant me 4.",
    ),
    layers: [
      { id: "dp", layer: "grid", label: bi("dp") },
      { id: "v", layer: "vars" },
      { id: "out", layer: "output", label: bi("output") },
    ],
    frames,
  });
}

/* ---------------- map: count the letters ---------------- */

function counter(): VisualDoc {
  const word = "banana";
  const seen = new Map<string, number>();
  const frames: VisualFrame[] = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i]!;
    seen.set(ch, (seen.get(ch) ?? 0) + 1);
    frames.push({
      step: "count",
      caption: bi(`'${ch}' is seen once more: count[${ch}] = ${seen.get(ch)}.`, `'${ch}' ek baar aur dikha: count[${ch}] = ${seen.get(ch)}.`),
      state: {
        w: { t: "array", cells: [...word].map((v, k) => (k === i ? { v, s: "active" as const } : k < i ? { v, s: "done" as const } : { v })) },
        count: { t: "map", entries: [...seen].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => (k === ch ? { k, v, s: "compare" as const } : { k, v })) },
      },
    });
  }
  return layoutVisual({
    gen: "trace:viz-harness@1",
    alt: bi("Counting the letters of banana in a map: a ends with 3, b with 1 and n with 2."),
    layers: [
      { id: "w", layer: "array", label: bi("word") },
      { id: "count", layer: "map", label: bi("count (letter → times seen)", "count (akshar → kitni baar)") },
    ],
    frames,
  });
}

/* ---------------- queue: breadth-first order ---------------- */

function queue(): VisualDoc {
  const next: Record<number, number[]> = { 1: [2, 3], 2: [4], 3: [5], 4: [], 5: [] };
  const q = [1];
  const order: number[] = [];
  const frames: VisualFrame[] = [{ step: "start", caption: bi("Start: 1 waits in the queue."), state: { q: { t: "queue", items: [{ v: 1, s: "active" }] }, out: { t: "output", lines: [] } } }];
  while (q.length > 0) {
    const at = q.shift()!;
    order.push(at);
    q.push(...next[at]!);
    frames.push({
      step: "visit",
      caption: bi(`Take ${at} from the front and print it; its neighbours join at the back.`),
      state: { q: { t: "queue", items: q.map((v, k) => (k >= q.length - next[at]!.length ? { v, s: "active" as const } : { v })) }, out: { t: "output", lines: [order.join(" ")] } },
    });
  }
  return layoutVisual({
    gen: "authored",
    alt: bi("A queue visits 1, then 2 and 3, then 4 and 5: breadth-first order."),
    layers: [
      { id: "q", layer: "queue", label: bi("queue (front leaves first)") },
      { id: "out", layer: "output", label: bi("printed") },
    ],
    frames,
  });
}

/* ---------------- tree: a min-heap (shown with its links in the table) ---------------- */

function heap(): VisualDoc {
  const h: number[] = [];
  const frames: VisualFrame[] = [];
  const treeOf = (active: number): VisualLayerState => ({
    t: "tree",
    nodes: h.map((v, k) => (k === active ? { id: `n${k}`, v, s: "active" as const } : { id: `n${k}`, v })),
    edges: h.flatMap((_, k) => (k === 0 ? [] : [{ a: `n${(k - 1) >> 1}`, b: `n${k}` }])),
  });
  for (const x of [5, 3, 8, 1]) {
    h.push(x);
    let k = h.length - 1;
    while (k > 0 && h[(k - 1) >> 1]! > h[k]!) {
      const p = (k - 1) >> 1;
      [h[p], h[k]] = [h[k]!, h[p]!];
      k = p;
    }
    frames.push({ step: "push", caption: bi(`Push ${x}; it rises while its parent is bigger.`), state: { heap: treeOf(k), v: { t: "vars", vars: [{ name: "size", v: h.length }] } } });
  }
  return layoutVisual({
    kind: "tree",
    gen: "authored",
    alt: bi("A min-heap takes 5, 3, 8 and 1; the smallest is always at the root."),
    layers: [
      { id: "heap", layer: "tree", label: bi("min-heap (root = smallest)") },
      { id: "v", layer: "vars" },
    ],
    frames,
  });
}

/* ---------------- variables only: an authored lesson dry run ---------------- */

/** Built through `buildAuthored` from the shorthand a lesson writes, with its Hinglish mirror, as the 112 S0–S5 ones are. */
function story(): VisualDoc {
  const hours = [6, 9, 12];
  const frames = hours.map((h, k) => ({
    step: k === 0 ? "start" : `hour ${h}`,
    caption: `At hour ${h} the tank holds ${h * 10} litres.`,
    state: { v: { vars: [{ name: "hour", v: h }, { name: "level", v: h * 10 }] }, out: { lines: hours.slice(0, k + 1).map((x) => `${x}: ${x * 10}`) } },
  }));
  const visual = { id: "tank-story", kind: "dry-run", alt: "A tank fills 10 litres an hour: 60 at hour 6, 90 at hour 9, 120 at hour 12.", data: { schema: "parikshaa.visual/frames@1", layers: [{ id: "v", layer: "vars", label: "hour and level" }, { id: "out", layer: "output", label: "output" }], frames } };
  const hinglish = { alt: "Tank har ghante 10 litre bharta hai.", data: { layers: [{ id: "v", label: "ghanta aur level" }], frames: hours.map((h) => ({ caption: `Ghanta ${h} par tank me ${h * 10} litre.` })) } };
  const { doc } = buildAuthored(visual, hinglish);
  if (doc === null) throw new Error("the story fixture builds");
  return doc;
}

/* ---------------- pointers that meet, and one past the end: lower bound ---------------- */

/**
 * The first index whose value is at least 8, with `hi` one past the end at the start (a half-open range), and lo,
 * hi and mid on one cell at the end: the pointer cases a binary search draws.
 */
function search(): VisualDoc {
  const a = [2, 4, 4, 7, 9, 11];
  const x = 8;
  const frames: VisualFrame[] = [];
  let lo = 0;
  let hi = a.length;
  let prev: Vars | undefined;
  for (;;) {
    const done = lo === hi;
    const mid = done ? lo : Math.floor((lo + hi) / 2);
    const cells = a.map((v, k) => {
      const s: VisualCellState | undefined = done && k === lo ? "done" : !done && k === mid ? "active" : k < lo || k >= hi ? "muted" : undefined;
      return s === undefined ? { v } : { v, s };
    });
    const small = !done && a[mid]! < x;
    const caption = done
      ? bi(`lo = hi = ${lo}: a[${lo}] = ${a[lo]} is the first value at least ${x}.`, `lo = hi = ${lo}: a[${lo}] = ${a[lo]} pehli value jo ${x} ya zyada hai.`)
      : small
        ? bi(`a[${mid}] = ${a[mid]} is less than ${x}, so the answer is right of ${mid}: lo = ${mid + 1}.`, `a[${mid}] = ${a[mid]}, ${x} se kam, to jawab ${mid} ke daayein: lo = ${mid + 1}.`)
        : bi(`a[${mid}] = ${a[mid]} is at least ${x}, so the answer is ${mid} or left of it: hi = ${mid}.`, `a[${mid}] = ${a[mid]}, ${x} ya zyada, to jawab ${mid} ya uske baayein: hi = ${mid}.`);
    const v = vars(prev, [
      { name: "lo", v: lo },
      { name: "hi", v: hi },
      { name: "mid", v: mid },
    ]);
    prev = v.vars;
    frames.push({
      step: done ? "done" : small ? "right" : "left",
      caption,
      ...(done ? { done: true } : {}),
      state: {
        a: { t: "array", cells, pointers: [{ name: "lo", at: lo, tone: "pen" }, { name: "hi", at: hi, tone: "red" }, { name: "mid", at: mid, tone: "ai" }] },
        v,
      },
    });
    if (done) break;
    if (small) lo = mid + 1;
    else hi = mid;
  }
  return layoutVisual({
    gen: "authored",
    title: bi(`Lower bound of ${x} in a = [${a.join(", ")}]`, `a = [${a.join(", ")}] me ${x} ka lower bound`),
    alt: bi(
      `Binary search for the first value at least ${x}: lo starts at 0 and hi one past the end, mid halves the range until lo and hi meet at index 4, value 9.`,
      `${x} ya zyada wali pehli value ka binary search: lo 0 se, hi aakhri ke baad se; mid range aadhi karta hai jab tak lo aur hi index 4 (value 9) par na milein.`,
    ),
    layers: [
      { id: "a", layer: "array", label: bi("a") },
      { id: "v", layer: "vars" },
    ],
    frames,
  });
}

/* ---------------- one frame: an editorial's example picture ---------------- */

/**
 * One frame, shown still (STAGING-FINISH §6.1: every editorial has one `frames@1` example). Its kind is `array`,
 * not `dry-run`: the lint wants 3 frames or more only of a dry run.
 */
function example(): VisualDoc {
  const a = [3, 1, 4, 1, 5];
  const prefix = a.map((_, k) => a.slice(0, k + 1).reduce((s, x) => s + x, 0));
  const k = 3;
  return layoutVisual({
    kind: "array",
    gen: "authored",
    title: bi("A prefix sum"),
    alt: bi(
      `prefix[i] is the sum of a[0] to a[i]: a = [${a.join(", ")}] gives prefix = [${prefix.join(", ")}]. prefix[${k}] = prefix[${k - 1}] + a[${k}] = ${prefix[k - 1]} + ${a[k]} = ${prefix[k]}.`,
      `prefix[i] matlab a[0] se a[i] tak ka jod: a = [${a.join(", ")}] se prefix = [${prefix.join(", ")}]. prefix[${k}] = prefix[${k - 1}] + a[${k}] = ${prefix[k - 1]} + ${a[k]} = ${prefix[k]}.`,
    ),
    layers: [
      { id: "a", layer: "array", label: bi("a") },
      { id: "prefix", layer: "array", label: bi("prefix") },
    ],
    frames: [
      {
        step: "example",
        caption: bi(`prefix[${k}] = prefix[${k - 1}] + a[${k}] = ${prefix[k - 1]} + ${a[k]} = ${prefix[k]}.`, `prefix[${k}] = pichhla jod ${prefix[k - 1]} + a[${k}] ${a[k]} = ${prefix[k]}.`),
        done: true,
        state: {
          a: { t: "array", cells: a.map((v, j) => (j === k ? { v, s: "compare" as const } : { v })) },
          prefix: { t: "array", cells: prefix.map((v, j) => (j === k ? { v, s: "active" as const } : j === k - 1 ? { v, s: "compare" as const } : j < k ? { v, s: "done" as const } : { v })) },
        },
      },
    ],
  });
}

/* ---------------- the motion budget: 400 drawn elements ---------------- */

/** 380 cells, two pointers, a window and a few variables: the doc the player's motion budget is held on (F2-A6). */
function big(): VisualDoc {
  const n = 380;
  const a = Array.from({ length: n }, (_, k) => (k * 37) % 101);
  const frames: VisualFrame[] = Array.from({ length: 12 }, (_, f) => {
    const lo = f * 20;
    const hi = lo + 40;
    const cells = a.map((v, k) => (k === hi ? { v, s: "active" as const } : k < lo ? { v, s: "muted" as const } : { v }));
    return {
      step: "slide",
      caption: bi(`The window moves to ${lo}…${hi}.`),
      state: {
        a: { t: "array", cells, pointers: [{ name: "lo", at: lo, tone: "pen" }, { name: "hi", at: hi, tone: "red" }], window: [[lo, hi]] },
        v: { t: "vars", vars: [{ name: "lo", v: lo }, { name: "hi", v: hi }, { name: "sum", v: a.slice(lo, hi + 1).reduce((s, x) => s + x, 0) }] },
      },
    };
  });
  return layoutVisual({ gen: "authored", alt: bi("A window of 41 cells slides across 380 values."), layers: [{ id: "a", layer: "array", label: bi("a") }, { id: "v", layer: "vars" }], frames });
}

export const DRY_RUN_FIXTURES = {
  pair: pair(),
  brackets: brackets(),
  grid: grid(),
  counter: counter(),
  queue: queue(),
  heap: heap(),
  story: story(),
  big: big(),
  search: search(),
  example: example(),
} as const;

export type DryRunFixture = keyof typeof DRY_RUN_FIXTURES;

/** Docs the guard refuses, as they could arrive from a tampered row: the player shows their alt text and nothing else. */
export const DRY_RUN_BAD = {
  /** A layer id that would reach Object.prototype, via JSON as a row would bring it. */
  proto: JSON.parse(JSON.stringify(DRY_RUN_FIXTURES.pair).replace('"id":"a"', '"id":"__proto__"').replaceAll('"a":{"t":"array"', '"__proto__":{"t":"array"')) as unknown,
  /** A key the format does not have. */
  unknownKey: { ...DRY_RUN_FIXTURES.pair, html: "<img src=x onerror=alert(1)>" } as unknown,
  /** A caption with a script link. */
  script: { ...DRY_RUN_FIXTURES.pair, frames: [{ ...DRY_RUN_FIXTURES.pair.frames[0]!, caption: { en: "javascript:alert(1)" } }] } as unknown,
} as const;
