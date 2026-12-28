import type { Tone } from "./screens.ts";

/**
 * The projects of the Projects page (docs/learn/mock-v7/more.js, the approved mock) and what their demos compute. All
 * of it runs in the browser: a demo is the finished project in small, to play with before building it. The step-by-step
 * guides are not written yet, and the pages say so.
 */

export type ProjectId = "path" | "hash" | "judge" | "lru" | "sql" | "note";

export interface Project {
  readonly id: ProjectId;
  readonly title: string;
  /** What it is, in a line. */
  readonly line: string;
  /** What to do with its demo. */
  readonly say: string;
  /** Its drawing in `/art/`. */
  readonly art: string;
  readonly tone: Tone;
  /** What it is about, and how hard it is to build. */
  readonly topic: string;
  readonly level: "Easy" | "Medium" | "Hard";
  readonly steps: readonly string[];
  /** The chapters to read first: lesson and name. */
  readonly first: readonly (readonly [slug: string, name: string])[];
}

export const PROJECTS: readonly Project[] = [
  {
    id: "path",
    title: "Path finder",
    line: "BFS, Dijkstra and A* drawn on one grid.",
    say: "Press Find the way. Click squares to build walls, then try again.",
    art: "route",
    tone: "sky",
    topic: "Graphs",
    level: "Medium",
    steps: ["Draw a grid and let a click make a wall", "BFS from the start, one ring at a time", "Walk back from the goal to draw the path", "Give squares a cost and switch to Dijkstra", "Add a guess of the distance: A*", "Count the squares each one opens, side by side"],
    first: [["bfs-and-dfs", "BFS and DFS"], ["grid-graphs", "Grid graphs"], ["dijkstra", "Dijkstra"]],
  },
  {
    id: "hash",
    title: "Your own HashMap",
    line: "Buckets, collisions and resizing, then a race against the library.",
    say: "Type a word and put it in. Two words in one bucket is a collision.",
    art: "hash",
    tone: "red",
    topic: "Hashing",
    level: "Medium",
    steps: ["An array of buckets and a hash function", "Put and get, with a list in each bucket", "Count collisions for good and bad hash functions", "Double the buckets when they fill up", "Remove a key without breaking the list", "Race it against the library on 1,00,000 keys"],
    first: [["hashing-patterns", "Hashing patterns"], ["hash-sets-and-maps", "Hash sets and maps"], ["linked-list-basics", "Linked lists"]],
  },
  {
    id: "judge",
    title: "A judge on your laptop",
    line: "Compile, run, compare and time a solution, the way ours does.",
    say: "Judge three solutions of the same problem and compare the verdicts.",
    art: "judge",
    tone: "blue",
    topic: "Systems",
    level: "Hard",
    steps: ["Run a program with a file as its input", "Compare the output, and forgive trailing spaces", "Stop it when the time is over", "Measure time and memory", "Run every test and print one table", "Make random tests and find a failing one"],
    first: [["time-complexity-big-o", "Time complexity"], ["constraints-to-algorithm", "Constraints to algorithm"], ["exact-output-format", "Exact output"]],
  },
  {
    id: "lru",
    title: "LRU cache service",
    line: "The design round favourite, behind a small API.",
    say: "Ask for keys. The cache holds 4. The one unused for longest leaves first.",
    art: "stack",
    tone: "violet",
    topic: "Design",
    level: "Medium",
    steps: ["A map to find a key in O(1)", "A doubly linked list to keep the order", "Get and put, with the oldest key leaving", "Let a key expire after some time", "Put it behind GET and PUT", "Measure the hit rate on a real pattern"],
    first: [["design-lru-cache", "LRU cache"], ["linked-list-basics", "Linked lists"], ["hash-sets-and-maps", "Hash sets and maps"]],
  },
  {
    id: "sql",
    title: "Mini SQL engine",
    line: "Parse, scan, filter and join over CSV files.",
    say: "Pick a query. It runs over 6 rows of a CSV file.",
    art: "sql",
    tone: "navy",
    topic: "Databases",
    level: "Hard",
    steps: ["Read a CSV into rows", "Split a query into words, then a small tree", "SELECT and WHERE with one scan", "ORDER BY and LIMIT", "GROUP BY with a hash map", "JOIN two files, first slow, then with a hash"],
    first: [["hashing-patterns", "Hashing patterns"], ["sorting-with-comparators", "Sorting with comparators"]],
  },
  {
    id: "note",
    title: "Contest notebook",
    line: "Your team reference, built and tested piece by piece.",
    say: "Open a page. This is what your team carries into the regional.",
    art: "book",
    tone: "pink",
    topic: "Contests",
    level: "Medium",
    steps: ["A template that reads fast", "Union find and Fenwick tree", "Modular power and inverse", "KMP and string hashing", "Shortest paths and flows", "Test each page, then print 25 sheets"],
    first: [["fenwick-tree", "Fenwick tree"], ["disjoint-set-union", "Union find"], ["kmp-and-z-function", "KMP"]],
  },
];

/* ---------------- Path finder ---------------- */

export const GRID = { cols: 15, rows: 8, start: 46, goal: 58, walls: [19, 34, 49, 64, 79, 24, 39, 54, 69, 84, 99, 52] } as const;

export interface Found {
  /** Each opened square's distance from the start. */
  readonly far: ReadonlyMap<number, number>;
  /** The squares of a shortest way, goal first; empty when there is none. */
  readonly way: readonly number[];
}

