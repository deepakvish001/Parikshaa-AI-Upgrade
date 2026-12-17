import { deflateSync } from "node:zlib";
import type { ContestMcqDraft } from "@parikshaa/core";

/**
 * Fifteen MCQs to try a contest with (lane CB, owner 16 Dec 2026): data structures, algorithms and CS basics, written
 * here for Parikshaa. Four carry code in a fenced block; three have a picture, drawn below as a PNG and uploaded by the
 * seed (contest-seed-cli.ts --mcqs), named in the question as `[[img:1]]`.
 */
export const CONTEST_MCQ_SEED: readonly ContestMcqDraft[] = [
  {
    stem: "A stack starts empty. After `push 4`, `push 7`, `pop`, `push 2`, `push 9`, `pop`, which value is on top?",
    options: ["4", "7", "2", "9"],
    correct: [2],
    points: 2,
  },
  {
    stem: "What does this function return for `n = 5`?\n\n```python\ndef f(n):\n    if n <= 1:\n        return n\n    return f(n - 1) + f(n - 2)\n```",
    options: ["3", "5", "8", "13"],
    correct: [1],
    points: 4,
    negativeMarks: 1,
  },
  {
    stem: "How many times does this loop print?\n\n```cpp\nfor (int i = 1; i < 100; i *= 3) {\n    cout << i << \"\\n\";\n}\n```",
    options: ["4", "5", "33", "99"],
    correct: [1],
    points: 4,
    negativeMarks: 1,
  },
  {
    stem: "Binary search runs on a sorted array of 1,000 distinct numbers. At most how many elements does it compare against the target?",
    options: ["9", "10", "100", "500"],
    correct: [1],
    points: 3,
  },
  {
    stem: "Which of these data structures give the minimum element in O(1) time without removing it? Choose every right option.",
    options: ["A min-heap", "A sorted array", "An unsorted linked list", "A hash set"],
    correct: [0, 1],
    points: 4,
    partialCredit: true,
    negativeMarks: 1,
  },
  {
    stem: "What is printed?\n\n```java\nint[] a = {3, 1, 2};\nint s = 0;\nfor (int x : a) {\n    s = s * 10 + x;\n}\nSystem.out.println(s % 7);\n```",
    options: ["0", "3", "4", "5"],
    correct: [2],
    points: 4,
  },
  {
    stem: "The bars in the picture are an array's values, left to right.\n\n[[img:1]]\n\nHow many bars are taller than the bar just to their right?",
    options: ["1", "2", "3", "4"],
    correct: [1],
    points: 3,
    shuffleOptions: false,
  },
  {
    stem: "In the undirected graph pictured, what is the sum of the degrees of all its vertices?\n\n[[img:1]]",
    options: ["4", "5", "8", "10"],
    correct: [3],
    points: 3,
  },
  {
    stem: "The picture shows a binary tree.\n\n[[img:1]]\n\nWhat is its height, counted in edges from the root to the deepest leaf?",
    options: ["1", "2", "3", "7"],
    correct: [1],
    points: 3,
    shuffleOptions: false,
  },
  {
    stem: "Which traversal of a binary search tree visits its keys in ascending order?",
    options: ["Pre-order", "In-order", "Post-order", "Level-order"],
    correct: [1],
    points: 2,
  },
  {
    stem: "A hash table uses chaining and holds `n` keys in `m` buckets. With a good hash function, what is the expected length of one chain?",
    options: ["`O(1)` always", "`n / m`", "`m / n`", "`log n`"],
    correct: [1],
    points: 3,
  },
  {
    stem: "What does this print?\n\n```python\nq = []\nfor x in [5, 3, 8]:\n    q.append(x)\nq.pop(0)\nq.append(1)\nprint(q[0] + q[-1])\n```",
    options: ["4", "6", "9", "13"],
    correct: [0],
    points: 3,
  },
  {
    stem: "Which of these sorting algorithms are stable in their usual form? Choose every right option.",
    options: ["Merge sort", "Quick sort", "Insertion sort", "Selection sort"],
    correct: [0, 2],
    points: 4,
    partialCredit: true,
    negativeMarks: 1,
  },
  {
    stem: "A process asks for a page that is not in memory. What does the operating system meet first?",
    options: ["A deadlock", "A page fault", "A context switch to the disk", "A segmentation fault"],
    correct: [1],
    points: 2,
  },
  {
    stem: "Which SQL clause filters groups after `GROUP BY`, using an aggregate such as `COUNT(*)`?",
    options: ["`WHERE`", "`HAVING`", "`ORDER BY`", "`LIMIT`"],
    correct: [1],
    points: 2,
  },
];

