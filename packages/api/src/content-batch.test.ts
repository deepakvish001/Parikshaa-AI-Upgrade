import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * scripts/content-batch.mjs (owner, 8 Dec 2026): the rest of Learn's content through the Message Batches API, with the
 * prompt pack's own prompts (docs/learn/launch/CONTENT-PROMPTS.md). No network here: the API is a fake object given to
 * the module, and the gates of `check` are a fake tool runner. Models are placeholders ("model-a"): the repo names none.
 */

type Box = { copy: string | undefined; inputs: string[] };
type Block = { type: string; text: string; cache_control?: { type: string; ttl?: string } };
type Message = { role: string; content: string };
type Params = { model: string; max_tokens: number; system: Block[]; messages: Message[]; output_config?: { effort: string } } & Record<string, unknown>;
type Request = { custom_id: string; params: Params };
type Usage = Record<string, unknown>;
type Prices = { in: number; out: number; cache_read: number };
type Ledger = { runs: Record<string, Record<string, unknown>> };
type Reply = { files: { path: string; part: number; content: string; closed: boolean }[]; status: { selfCheck: string | null; next: string[]; continues: string[]; disagree: string[] }; problems: string[]; stray: number };
type Batch = {
  JOBS: Record<string, { prompts: string[]; dirs: string[]; effort: string }>;
  FORBIDDEN_PARAMS: readonly string[];
  packPrompts(text: string): Map<string, Box>;
  jobPrompts(job: string, prompts: Map<string, Box>): string[];
  fixPrompt(prompts: Map<string, Box>): string;
  parseReply(text: string): Reply;
  renderFiles(files: { path: string; content: string }[]): string;
  safePath(p: string): boolean;
  pathFits(job: string, expect: Record<string, unknown>, path: string): { ok: boolean; why?: string };
  usageCost(usage: Usage, prices: Prices, ttl?: string): number;
  requestCost(t: { systemTokens: number; userTokens: number; outputTokens: number; maxTokens: number }, prices: Prices, opts?: { cacheTtl?: string; cacheHitRate?: number }): { usd: number; worstUsd: number };
  budgetCheck(ledger: Ledger, estimate: number, maxUsd: number): { ok: boolean; spent: number; pending: number; total: number; message: string };
  ledgerTotals(ledger: Ledger): { spent: number; pending: number };
  requestProblems(r: Request): string[];
  chapterCards(text: string): Map<string, { stage: string; chapter: string; text: string }>;
  cardFacts(text: string): { words: number; examples: number; quiz: number; problems: number; byLevel: Record<string, number>; positions: Record<string, [number, number]>; band: [number, number] | null };
  checkPlan(md: string, card: string): string[];
  main(argv: string[], options?: Record<string, unknown>): Promise<number>;
};

let batch: Batch;
let pack: string;
let prompts: Map<string, Box>;
let tmp: string;
beforeAll(async () => {
  batch = (await import(new URL("../../../scripts/content-batch.mjs", import.meta.url).href)) as Batch;
  pack = readFileSync(new URL("../../../docs/learn/launch/CONTENT-PROMPTS.md", import.meta.url), "utf8");
  prompts = batch.packPrompts(pack);
  tmp = mkdtempSync(join(tmpdir(), "content-batch-"));
});
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const PRICES = ["--price-in", "4", "--price-out", "20", "--price-cache-read", "0.4"];
const NOW = () => new Date("2026-12-08T10:00:00Z");

/** A fake of the SDK's client: the batch it was given, the status it reports, the results it streams. */
function fakeClient() {
  const fake = {
    created: [] as Request[][],
    status: "ended",
    results: [] as unknown[],
    counted: 0,
    messages: {
      countTokens: async (p: { messages: Message[] }) => {
        fake.counted++;
        return { input_tokens: 100 + p.messages.reduce((n, m) => n + m.content.length, 0) };
      },
      batches: {
        create: async ({ requests }: { requests: Request[] }) => {
          fake.created.push(requests);
          return { id: `msgbatch_${fake.created.length}`, processing_status: "in_progress", created_at: "2026-12-08T10:00:00Z" };
        },
        retrieve: async (id: string) => ({ id, processing_status: fake.status, request_counts: { processing: 0, succeeded: 3, errored: 1, canceled: 0, expired: 1 }, ended_at: "2026-12-08T11:00:00Z" }),
        results: async () =>
          (async function* () {
            for (const r of fake.results) yield r;
          })(),
      },
    },
  };
  return fake;
}

/** One command, in a world of its own: runs, ledger and config under `dir`. */
function world(dir: string, extra: Record<string, unknown> = {}) {
  const runsDir = join(dir, "runs");
  const stateDir = join(dir, "state");
  return {
    runsDir,
    stateDir,
    run: async (argv: string[], more: Record<string, unknown> = {}) => {
      let out = "";
      let err = "";
      const code = await batch.main(argv, { runsDir, stateDir, now: NOW, env: {}, out: (s: string) => (out += s), err: (s: string) => (err += s), ...extra, ...more });
      return { code, out, err };
    },
    requests: (run: string) =>
      readFileSync(join(runsDir, run, "requests.jsonl"), "utf8")
        .split("\n")
        .filter((l) => l !== "")
        .map((l) => JSON.parse(l) as Request),
    json: (...parts: string[]) => JSON.parse(readFileSync(join(dir, ...parts), "utf8")) as Record<string, unknown>,
  };
}

const fence = "`````";
const file = (path: string, body: string, lang = "markdown") => `### FILE: ${path}\n${fence}${lang}\n${body}\n${fence}`;
const usage = (out: number) => ({ input_tokens: 2000, output_tokens: out, cache_creation_input_tokens: 9000, cache_read_input_tokens: 0, cache_creation: { ephemeral_5m_input_tokens: 0, ephemeral_1h_input_tokens: 9000 } });