export function bfs(walls: ReadonlySet<number>): Found {
  const far = new Map([[GRID.start as number, 0]]);
  const from = new Map<number, number>();
  const queue: number[] = [GRID.start];
  for (const at of queue) {
    if (at === GRID.goal) break;
    const [r, c] = [Math.floor(at / GRID.cols), at % GRID.cols];
    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]] as const) {
      const [R, C] = [r + dr, c + dc];
      const next = R * GRID.cols + C;
      if (R < 0 || C < 0 || R >= GRID.rows || C >= GRID.cols || walls.has(next) || far.has(next)) continue;
      far.set(next, far.get(at)! + 1);
      from.set(next, at);
      queue.push(next);
    }
  }
  const way: number[] = [];
  if (far.has(GRID.goal)) for (let at: number | undefined = GRID.goal; at !== undefined; at = from.get(at)) way.push(at);
  return { far, way };
}

/* ---------------- Your own HashMap ---------------- */

export const bucketOf = (word: string, buckets: number): number => [...word].reduce((sum, c) => (sum * 31 + c.codePointAt(0)!) >>> 0, 7) % buckets;

export function bucketsOf(words: readonly string[], count: number): readonly (readonly string[])[] {
  const buckets: string[][] = Array.from({ length: count }, () => []);
  for (const word of words) buckets[bucketOf(word, count)]!.push(word);
  return buckets;
}

export const collisions = (buckets: readonly (readonly string[])[]): number => buckets.reduce((sum, b) => sum + Math.max(0, b.length - 1), 0);

/* ---------------- A judge on your laptop ---------------- */

export interface Solution {
  readonly name: string;
  /** Milliseconds of each test that ran. */
  readonly ms: readonly number[];
  /** The test it falls at, and how. */
  readonly fails?: readonly [test: number, verdict: string, ms: number];
}
export const TESTS = 6;
export const SOLUTIONS: readonly Solution[] = [
  { name: "Prefix sums", ms: [12, 14, 15, 18, 31, 44] },
  { name: "Two loops", ms: [12, 13, 90, 410], fails: [4, "Time limit", 1000] },
  { name: "Forgot the empty case", ms: [11, 13], fails: [2, "Wrong answer", 12] },
];

/* ---------------- LRU cache service ---------------- */

export const CACHE_SIZE = 4;
export interface Cache {
  /** The keys, the one used last first. */
  readonly keys: readonly string[];
  readonly hits: number;
  readonly misses: number;
  readonly said: string;
}
export function askCache(cache: Cache, key: string): Cache {
  if (cache.keys.includes(key)) return { ...cache, keys: [key, ...cache.keys.filter((k) => k !== key)], hits: cache.hits + 1, said: `${key} was there` };
  const leaves = cache.keys.length === CACHE_SIZE ? cache.keys.at(-1) : undefined;
  return { ...cache, keys: [key, ...cache.keys].slice(0, CACHE_SIZE), misses: cache.misses + 1, said: `${key} came in${leaves === undefined ? "" : `, ${leaves} left`}` };
}

/* ---------------- Mini SQL engine ---------------- */

type Row = readonly [name: string, city: string, solved: number];
const CSV: readonly Row[] = [["Asha", "Pune", 412], ["Kabir", "Kochi", 398], ["Meher", "Pune", 351], ["Rohan", "Jaipur", 301], ["Sana", "Kochi", 333], ["Tara", "Pune", 275]];

export const QUERIES: readonly { readonly name: string; readonly sql: string; readonly head: readonly [string, string]; readonly run: () => readonly (readonly [string, string | number])[] }[] = [
  { name: "Filter", sql: "SELECT name, solved FROM learners\nWHERE city = 'Pune'", head: ["name", "solved"], run: () => CSV.filter((r) => r[1] === "Pune").map((r) => [r[0], r[2]]) },
  { name: "Sort", sql: "SELECT name, city FROM learners\nORDER BY solved DESC LIMIT 3", head: ["name", "city"], run: () => [...CSV].sort((a, b) => b[2] - a[2]).slice(0, 3).map((r) => [r[0], r[1]]) },
  {
    name: "Group",
    sql: "SELECT city, COUNT(*) FROM learners\nGROUP BY city",
    head: ["city", "count"],
    run: () => {
      const by = new Map<string, number>();
      for (const [, city] of CSV) by.set(city, (by.get(city) ?? 0) + 1);
      return [...by];
    },
  },
];

/* ---------------- Contest notebook ---------------- */

export const NOTEBOOK: readonly (readonly [title: string, code: string])[] = [
  ["Union find", "int p[N];\nint find(int x) {\n    return p[x] == x ? x : p[x] = find(p[x]);\n}\nbool join(int a, int b) {\n    a = find(a), b = find(b);\n    if (a == b) return false;\n    p[a] = b;\n    return true;\n}"],
  ["Fenwick tree", "long long f[N];\nvoid add(int i, long long v) {\n    for (; i < N; i += i & -i) f[i] += v;\n}\nlong long sum(int i) {\n    long long s = 0;\n    for (; i > 0; i -= i & -i) s += f[i];\n    return s;\n}"],
  ["Modular power", "long long power(long long b, long long e, long long m) {\n    long long r = 1 % m;\n    for (b %= m; e; e >>= 1) {\n        if (e & 1) r = r * b % m;\n        b = b * b % m;\n    }\n    return r;\n}"],
  ["KMP", "vector<int> fail(const string& s) {\n    vector<int> f(s.size());\n    for (int i = 1, k = 0; i < (int)s.size(); i++) {\n        while (k && s[i] != s[k]) k = f[k - 1];\n        if (s[i] == s[k]) k++;\n        f[i] = k;\n    }\n    return f;\n}"],
];
