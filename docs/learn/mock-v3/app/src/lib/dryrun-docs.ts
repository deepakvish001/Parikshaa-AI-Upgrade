/* Dry-run documents for the mock player (Learn launch F2, P01). Each one is the shape the server will build from
   a traced reference (F2 §3.2.3 `parikshaa.visual/frames@1`): layers with a box on the stage, and frames that hold
   the whole state of every layer. Here the frames are computed by running the algorithm below, never written by
   hand, the same promise the trace harness makes ("every frame comes from the code"). */

export type Bi = { en: string; "hi-Latn"?: string };
export type Val = string | number | null;
export type CellState = "active" | "compare" | "done" | "muted";
export type Tone = "pen" | "red" | "tick" | "ai";
export type CodeLang = "C++" | "Java" | "Python";

export type LayerState =
  | { t: "array"; cells: { v: Val; s?: CellState }[]; pointers?: { name: string; at: number; tone: Tone }[] }
  | { t: "vars"; vars: { name: string; v: Val; changed?: boolean }[] }
  | { t: "stack"; items: { v: Val; s?: CellState }[] }
  | { t: "grid"; rows: { v: Val; s?: CellState; wall?: boolean }[][]; rowLabels: string[]; colLabels: string[] }
  | { t: "output"; lines: string[] }
  | { t: "text"; text: Bi };

export type LayerType = LayerState["t"];
export type Layer = { id: string; layer: LayerType; label?: Bi; box: { x: number; y: number; w: number; h: number } };
export type Frame = { step: string; caption: Bi; done?: boolean; state: Record<string, LayerState> };
export type VisualDoc = {
  id: string;
  kind: "dry-run";
  title: Bi;
  /** What was traced, shown above the player: the sample input. */
  input: string;
  alt: Bi;
  size: { w: number; h: number };
  /** A second layout for a narrow container (F2 §3.7.1): the same layers stacked (array above stack and output),
      at most 310 wide, so a 320 px phone shows the whole drawing at 0.75 or more instead of scrolling sideways. */
  narrow?: { size: { w: number; h: number }; boxes: Record<string, Layer["box"]> };
  layers: Layer[];
  code: Record<CodeLang, { src: string; lines: Record<string, number> }>;
  frames: Frame[];
  report: { test: string; hits: number; kept: number };
};

const mark = (changed: string[], name: string) => changed.includes(name);

type Vars = { name: string; v: Val; changed?: boolean }[];
/** `changed` by comparing with the previous frame's variables, never written by hand. */
function diffVars(prev: Vars | undefined, cur: Omit<Vars[number], "changed">[]): LayerState & { t: "vars" } {
  return { t: "vars", vars: cur.map((x) => ({ ...x, changed: !prev?.some((p) => p.name === x.name && p.v === x.v) })) };
}

/* ---------------- array: pair with target sum (two pointers) ---------------- */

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