describe("content batch: the prompt pack", () => {
  it("finds the COPY THIS box of every job (P0 first), and fails loudly when one is missing", () => {
    for (const job of Object.keys(batch.JOBS)) {
      const texts = batch.jobPrompts(job, prompts);
      expect(texts.length).toBe(1 + batch.JOBS[job]!.prompts.length);
      expect(texts[0]).toMatch(/^You are a senior content writer and teacher for Parikshaa/);
      for (const t of texts) expect(t).not.toMatch(/^``````$/m);
    }
    expect(batch.jobPrompts("P1", prompts)[1]).toMatch(/^JOB P1: THE LONG EDITORIAL/);
    expect(batch.jobPrompts("P6b", prompts)[1]).toMatch(/^JOB P6b: A NEW CHAPTER/);
    // P10 is P6's box and its own extra box (A2).
    const p10 = batch.jobPrompts("P10", prompts);
    expect(p10[1]).toMatch(/^JOB P6: ONE NEW CODING PROBLEM/);
    expect(p10[2]).toMatch(/^JOB P10: AN ORIGINAL CONTEST PROBLEM/);
    expect(batch.fixPrompt(prompts)).toMatch(/^FIX: our validator and reviewer checked your files/);
    // The P0 box ends with its own self-check, not cut at the inner five-backtick example.
    expect(batch.jobPrompts("P1", prompts)[0]).toContain("[ ] Every fact, number and output was checked by hand.");
    // A pack without P4's COPY THIS box: P4 refuses, the others still plan.
    const broken = pack.replace(/(### P4\. [^\n]*\n[\s\S]*?)\*\*COPY THIS\*\*/, "$1**COPY THAT**");
    const p = batch.packPrompts(broken);
    expect(() => batch.jobPrompts("P4", p)).toThrow(/no COPY THIS box under "### P4\."/);
    expect(batch.jobPrompts("P5", p)).toHaveLength(2);
    expect(() => batch.jobPrompts("P1", batch.packPrompts(pack.replace("### P0. Master context", "### PX. Master context")))).toThrow(/no COPY THIS box under "### P0\."/);
  });
});

describe("content batch: plan", () => {
  it("builds P1 requests: the cached system (P0, then the job), the INPUT and the one-reply note, effort and max_tokens by level, nothing a batch rejects", async () => {
    const w = world(join(tmp, "plan-p1"));
    // kth-smallest-by-counting is L1 (S2); debug-line-left is L0 (S0).
    const r = await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left,kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "p1-two"]);
    expect(r.err).toBe("");
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/planned 2 P1 requests/);
    expect(r.out).toMatch(/expected \$\d+\.\d\d · worst case \$\d+\.\d\d/);
    const reqs = w.requests("p1-two");
    expect(reqs.map((q) => q.custom_id)).toEqual(["p1-0001-debug-line-left", "p1-0002-kth-smallest-by-counting"]);
    for (const q of reqs) {
      expect(batch.requestProblems(q)).toEqual([]);
      for (const k of batch.FORBIDDEN_PARAMS) expect(q.params).not.toHaveProperty(k);
      expect(Object.keys(q.params).sort()).toEqual(["max_tokens", "messages", "model", "output_config", "system"]);
      expect(q.params.model).toBe("model-a");
      expect(q.params.output_config).toEqual({ effort: "high" });
      expect(q.params.system.map((b) => b.text)).toEqual(batch.jobPrompts("P1", prompts));
      for (const b of q.params.system) expect(b.cache_control).toEqual({ type: "ephemeral", ttl: "1h" });
      expect(q.params.messages).toHaveLength(1);
      expect(q.params.messages[0]!.role).toBe("user");
      const user = q.params.messages[0]!.content;
      expect(user).toMatch(/^INPUT FOR P1 \(long editorial\) · problem /);
      expect(user).toContain("BATCH MODE");
      expect(user).toContain("do not reply READY");
      expect(user).toContain('never write "CONTINUES:"');
    }
    expect(reqs[1]!.params.messages[0]!.content).toContain("editorials/kth-smallest-by-counting/editorial.md, then editorials/kth-smallest-by-counting/editorial.hg.md");
    // A longer level asks for more room.
    expect(reqs[1]!.params.max_tokens).toBeGreaterThan(reqs[0]!.params.max_tokens);
    const manifest = w.json("runs", "p1-two", "manifest.json") as { items: { expect: { files: string[] }; level: string }[]; estimate: { usd: number; worst_usd: number }; batch: unknown };
    expect(manifest.items.map((i) => i.level)).toEqual(["L0", "L1"]);
    expect(manifest.items[0]!.expect.files).toEqual(["editorials/debug-line-left/editorial.md", "editorials/debug-line-left/editorial.hg.md"]);
    expect(manifest.estimate.worst_usd).toBeGreaterThan(manifest.estimate.usd);
    expect(manifest.batch).toBeNull();
    // A 5-minute cache, the model's own effort and a fixed cap.
    const again = await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", "--model", "model-a", ...PRICES, "--name", "p1-five", "--cache-ttl", "5m", "--effort", "none", "--max-tokens", "50000"]);
    expect(again.code).toBe(0);
    const q = w.requests("p1-five")[0]!;
    expect(q.params.system[0]!.cache_control).toEqual({ type: "ephemeral" });
    expect(q.params).not.toHaveProperty("output_config");
    expect(q.params.max_tokens).toBe(50000);
  });

  it("needs a model and the prices, from flags or the local config, and never plans over a submitted run", async () => {
    const w = world(join(tmp, "plan-needs"));
    expect((await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", ...PRICES])).err).toMatch(/give the model: --model <id>/);
    expect((await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", "--model", "model-a"])).err).toMatch(/give the list price --price-in/);
    expect((await w.run(["plan", "--job", "P9", "--model", "model-a", ...PRICES])).err).toMatch(/--job takes P1, P2, P3, P4, P5, P6, P6b, P10/);
    mkdirSync(w.stateDir, { recursive: true });
    writeFileSync(join(w.stateDir, "config.json"), JSON.stringify({ model: "model-b", prices: { in: 1, out: 2, cache_read: 0.1 }, jobs: { P1: { model: "model-a", effort: "xhigh" } } }));
    const r = await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", "--name", "from-config"]);
    expect(r.code).toBe(0);
    const q = w.requests("from-config")[0]!;
    expect(q.params.model).toBe("model-a");
    expect(q.params.output_config).toEqual({ effort: "xhigh" });
    expect((await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", "--name", "from-config"])).err).toMatch(/exists; --force plans it again/);
  });

  it("counts input tokens with the API when asked (--exact), and estimates a run again at new prices", async () => {
    const fake = fakeClient();
    const w = world(join(tmp, "plan-exact"), { client: fake });
    const r = await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left,kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "exact", "--exact"]);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/input counted by the API/);
    // One count of the system alone, then one per request.
    expect(fake.counted).toBe(3);
    const manifest = w.json("runs", "exact", "manifest.json") as { exact: boolean; items: { tokens: { systemTokens: number; userTokens: number } }[]; estimate: { usd: number } };
    const reqs = w.requests("exact");
    expect(manifest.exact).toBe(true);
    expect(manifest.items.map((i) => i.tokens.systemTokens)).toEqual([101, 101]);
    expect(manifest.items.map((i) => i.tokens.userTokens)).toEqual(reqs.map((q) => q.params.messages[0]!.content.length - 1));
    const again = await w.run(["estimate", "exact", "--price-out", "40"]);
    expect(again.code).toBe(0);
    const after = w.json("runs", "exact", "manifest.json") as { estimate: { usd: number }; prices: { out: number } };
    expect(after.prices.out).toBe(40);
    expect(after.estimate.usd).toBeGreaterThan(manifest.estimate.usd);
    expect(again.out).toMatch(/budget: spent \$0\.00, pending \$0\.00/);
  });

  it("sizes MCQ requests by the box's count and refuses a box too big for one reply", async () => {
    const w = world(join(tmp, "plan-mcq"));
    const box = (count: number, first: string) => `INPUT FOR P3\npurpose: checkpoint (reserved)\nstage: S1\nset: first\ncount: ${count}\nslug prefix: chk-s1-\nfirst number: ${first}\nauthor: Parikshaa content team\n`;
    const input = join(tmp, "p3-boxes.txt");
    writeFileSync(input, `notes before the first box are skipped\n\`\`\`\`\`\`text\n${box(10, "01")}\`\`\`\`\`\`\n\n${box(15, "11")}`);
    const r = await w.run(["plan", "--job", "P3", "--input", input, "--model", "model-a", ...PRICES, "--name", "p3"]);
    expect(r.code).toBe(0);
    const reqs = w.requests("p3");
    expect(reqs.map((q) => q.custom_id)).toEqual(["p3-0001-chk-s1-01", "p3-0002-chk-s1-11"]);
    expect(reqs[0]!.params.messages[0]!.content).toMatch(/^INPUT FOR P3\n/);
    expect(reqs[0]!.params.messages[0]!.content).not.toContain("``````");
    expect(reqs[0]!.params.messages[0]!.content).toContain('all 10 questions of the INPUT, one mcq/<slug>/item.json each (the job\'s "10 per reply" does not apply');
    expect(reqs[1]!.params.max_tokens).toBeGreaterThanOrEqual(reqs[0]!.params.max_tokens);
    const manifest = w.json("runs", "p3", "manifest.json") as { items: { expect: { prefix: string }; count: number }[] };
    expect(manifest.items.map((i) => [i.expect.prefix, i.count])).toEqual([["mcq/chk-s1-", 10], ["mcq/chk-s1-", 15]]);
    writeFileSync(input, box(25, "01"));
    const big = await w.run(["plan", "--job", "P3", "--input", input, "--model", "model-a", ...PRICES, "--name", "p3-big"]);
    expect(big.code).toBe(2);
    expect(big.err).toMatch(/count 25; one request writes at most 20 questions .*split it into boxes/);
    // P5's slugs come from its section and topic.
    writeFileSync(input, "INPUT FOR P5\nsection: aptitude-quant\ntopic: percentages\ncount: 10\nfirst number: 01\n");
    expect((await w.run(["plan", "--job", "P5", "--input", input, "--model", "model-a", ...PRICES, "--name", "p5"])).code).toBe(0);
    expect((w.json("runs", "p5", "manifest.json") as { items: { key: string }[] }).items[0]!.key).toBe("apt-quant-percentages-01");
  });

  it("reads the chapter cards for P6b and turns a checked P6b plan into one P6 request per problem", async () => {
    const cards = batch.chapterCards(readFileSync(new URL("../../../docs/content/briefs/CHAPTER-CARDS-S6-S12.md", import.meta.url), "utf8"));
    expect(cards.size).toBe(164);
    const card = cards.get("tree-basics-traversals")!;
    expect(card.stage).toBe("S6");
    const facts = batch.cardFacts(card.text);
    expect(facts).toMatchObject({ words: 2300, examples: 5, quiz: 10, problems: 13, byLevel: { L0: 2, L1: 8, L2: 3 }, band: [1100, 1400] });
    expect(facts.positions.L2).toEqual([11, 13]);
    const levels = ["L0", "L0", ...Array(8).fill("L1"), "L2", "L2", "L2"] as string[];
    const row = (n: number, level: string, idea = "count the nodes on each level") => `| ${n} | ${n} | ${level} | ${"ABCD"[n % 4]} | ${1100 + n * 20} | story-${n} | Story ${n} | ${idea} | binary-tree | kth-call-in-tree, boss-chain-depths |`;
    const plan = ["# Problem plan: tree-basics-traversals", "", "| # | Position | Level | Rung | Rating | Slug | Title | Idea in one line | Topics / patterns | Related |", "|---|---|---|---|---|---|---|---|---|---|", ...levels.map((l, i) => row(i + 1, l, i === 0 ? "print the preorder (blank starter)" : `idea ${i + 1}`)), "", "Interleaving: story-12 uses recursion"].join("\n");
    expect(batch.checkPlan(plan, card.text)).toEqual([]);
    expect(batch.checkPlan(plan.replace("| 13 | 13 | L2 |", "| 13 | 13 | L1 |").replace("story-5 |", "story-4 |"), card.text)).toEqual([
      "plan: 9 L1 problems, the card asks for 8",
      "plan: 2 L2 problems, the card asks for 3",
      "plan row 5: the slug story-4 twice",
      "plan row 13: position 13, the card puts L1 at 3-10",
    ]);
    const w = world(join(tmp, "plan-p6"));
    const p6b = await w.run(["plan", "--job", "P6b", "--cards", "tree-basics-traversals", "--model", "model-a", ...PRICES, "--name", "p6b"]);
    expect(p6b.code).toBe(0);
    const q = w.requests("p6b")[0]!;
    expect(q.params.messages[0]!.content).toMatch(/^CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-basics-traversals\n/);
    expect(q.params.messages[0]!.content).toContain("plans/tree-basics-traversals.md, lessons/tree-basics-traversals/lesson.md");
    // P6 reads the plan from a P6b delivery.
    mkdirSync(join(w.runsDir, "p6b", "delivery", "plans"), { recursive: true });
    writeFileSync(join(w.runsDir, "p6b", "delivery", "plans", "tree-basics-traversals.md"), plan);
    const p6 = await w.run(["plan", "--job", "P6", "--plans", "p6b", "--cards", "tree-basics-traversals", "--level", "L2", "--model", "model-a", ...PRICES, "--name", "p6"]);
    expect(p6.err).toBe("");
    const reqs = w.requests("p6");
    expect(reqs.map((x) => x.custom_id)).toEqual(["p6-0001-story-11", "p6-0002-story-12", "p6-0003-story-13"]);
    const user = reqs[0]!.params.messages[0]!.content;
    expect(user).toContain("\n\nPROBLEM TO WRITE\nslug: story-11\ntitle: Story 11\nlevel: L2 · rating: 1320 · rung: D (stretch)\nposition: 11\n");
    expect(user).toContain("other problems of this chapter (do not repeat their story or idea): story-1: print the preorder (blank starter); story-2: idea 2;");
    expect(reqs[0]!.params.system.map((b) => b.text)).toEqual(batch.jobPrompts("P6", prompts));
    // A plan that does not match its card is not planned from.
    writeFileSync(join(w.runsDir, "p6b", "delivery", "plans", "tree-basics-traversals.md"), plan.replace(/\| 2 \| 2 \| L0 \|[^\n]*\n/, ""));
    expect((await w.run(["plan", "--job", "P6", "--plans", "p6b", "--cards", "tree-basics-traversals", "--model", "model-a", ...PRICES, "--name", "p6-bad"])).err).toMatch(/the plan of tree-basics-traversals is not right yet[\s\S]*1 L0 problems, the card asks for 2/);
  });
});

describe("content batch: replies", () => {
  it('reads "### FILE:" blocks: nested fences, parts, a cut-off end and the status lines', () => {
    const editorial = "## Problem\n\n```cpp\nint main() {}\n```\n\nText.";
    const text = [
      file("editorials/a/editorial.md", editorial),
      "",
      file("editorials/a/editorial.hg.md (part 1)", "## Samasya\n\nPehla hissa."),
      "CONTINUES: editorials/a/editorial.hg.md (part 1)",
      file("editorials/a/editorial.hg.md (part 2)", "Doosra hissa."),
      "DISAGREE: the depth message: the proof is there",
      "a stray line",
      "SELF-CHECK: passed (2 files)",
      "### FILE: editorials/a/extra.md",
      "no fence here",
      "### FILE: mcq/x-01/item.json",
      `${fence}json`,
      '{"slug": "x-01",',
    ].join("\n");
    const r = batch.parseReply(text);
    expect(r.files.map((f) => [f.path, f.closed])).toEqual([
      ["editorials/a/editorial.md", true],
      ["editorials/a/editorial.hg.md", true],
      ["mcq/x-01/item.json", false],
    ]);
    expect(r.files[0]!.content).toBe(`${editorial}\n`);
    expect(r.files[1]!.content).toBe("## Samasya\n\nPehla hissa.\n\nDoosra hissa.\n");
    expect(r.files[2]!.content).toBe('{"slug": "x-01",\n');
    expect(r.status.selfCheck).toBe("passed (2 files)");
    expect(r.status.continues).toHaveLength(1);
    expect(r.status.disagree).toEqual(["DISAGREE: the depth message: the proof is there"]);
    expect(r.problems).toEqual(['editorials/a/extra.md: the "### FILE:" line has no fenced block under it']);
    // "a stray line" and the line under the fenceless FILE line.
    expect(r.stray).toBe(2);
    // A closing fence may be longer than the opening one; a file given twice whole keeps the later one.
    const twice = batch.parseReply(`${file("plans/x.md", "one")}\n### FILE: plans/x.md\n${fence}markdown\ntwo\n\`\`\`\`\`\`\``);
    expect(twice.files).toEqual([{ path: "plans/x.md", part: 1, lang: "markdown", content: "two\n", closed: true }]);
    expect(twice.problems).toEqual(["plans/x.md: given twice in one reply; the later one is kept"]);
    // Rendering files back gives the same files.
    const files = [{ path: "lessons/c/lesson.md", content: "## [why] Why\n\n```cpp run\nint x;\n```\n" }, { path: "mcq/a-01/item.json", content: "{}\n" }];
    expect(batch.parseReply(batch.renderFiles(files)).files.map((f) => ({ path: f.path, content: f.content }))).toEqual(files);
  });

  it("writes only plain paths inside the item's own folder", () => {
    expect(batch.safePath("editorials/a/editorial.md")).toBe(true);
    for (const bad of ["/etc/passwd", "editorials/../x.md", "editorials\\a.md", "editorial.md", "editorials/a b/x.md", "editorials/.hidden/x"]) expect(batch.safePath(bad)).toBe(false);
    expect(batch.pathFits("P1", { files: ["editorials/a/editorial.md"] }, "editorials/a/editorial.md").ok).toBe(true);
    expect(batch.pathFits("P1", { files: ["editorials/a/editorial.md"] }, "editorials/b/editorial.md").ok).toBe(false);
    expect(batch.pathFits("P1", { files: ["editorials/a/editorial.md"] }, "problems/a/item.json").why).toMatch(/P1 writes only under editorials\//);
    expect(batch.pathFits("P3", { prefix: "mcq/chk-s1-" }, "mcq/chk-s1-loops-03/item.json").ok).toBe(true);
    expect(batch.pathFits("P3", { prefix: "mcq/chk-s1-" }, "mcq/dsa-loops-03/item.json").ok).toBe(false);
    expect(batch.pathFits("P6", { folder: "problems/story-1/" }, "problems/story-1/solutions/reference.py").ok).toBe(true);
    expect(batch.pathFits("P6", { folder: "problems/story-1/" }, "problems/story-10/item.json").ok).toBe(false);
  });
});

describe("content batch: money", () => {
  const prices = { in: 10, out: 50, cache_read: 1 };
  it("costs a result at batch rates: uncached input, cache writes by TTL, cache reads, output", () => {
    const u = { input_tokens: 1000, output_tokens: 2000, cache_creation_input_tokens: 300, cache_read_input_tokens: 3000, cache_creation: { ephemeral_5m_input_tokens: 100, ephemeral_1h_input_tokens: 200 } };
    expect(batch.usageCost(u, prices)).toBeCloseTo((0.5 * (1000 * 10 + (100 * 1.25 + 200 * 2) * 10 + 3000 * 1 + 2000 * 50)) / 1e6, 10);
    // Without the TTL breakdown, the run's TTL prices the writes.
    const flat = { ...u, cache_creation: null };
    expect(batch.usageCost(flat, prices, "5m")).toBeCloseTo((0.5 * (1000 * 10 + 300 * 1.25 * 10 + 3000 + 2000 * 50)) / 1e6, 10);
    expect(batch.usageCost(flat, prices, "1h")).toBeCloseTo((0.5 * (1000 * 10 + 300 * 2 * 10 + 3000 + 2000 * 50)) / 1e6, 10);
    // Before the run: half the system read from the cache, half written; the worst case writes it every time and uses max_tokens.
    const c = batch.requestCost({ systemTokens: 10000, userTokens: 5000, outputTokens: 20000, maxTokens: 40000 }, prices, { cacheTtl: "1h", cacheHitRate: 0.5 });
    expect(c.usd).toBeCloseTo((0.5 * (10000 * (0.5 * 1 + 0.5 * 10 * 2) + 5000 * 10 + 20000 * 50)) / 1e6, 10);
    expect(c.worstUsd).toBeCloseTo((0.5 * (10000 * 10 * 2 + 5000 * 10 + 40000 * 50)) / 1e6, 10);
  });

  it("refuses a run that would pass the budget, counting the money spent and the runs still pending", async () => {
    const ledger = { runs: { a: { status: "fetched", batch_id: "b1", estimate_usd: 40, actual_usd: 50 }, b: { status: "submitted", batch_id: "b2", estimate_usd: 30 }, c: { status: "planned" } } };
    expect(batch.ledgerTotals(ledger)).toEqual({ spent: 50, pending: 30 });
    expect(batch.budgetCheck(ledger, 25, 100)).toMatchObject({ ok: false, total: 105 });
    expect(batch.budgetCheck(ledger, 20, 100)).toMatchObject({ ok: true, total: 100 });
    expect(batch.budgetCheck(ledger, 1, Number.NaN).ok).toBe(false);
    // Through the command: the first run goes, the second waits on the first's pending estimate.
    const fake = fakeClient();
    const w = world(join(tmp, "budget"), { client: fake });
    await w.run(["plan", "--job", "P1", "--slugs", "debug-line-left", "--model", "model-a", ...PRICES, "--name", "one"]);
    await w.run(["plan", "--job", "P1", "--slugs", "kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "two"]);
    const one = w.json("runs", "one", "manifest.json") as { estimate: { usd: number } };
    const two = w.json("runs", "two", "manifest.json") as { estimate: { usd: number } };
    const max = String(Math.ceil((one.estimate.usd + two.estimate.usd / 2) * 100) / 100);
    expect((await w.run(["submit", "one"])).err).toMatch(/submit needs --max-usd N/);
    const dry = await w.run(["submit", "one", "--max-usd", max, "--dry-run"]);
    expect(dry.code).toBe(0);
    expect(dry.out).toMatch(/system: 2 blocks \(\d+ chars, cached 1h; \d+ chars, cached 1h\)/);
    expect(dry.out).toMatch(/dry run: nothing was sent/);
    expect(fake.created).toHaveLength(0);
    const sent = await w.run(["submit", "one", "--max-usd", max]);
    expect(sent.code).toBe(0);
    expect(fake.created).toHaveLength(1);
    expect(fake.created[0]).toEqual(w.requests("one"));
    expect((w.json("state", "ledger.json") as Ledger).runs.one).toMatchObject({ batch_id: "msgbatch_1", status: "submitted", estimate_usd: one.estimate.usd });
    expect((await w.run(["submit", "one", "--max-usd", max])).err).toMatch(/already submitted \(batch msgbatch_1\)/);
    const refused = await w.run(["submit", "two", "--max-usd", max]);
    expect(refused.code).toBe(1);
    expect(refused.out).toMatch(/OVER the budget: this run \$[\d.]+ \+ spent \$0\.00 \+ pending \$[\d.]+/);
    expect(fake.created).toHaveLength(1);
    // With no key and no client, nothing is sent and nothing is printed of a key.
    const keyless = world(join(tmp, "budget"));
    const r = await keyless.run(["submit", "two", "--max-usd", "1000"]);
    expect(r.code).toBe(2);
    expect(r.err).toMatch(/no API key in this environment/);
  });
});

describe("content batch: fetch, check and fix", () => {
  const slugs = ["debug-line-left", "kth-smallest-by-counting", "greeting-lines-swapped", "blank-line-letter", "pipe-row-record"];

  it("keys results by custom_id in any order, writes the delivery, records cut-offs, refusals, errors and expiry, then checks and fixes", async () => {
    const fake = fakeClient();
    const tools: string[][] = [];
    const runTool = (script: string, args: string[]) => {
      tools.push([script, ...args]);
      // The pack's intake gate, as JSON: the first editorial passes, the second fails G4.
      return {
        status: 1,
        stdout: JSON.stringify({ ok: false, global: ["G6 (not from this intake): a clash elsewhere"], reports: [
          { kind: "problem", slug: slugs[0], status: "PASS", gates: { G1: [], G2: [], G3: [], G4: [], G5: [], G6: [] }, warnings: [], notes: [] },
          { kind: "problem", slug: slugs[1], status: "FAIL", gates: { G1: [], G2: [], G3: [], G4: ["en: 3,100 words, below 85% of 5,500"], G5: [], G6: [] }, warnings: [], notes: [] },
        ] }),
        stderr: "",
      };
    };
    const w = world(join(tmp, "flow"), { client: fake, runTool });
    const planned = await w.run(["plan", "--job", "P1", "--slugs", slugs.join(","), "--model", "model-a", ...PRICES, "--name", "p1"]);
    expect(planned.err).toBe("");
    const reqs = w.requests("p1");
    const ids = reqs.map((q) => q.custom_id);
    expect((await w.run(["submit", "p1", "--max-usd", "100"])).code).toBe(0);
    const en = (s: string) => `editorials/${s}/editorial.md`;
    const hg = (s: string) => `editorials/${s}/editorial.hg.md`;
    const byId = (k: number) => ids.find((id) => id.endsWith(slugs[k]!))!;
    // Results in reverse order of the requests.
    fake.results = [
      { custom_id: byId(4), result: { type: "expired" } },
      { custom_id: byId(3), result: { type: "errored", error: { type: "error", error: { type: "overloaded_error", message: "busy" } } } },
      { custom_id: byId(2), result: { type: "succeeded", message: { stop_reason: "refusal", stop_details: { category: null, explanation: "no" }, usage: usage(10), content: [] } } },
      { custom_id: byId(1), result: { type: "succeeded", message: { stop_reason: "max_tokens", usage: usage(30000), content: [{ type: "thinking", thinking: "" }, { type: "text", text: `${file(en(slugs[1]!), "## Problem\n\nLong text.")}\n${file(hg(slugs[1]!), "## Samasya\n\nAadha")}`.replace(/\n`````$/, "") }] } } },
      { custom_id: byId(0), result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(20000), content: [{ type: "text", text: `${file(en(slugs[0]!), "## Problem\n\nEnglish.")}\n\n${file(hg(slugs[0]!), "## Samasya\n\nHinglish.")}\n${file("editorials/other-slug/editorial.md", "x")}\nSELF-CHECK: passed (2 files)` }] } } },
      { custom_id: "p1-9999-not-ours", result: { type: "expired" } },
    ];
    fake.status = "in_progress";
    const early = await w.run(["fetch", "p1"]);
    expect(early.code).toBe(3);
    expect(early.out).toMatch(/is in_progress; fetch again later/);
    fake.status = "ended";
    expect((await w.run(["status", "p1"])).out).toMatch(/^run p1: batch msgbatch_1 ended; processing 0, succeeded 3, errored 1, canceled 0, expired 1; ended .*\nnext: node scripts\/content-batch\.mjs fetch p1\n$/);
    const got = await w.run(["fetch", "p1"]);
    expect(got.err).toBe("");
    expect(got.code).toBe(0);
    const delivery = join(w.runsDir, "p1", "delivery");
    expect(readFileSync(join(delivery, en(slugs[0]!)), "utf8")).toBe("## Problem\n\nEnglish.\n");
    expect(readFileSync(join(delivery, hg(slugs[0]!)), "utf8")).toBe("## Samasya\n\nHinglish.\n");
    expect(readFileSync(join(delivery, en(slugs[1]!)), "utf8")).toBe("## Problem\n\nLong text.\n");
    expect(existsSync(join(delivery, hg(slugs[1]!)))).toBe(false);
    expect(existsSync(join(delivery, "editorials", "other-slug"))).toBe(false);
    const report = w.json("runs", "p1", "report.json") as { items: Record<string, { status: string; files: string[]; missing: string[]; problems: string[]; error?: { type: string }; refusal?: unknown; self_check?: string }>; unknown: string[]; cost_usd: number; counts: Record<string, number> };
    expect(report.unknown).toEqual(["p1-9999-not-ours"]);
    expect(report.counts).toEqual({ expired: 1, errored: 1, refused: 1, truncated: 1, succeeded: 1 });
    expect(report.items[byId(0)]).toMatchObject({ status: "succeeded", files: [en(slugs[0]!), hg(slugs[0]!)], missing: [], self_check: "passed (2 files)" });
    expect(report.items[byId(0)]!.problems).toEqual(["editorials/other-slug/editorial.md: not written: not one of this item's files (editorials/debug-line-left/editorial.md, editorials/debug-line-left/editorial.hg.md)"]);
    expect(report.items[byId(1)]).toMatchObject({ status: "truncated", files: [en(slugs[1]!)], missing: [hg(slugs[1]!)] });
    expect(report.items[byId(1)]!.problems).toContain(`${hg(slugs[1]!)}: cut off (its fence never closes); not written`);
    expect(report.items[byId(2)]).toMatchObject({ status: "refused", files: [], refusal: { category: null, explanation: "no" } });
    expect(report.items[byId(3)]).toMatchObject({ status: "errored", error: { type: "overloaded_error" } });
    expect(report.items[byId(4)]).toMatchObject({ status: "expired" });
    // The ledger has the real cost: the three replies that ran, at batch rates with the 1-hour cache write.
    const prices = { in: 4, out: 20, cache_read: 0.4 };
    const cost = [usage(20000), usage(30000), usage(10)].reduce((n, u) => n + batch.usageCost(u, prices), 0);
    expect(report.cost_usd).toBeCloseTo(cost, 3);
    const ledger = w.json("state", "ledger.json") as Ledger;
    expect(ledger.runs.p1).toMatchObject({ status: "fetched", batch_id: "msgbatch_1" });
    expect(ledger.runs.p1!.actual_usd as number).toBeCloseTo(cost, 3);
    expect(batch.ledgerTotals(ledger)).toEqual({ spent: report.cost_usd, pending: 0 });
    expect((await w.run(["fetch", "p1"])).err).toMatch(/was fetched at .*; --force fetches it again/);

    // check: the pack's intake gate on the delivery, a dry run.
    const checked = await w.run(["check", "p1"]);
    expect(checked.code).toBe(1);
    expect(tools).toEqual([["content-intake.mjs", join(delivery, "editorials"), "--dry-run", "--json"]]);
    const check = w.json("runs", "p1", "check.json") as { items: Record<string, { verdict: string; messages: string[] }>; globals: string[] };
    expect(check.globals).toEqual([]);
    expect(Object.fromEntries(Object.entries(check.items).map(([id, e]) => [id, e.verdict]))).toEqual({ [byId(0)]: "PASS", [byId(1)]: "FAIL", [byId(2)]: "REFUSED", [byId(3)]: "NO_REPLY", [byId(4)]: "NO_REPLY" });
    expect(check.items[byId(1)]!.messages).toEqual([
      `${hg(slugs[1]!)}: missing: the reply stopped at the length limit before this file; send it whole`,
      `editorials/${slugs[1]}: G4: en: 3,100 words, below 85% of 5,500`,
    ]);
    const md = readFileSync(join(w.runsDir, "p1", "report.md"), "utf8");
    expect(md).toContain("# Batch check: p1 (P1)");
    expect(md).toContain("## Saar (summary)");
    expect(md).toMatch(/Items: \*\*5\*\* · paas \(pass\) \*\*1\*\* · fail \*\*1\*\* · jawab nahi aaya \(no reply\) \*\*2\*\* · AI ne mana kiya \(refused\) \*\*1\*\*/);
    expect(md).toContain(`| ${byId(1)} | ${slugs[1]} | FAIL | ${hg(slugs[1]!)}: missing`);
    expect(md).toContain(`Kharch (cost): is run aur iske fix rounds par $${(Math.round(report.cost_usd * 100) / 100).toFixed(2)} kharch`);

    // fix: the failed item gets its turn, its files now and FIX with the messages; the errored and expired ones go again as
    // they were; the refused one stays out.
    const dry = await w.run(["fix", "p1", "--max-usd", "100", "--dry-run"]);
    expect(dry.err).toBe("");
    expect(dry.code).toBe(0);
    expect(dry.out).toMatch(/fix round 1 of p1: 3 requests \(2 retry, 1 fix\)/);
    expect(dry.out).toMatch(/dry run: nothing was sent/);
    const fixReqs = w.requests("p1-fix1");
    // In the run's order (index order: S0 before S2), whatever order the results came in.
    expect(fixReqs.map((q) => q.custom_id)).toEqual([byId(3), byId(4), byId(1)]);
    const original = (id: string) => reqs.find((q) => q.custom_id === id)!;
    const f = fixReqs[2]!;
    expect(batch.requestProblems(f)).toEqual([]);
    expect(f.params.system).toEqual(original(byId(1)).params.system);
    expect(f.params.output_config).toEqual({ effort: "high" });
    // A reply cut at the length limit gets the run's cap.
    expect(f.params.max_tokens).toBe(128000);
    expect(f.params.messages.map((m) => m.role)).toEqual(["user", "assistant", "user"]);
    expect(f.params.messages[0]).toEqual(original(byId(1)).params.messages[0]);
    expect(f.params.messages[1]!.content).toBe(`### FILE: ${en(slugs[1]!)}\n${fence}markdown\n## Problem\n\nLong text.\n${fence}`);
    const fixText = f.params.messages[2]!.content;
    expect(fixText.startsWith(batch.fixPrompt(prompts))).toBe(true);
    expect(fixText).toContain(`\n${hg(slugs[1]!)}: missing: the reply stopped at the length limit before this file; send it whole\neditorials/${slugs[1]}: G4: en: 3,100 words, below 85% of 5,500\n`);
    expect(fixText).toMatch(/BATCH MODE[\s\S]*Return every file that changes WHOLE/);
    expect(fixReqs[0]).toEqual(original(byId(3)));
    expect(fixReqs[1]).toEqual(original(byId(4)));
    expect(fake.created).toHaveLength(1);
    // Over the budget nothing goes; within it the round is one batch.
    expect((await w.run(["fix", "p1", "--max-usd", "0.01"])).code).toBe(1);
    expect(fake.created).toHaveLength(1);
    expect((await w.run(["fix", "p1", "--max-usd", "100", "--include-refused", "--dry-run"])).out).toMatch(/4 requests/);
    const sent = await w.run(["fix", "p1", "--max-usd", "100"]);
    expect(sent.code).toBe(0);
    expect(fake.created[1]!.map((q) => q.custom_id)).toEqual([byId(3), byId(4), byId(1)]);
    expect((w.json("state", "ledger.json") as Ledger).runs["p1-fix1"]).toMatchObject({ status: "submitted", batch_id: "msgbatch_2", round: 1 });

    // The fix round's files go into the first run's delivery; the old file is kept.
    fake.results = [
      { custom_id: byId(1), result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(9000), content: [{ type: "text", text: `${file(en(slugs[1]!), "## Problem\n\nLonger text.")}\n${file(hg(slugs[1]!), "## Samasya\n\nPoora.")}\nSELF-CHECK: passed (fixed: 2)` }] } } },
      { custom_id: byId(3), result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(9000), content: [{ type: "text", text: `${file(en(slugs[3]!), "## Problem\n\nA.")}\n${file(hg(slugs[3]!), "## Samasya\n\nB.")}` }] } } },
      { custom_id: byId(4), result: { type: "canceled" } },
    ];
    expect((await w.run(["fetch", "p1-fix1"])).code).toBe(0);
    expect(readFileSync(join(delivery, en(slugs[1]!)), "utf8")).toBe("## Problem\n\nLonger text.\n");
    expect(readFileSync(join(w.runsDir, "p1-fix1", "replaced", en(slugs[1]!)), "utf8")).toBe("## Problem\n\nLong text.\n");
    expect(readFileSync(join(delivery, hg(slugs[3]!)), "utf8")).toBe("## Samasya\n\nB.\n");
    const state = w.json("runs", "p1", "state.json") as { items: Record<string, { files: string[]; missing: string[]; status: string; rounds: { run: string }[] }> };
    expect(state.items[byId(1)]).toMatchObject({ status: "succeeded", missing: [], files: [en(slugs[1]!), hg(slugs[1]!)] });
    expect(state.items[byId(1)]!.rounds.map((x) => x.run)).toEqual(["p1", "p1-fix1"]);
    expect(state.items[byId(4)]!.status).toBe("canceled");
    // fix after a fetch wants a fresh check; the next round is round 2.
    expect((await w.run(["fix", "p1", "--max-usd", "100", "--dry-run"])).err).toMatch(/check is older than the last fetch: run check again/);
    await w.run(["check", "p1-fix1"]);
    expect((await w.run(["fix", "p1", "--max-usd", "100", "--dry-run"])).out).toMatch(/fix round 2 of p1/);
  });

  it("checks each job with the pack's own gate (Hissa C), dry runs only", async () => {
    const calls: string[][] = [];
    const runTool = (script: string, args: string[]) => {
      calls.push([script, ...args.map((a) => a.replace(/.*\/delivery\//, "<delivery>/"))]);
      if (script === "content-validate.mjs") return { status: 0, stdout: JSON.stringify({ global: [], items: [{ slug: "chk-s1-loops-01", errors: ["the solver says \"24\", the key is \"21\""], warnings: [] }] }), stderr: "" };
      if (script === "content-editorial-depth.mjs") return { status: 0, stdout: JSON.stringify({ strict: true, reports: [] }), stderr: "" };
      if (script === "content-marker-patch.mjs") return { status: 1, stdout: "FAIL prime-sum-check v1 -> v2\n  trace harness: step add is marked on lines 3, 5\nPASS two-flags v2 -> v3: 9 frames, 1 line edit\n  warning: a slow frame\n0/2 patches pass\n", stderr: "" };
      return { status: 2, stdout: "", stderr: "packages/api/dist/content-bundle.js is missing: run \"npm run build\" first" };
    };
    const { gateResults } = (await import(new URL("../../../scripts/content-batch.mjs", import.meta.url).href)) as { gateResults(job: string, delivery: string, opts: Record<string, unknown>): { units: Map<string, { messages: string[]; warnings: string[] }>; globals: string[] } };
    const delivery = join(tmp, "gates", "delivery");
    for (const d of ["mcq", "problems", "markers", "editorials"]) mkdirSync(join(delivery, d), { recursive: true });
    expect(gateResults("P3", delivery, { runTool }).units.get("chk-s1-loops-01")!.messages).toEqual(['the solver says "24", the key is "21"']);
    expect(calls.pop()).toEqual(["content-validate.mjs", "<delivery>/mcq", "--json", "--no-run"]);
    gateResults("P5", delivery, { runTool, runCode: true, unsafeLocal: true });
    expect(calls.pop()).toEqual(["content-validate.mjs", "<delivery>/mcq", "--json", "--unsafe-local"]);
    gateResults("P6", delivery, { runTool });
    expect(calls.slice(-2)).toEqual([["content-validate.mjs", "<delivery>/problems", "--json", "--no-run"], ["content-editorial-depth.mjs", "<delivery>/problems", "--strict", "--json"]]);
    const markers = gateResults("P4", delivery, { runTool });
    expect(markers.units.get("prime-sum-check")!.messages).toEqual(["trace harness: step add is marked on lines 3, 5"]);
    expect(markers.units.get("two-flags")).toEqual({ messages: [], warnings: ["a slow frame"] });
    // A gate that cannot run (no build) stops the check with its reason.
    expect(() => gateResults("P1", delivery, { runTool })).toThrow(/content-intake\.mjs: .*npm run build/);
  });
});