/** The pictures, by the question's place in {@link CONTEST_MCQ_SEED}: each its PNG and what it shows, for a screen reader. */
export const CONTEST_MCQ_PICTURES: Readonly<Record<number, { readonly alt: string; readonly png: () => Buffer }>> = {
  6: { alt: "Five bars, left to right, of heights 2, 5, 1, 4 and 3.", png: () => bars([2, 5, 1, 4, 3]) },
  7: { alt: "A graph of four vertices at a square's corners: the square's four sides and one diagonal are edges.", png: () => graph() },
  8: { alt: "A binary tree: a root, its two children, and each child's two children, seven nodes in all.", png: () => tree() },
};

// --- a small PNG painter: RGB pixels, lines and discs, no text ---------------------------------------------------------

const W = 240;
const H = 160;
type Px = Uint8Array;
const INK = [37, 99, 235] as const;
const LINE = [55, 65, 81] as const;

function canvas(): Px {
  return new Uint8Array(W * H * 3).fill(255);
}
function dot(px: Px, x: number, y: number, c: readonly number[]): void {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (Math.round(y) * W + Math.round(x)) * 3;
  px[i] = c[0]!;
  px[i + 1] = c[1]!;
  px[i + 2] = c[2]!;
}
function rect(px: Px, x0: number, y0: number, x1: number, y1: number, c: readonly number[]): void {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) dot(px, x, y, c);
}
function line(px: Px, x0: number, y0: number, x1: number, y1: number, c: readonly number[]): void {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let s = 0; s <= steps; s++) {
    const x = x0 + ((x1 - x0) * s) / steps;
    const y = y0 + ((y1 - y0) * s) / steps;
    for (let d = -1; d <= 1; d++) {
      dot(px, x + d, y, c);
      dot(px, x, y + d, c);
    }
  }
}
function disc(px: Px, cx: number, cy: number, r: number, c: readonly number[]): void {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) dot(px, cx + x, cy + y, c);
}

function bars(values: readonly number[]): Buffer {
  const px = canvas();
  const top = Math.max(...values);
  const width = Math.floor((W - 40) / values.length);
  values.forEach((v, i) => rect(px, 20 + i * width + 6, H - 15 - Math.round((v / top) * (H - 35)), 20 + (i + 1) * width - 6, H - 15, INK));
  line(px, 10, H - 15, W - 10, H - 15, LINE);
  return png(px);
}

function graph(): Buffer {
  const px = canvas();
  const p = [
    [60, 30],
    [180, 30],
    [180, 130],
    [60, 130],
  ] as const;
  for (const [a, b] of [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0, 2],
  ] as const) line(px, p[a][0], p[a][1], p[b][0], p[b][1], LINE);
  for (const [x, y] of p) disc(px, x, y, 11, INK);
  return png(px);
}

function tree(): Buffer {
  const px = canvas();
  const nodes = [
    [120, 22],
    [65, 78],
    [175, 78],
    [35, 136],
    [95, 136],
    [145, 136],
    [205, 136],
  ] as const;
  for (let i = 1; i < nodes.length; i++) {
    const parent = nodes[Math.floor((i - 1) / 2)]!;
    line(px, parent[0], parent[1], nodes[i]![0], nodes[i]![1], LINE);
  }
  for (const [x, y] of nodes) disc(px, x, y, 10, INK);
  return png(px);
}

const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes: Buffer): number {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC[(c ^ b) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}
/** RGB pixels as a PNG (8 bits a channel, no filter). */
function png(px: Px): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(W, 0);
  header.writeUInt32BE(H, 4);
  header[8] = 8;
  header[9] = 2;
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) Buffer.from(px.buffer, px.byteOffset + y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", header), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