function pairDoc(): VisualDoc {
  const a = [1, 3, 4, 6, 8, 11];
  const target = 10;
  const frames: Frame[] = [];
  let L = 0;
  let R = a.length - 1;
  let prev = { L: -1, R: -1, sum: -1 };
  let hits = 0;
  while (L < R) {
    hits++;
    const sum = a[L] + a[R];
    const found = sum === target;
    const step = found ? "found" : sum < target ? "less" : "more";
    const moving = found ? -1 : sum < target ? L : R;
    const cells = a.map((v, k) => ({
      v,
      s: (found && (k === L || k === R) ? "done" : k === moving ? "active" : k === L || k === R ? "compare" : k < L || k > R ? "muted" : undefined) as CellState | undefined,
    }));
    const changed = [prev.L !== L && "L", prev.R !== R && "R", prev.sum !== sum && "sum"].filter(Boolean) as string[];
    const sumText = `a[${L}] + a[${R}] = ${a[L]} + ${a[R]} = ${sum}`;
    const caption: Bi = found
      ? { en: `${sumText}. Found it: print ${L} ${R}.`, "hi-Latn": `${sumText}. Mil gaya: ${L} ${R} print karo.` }
      : sum < target
        ? { en: `${sumText}, less than ${target}. a[${L}] is too small for every pair left, so L moves right.`, "hi-Latn": `${sumText}, ${target} se kam. a[${L}] har bache pair ke liye chhota hai, isliye L daayein.` }
        : { en: `${sumText}, more than ${target}. a[${R}] is too big for every pair left, so R moves left.`, "hi-Latn": `${sumText}, ${target} se zyada. a[${R}] har bache pair ke liye bada hai, isliye R baayein.` };
    frames.push({
      step,
      caption,
      done: found,
      state: {
        note: { t: "text", text: { en: `target = ${target}`, "hi-Latn": `target = ${target}` } },
        a: {
          t: "array",
          cells,
          pointers: [
            { name: "L", at: L, tone: "pen" },
            { name: "R", at: R, tone: "red" },
          ],
        },
        v: {
          t: "vars",
          vars: [
            { name: "L", v: L, changed: mark(changed, "L") },
            { name: "R", v: R, changed: mark(changed, "R") },
            { name: "sum", v: sum, changed: mark(changed, "sum") },
          ],
        },
        out: { t: "output", lines: found ? [`${L} ${R}`] : [] },
      },
    });
    prev = { L, R, sum };
    if (found) break;
    if (sum < target) L++;
    else R--;
  }
  const lines = { more: 7, less: 6, found: 5 };
  return {
    id: "pair-sum",
    kind: "dry-run",
    title: { en: "Two pointers on a = [1, 3, 4, 6, 8, 11], target = 10", "hi-Latn": "Two pointers: a = [1, 3, 4, 6, 8, 11], target = 10" },
    input: "6 10\n1 3 4 6 8 11",
    alt: {
      en: "Dry run of two pointers: L starts at 0 and R at 5; each step adds a[L] and a[R], moves the side that cannot be in any pair, and stops at positions 2 and 3, whose values 4 and 6 add to 10.",
      "hi-Latn": "Two pointers ka dry run: L 0 se aur R 5 se shuru; har kadam a[L] + a[R] jodta hai, jo side kisi pair me nahi aa sakti use hilata hai, aur 2 aur 3 par rukta hai, jinka 4 + 6 = 10.",
    },
    size: { w: 470, h: 196 },
    narrow: {
      size: { w: 310, h: 168 },
      boxes: { note: { x: 8, y: 6, w: 150, h: 24 }, a: { x: 22, y: 40, w: 282, h: 128 }, out: { x: 172, y: 4, w: 130, h: 26 } },
    },
    layers: [
      { id: "note", layer: "text", box: { x: 18, y: 8, w: 200, h: 24 } },
      { id: "a", layer: "array", label: { en: "a", "hi-Latn": "a" }, box: { x: 30, y: 40, w: 420, h: 140 } },
      { id: "v", layer: "vars", box: { x: 0, y: 0, w: 0, h: 0 } },
      { id: "out", layer: "output", label: { en: "output", "hi-Latn": "output" }, box: { x: 330, y: 8, w: 130, h: 26 } },
    ],
    code: {
      "C++": { src: PAIR_CPP, lines },
      Java: { src: PAIR_JAVA, lines },
      Python: { src: PAIR_PY, lines },
    },
    frames,
    report: { test: "samples-1", hits, kept: frames.length },
  };
}

/* ---------------- stack: valid brackets ---------------- */

const BR_CPP = `bool matches(char open, char close) {
    return (open == '(' && close == ')') || (open == '[' && close == ']') || (open == '{' && close == '}');
}

bool isValid(const string& s) {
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
const BR_JAVA = `boolean matches(char open, char close) {
    return (open == '(' && close == ')') || (open == '[' && close == ']') || (open == '{' && close == '}');
}

boolean isValid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.isEmpty() || !matches(st.peek(), c)) return false;
            st.pop();
        }
    }
    return st.isEmpty();
}`;
const BR_PY = `def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    st = []
    for c in s:
        if c in '([{':
            st.append(c)
        elif not st or st[-1] != pairs[c]:
            return False
        else:
            st.pop()
    return not st`;

function bracketsDoc(): VisualDoc {
  const s = "([]{})";
  const open = "([{";
  const pair: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const st: { ch: string; at: number }[] = [];
  const doneAt = new Set<number>();
  const frames: Frame[] = [];
  let hits = 0;
  let prevVars: Vars | undefined;
  for (let i = 0; i < s.length; i++) {
    hits++;
    const c = s[i];
    let caption: Bi;
    let step: string;
    if (open.includes(c)) {
      st.push({ ch: c, at: i });
      step = "push";
      caption = { en: `'${c}' opens a bracket: push it.`, "hi-Latn": `'${c}' bracket kholta hai: stack par push karo.` };
    } else {
      const top = st[st.length - 1];
      if (!top || top.ch !== pair[c]) throw new Error("the sample is valid");
      st.pop();
      doneAt.add(i).add(top.at);
      step = "pop";
      caption = { en: `'${c}' closes the '${top.ch}' on top: they match, pop it.`, "hi-Latn": `'${c}' upar wale '${top.ch}' ko band karta hai: match, pop karo.` };
    }
    frames.push({
      step,
      caption,
      state: {
        s: {
          t: "array",
          cells: [...s].map((v, k) => ({ v, s: (k === i ? "active" : doneAt.has(k) ? "done" : undefined) as CellState | undefined })),
          pointers: [{ name: "i", at: i, tone: "pen" }],
        },
        // One active element per frame (the character read); the stack shows its items plain, "top" marks the end.
        st: { t: "stack", items: st.map((x) => ({ v: x.ch })) },
        v: diffVars(prevVars, [
          { name: "i", v: i },
          { name: "c", v: `'${c}'` },
          { name: "size", v: st.length },
        ]),
        out: { t: "output", lines: [] },
      },
    });
    prevVars = (frames[frames.length - 1].state.v as LayerState & { t: "vars" }).vars;
  }
  hits++;
  frames.push({
    step: "end",
    done: true,
    caption: { en: "The string ended and the stack is empty: valid, print true.", "hi-Latn": "String khatam aur stack khaali: valid, true print karo." },
    state: {
      s: { t: "array", cells: [...s].map((v) => ({ v, s: "done" as CellState })), pointers: [] },
      st: { t: "stack", items: [] },
      v: diffVars(prevVars, [
        { name: "i", v: s.length },
        { name: "c", v: "—" },
        { name: "size", v: st.length },
      ]),
      out: { t: "output", lines: [String(st.length === 0)] },
    },
  });
  return {
    id: "valid-brackets",
    kind: "dry-run",
    title: { en: "A stack on s = ([]{})", "hi-Latn": "Stack: s = ([]{})" },
    input: "([]{})",
    alt: {
      en: "Dry run of a bracket stack on ([]{}): each opening bracket is pushed, each closing one pops the matching bracket on top, and the stack is empty at the end, so the answer is true.",
      "hi-Latn": "([]{}) par bracket stack ka dry run: har kholne wala bracket push hota, har band karne wala upar ka matching bracket pop karta, aur ant me stack khaali, isliye jawab true.",
    },
    size: { w: 470, h: 222 },
    narrow: {
      size: { w: 310, h: 292 },
      boxes: { s: { x: 22, y: 30, w: 282, h: 130 }, st: { x: 36, y: 168, w: 84, h: 116 }, out: { x: 164, y: 240, w: 140, h: 26 } },
    },
    layers: [
      { id: "s", layer: "array", label: { en: "s", "hi-Latn": "s" }, box: { x: 24, y: 44, w: 300, h: 130 } },
      { id: "st", layer: "stack", label: { en: "stack", "hi-Latn": "stack" }, box: { x: 362, y: 24, w: 84, h: 188 } },
      { id: "v", layer: "vars", box: { x: 0, y: 0, w: 0, h: 0 } },
      { id: "out", layer: "output", label: { en: "output", "hi-Latn": "output" }, box: { x: 24, y: 182, w: 200, h: 26 } },
    ],
    code: {
      "C++": { src: BR_CPP, lines: { push: 8, pop: 11, end: 14 } },
      Java: { src: BR_JAVA, lines: { push: 8, pop: 11, end: 14 } },
      Python: { src: BR_PY, lines: { push: 6, pop: 10, end: 11 } },
    },
    frames,
    report: { test: "samples-1", hits, kept: frames.length },
  };
}

/* ---------------- grid: paths around a wall (DP table) ---------------- */

const GR_CPP = `long long gridPaths(const vector<string>& g) {
    int R = g.size(), C = g[0].size();
    vector<vector<long long>> dp(R, vector<long long>(C, 0));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '#') continue;  // a wall: 0 ways
            if (r == 0 && c == 0) { dp[r][c] = 1; continue; }
            long long up = r > 0 ? dp[r - 1][c] : 0;
            long long left = c > 0 ? dp[r][c - 1] : 0;
            dp[r][c] = up + left;
        }
    return dp[R - 1][C - 1];
}`;
const GR_JAVA = `long gridPaths(String[] g) {
    int R = g.length, C = g[0].length();
    long[][] dp = new long[R][C];
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r].charAt(c) == '#') continue;  // a wall: 0 ways
            if (r == 0 && c == 0) { dp[r][c] = 1; continue; }
            long up = r > 0 ? dp[r - 1][c] : 0;
            long left = c > 0 ? dp[r][c - 1] : 0;
            dp[r][c] = up + left;
        }
    return dp[R - 1][C - 1];
}`;
const GR_PY = `def grid_paths(g):
    R, C = len(g), len(g[0])
    dp = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if g[r][c] == '#':
                continue  # a wall: 0 ways
            if r == 0 and c == 0:
                dp[r][c] = 1
                continue
            up = dp[r - 1][c] if r > 0 else 0
            left = dp[r][c - 1] if c > 0 else 0
            dp[r][c] = up + left
    return dp[R - 1][C - 1]`;

function gridDoc(): VisualDoc {
  const g = ["....", "..#.", "...."];
  const R = g.length;
  const C = g[0].length;
  const dp: (number | null)[][] = g.map((row) => [...row].map(() => null));
  const frames: Frame[] = [];
  const snap = (cur: [number, number] | null, cmp: [number, number][], doneAll = false) =>
    dp.map((row, r) =>
      row.map((v, c) => {
        const wall = g[r][c] === "#";
        // The step's own cell is "active" even on a wall (the player draws it hatched, ▲ and the word "wall").
        const s: CellState | undefined =
          cur && cur[0] === r && cur[1] === c
            ? "active"
            : wall
              ? "muted"
              : doneAll && r === R - 1 && c === C - 1
                ? "done"
                : cmp.some(([a, b]) => a === r && b === c)
                  ? "compare"
                  : undefined;
        return { v: wall ? "#" : v, s, wall };
      }),
    );
  let hits = 0;
  let prevVars: Vars | undefined;
  const push = (step: string, caption: Bi, cur: [number, number] | null, cmp: [number, number][], vars: Omit<Vars[number], "changed">[], done = false) => {
    const v = diffVars(prevVars, vars);
    prevVars = v.vars;
    frames.push({
      step,
      caption,
      done,
      state: {
        dp: { t: "grid", rows: snap(cur, cmp, done), rowLabels: ["r0", "r1", "r2"], colLabels: ["c0", "c1", "c2", "c3"] },
        v,
        out: { t: "output", lines: done ? [String(dp[R - 1][C - 1])] : [] },
      },
    });
  };
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      hits++;
      if (g[r][c] === "#") {
        dp[r][c] = 0;
        push("wall", { en: `(${r}, ${c}) is a wall: 0 ways go through it.`, "hi-Latn": `(${r}, ${c}) deewar hai: isse 0 raaste guzarte hain.` }, [r, c], [], [{ name: "r", v: r }, { name: "c", v: c }, { name: "dp[r][c]", v: dp[r][c] }]);
        continue;
      }
      if (r === 0 && c === 0) {
        dp[r][c] = 1;
        push("start", { en: "dp[0][0] = 1: there is one way to stand at the start.", "hi-Latn": "dp[0][0] = 1: shuru par khade rehne ka ek raasta." }, [0, 0], [], [{ name: "r", v: 0 }, { name: "c", v: 0 }, { name: "dp[r][c]", v: dp[0][0] }]);
        continue;
      }
      const up = r > 0 ? (dp[r - 1][c] ?? 0) : 0;
      const left = c > 0 ? (dp[r][c - 1] ?? 0) : 0;
      dp[r][c] = up + left;
      // Row 0 is one frame: every cell there comes only from the left (the harness samples it the same way).
      if (r === 0 && c < C - 1) continue;
      if (r === 0) {
        push("fill", { en: `Row 0: each cell can be reached only from the left, so ${dp[0][C - 1]} way each.`, "hi-Latn": `Row 0: har cell sirf baayein se aata hai, isliye har ek me ${dp[0][C - 1]} raasta.` }, [0, C - 1], [[0, C - 2]], [{ name: "r", v: 0 }, { name: "c", v: C - 1 }, { name: "dp[r][c]", v: dp[0][C - 1] }]);
        continue;
      }
      const cmp: [number, number][] = [];
      if (r > 0) cmp.push([r - 1, c]);
      if (c > 0) cmp.push([r, c - 1]);
      push(
        "fill",
        { en: `dp[${r}][${c}] = up ${up} + left ${left} = ${up + left}.`, "hi-Latn": `dp[${r}][${c}] = upar ${up} + baayein ${left} = ${up + left}.` },
        [r, c],
        cmp,
        [{ name: "r", v: r }, { name: "c", v: c }, { name: "up", v: up }, { name: "left", v: left }],
      );
    }
  hits++;
  push("end", { en: `The bottom-right cell holds the answer: ${dp[R - 1][C - 1]} paths. Return it.`, "hi-Latn": `Neeche-daayein cell me jawab: ${dp[R - 1][C - 1]} raaste. Return karo.` }, null, [], [{ name: "answer", v: dp[R - 1][C - 1] }], true);
  const lines = { wall: 6, start: 7, fill: 10, end: 12 };
  return {
    id: "grid-paths",
    kind: "dry-run",
    title: { en: "A DP table on a 3 × 4 grid with one wall", "hi-Latn": "DP table: 3 × 4 grid, ek deewar" },
    input: "3 4\n....\n..#.\n....",
    alt: {
      en: "Dry run of a DP table: each cell of a 3 by 4 grid holds the number of paths to it, the sum of the cell above and the cell to the left; the wall at row 1, column 2 holds 0, and the bottom-right cell ends with 4.",
      "hi-Latn": "DP table ka dry run: 3 × 4 grid ke har cell me waha tak ke raaston ki ginti, upar aur baayein wale cell ka jod; row 1, column 2 ki deewar me 0, aur neeche-daayein cell me ant me 4.",
    },
    size: { w: 470, h: 214 },
    narrow: {
      size: { w: 300, h: 266 },
      boxes: { dp: { x: 6, y: 24, w: 300, h: 200 }, out: { x: 6, y: 234, w: 160, h: 26 } },
    },
    layers: [
      { id: "dp", layer: "grid", label: { en: "dp", "hi-Latn": "dp" }, box: { x: 70, y: 24, w: 300, h: 180 } },
      { id: "v", layer: "vars", box: { x: 0, y: 0, w: 0, h: 0 } },
      { id: "out", layer: "output", label: { en: "output", "hi-Latn": "output" }, box: { x: 362, y: 24, w: 100, h: 26 } },
    ],
    code: {
      "C++": { src: GR_CPP, lines },
      Java: { src: GR_JAVA, lines },
      Python: { src: GR_PY, lines: { wall: 6, start: 9, fill: 13, end: 14 } },
    },
    frames,
    report: { test: "samples-1", hits, kept: frames.length },
  };
}

export const DOCS = { array: pairDoc(), stack: bracketsDoc(), grid: gridDoc() };
export type DocKey = keyof typeof DOCS;
