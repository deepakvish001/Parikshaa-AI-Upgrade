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
  claimedKeys(runsDir: string, job: string, except?: string): Map<string, string>;
  handoffLine(manifest: Record<string, unknown>, status: string, date: string): string;
  requestProblems(r: Request): string[];
  chapterCards(text: string): Map<string, { stage: string; chapter: string; text: string }>;
  cardFacts(text: string): { words: number; examples: number; quiz: number; problems: number; byLevel: Record<string, number>; positions: Record<string, [number, number]>; band: [number, number] | null };
  checkPlan(md: string, card: string): string[];
  problemsOnlyRules(job: string): string;
  editorialsGate(manifest: Record<string, unknown>, requests: Request[]): string | null;
  hasPlaceholder(box: string): boolean;
  OWNER_NO_EDITORIALS: string;
  SHORT_EDITORIAL: { targetWords: number; words: [number, number] };
  MAX_CACHE_BREAKPOINTS: number;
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
/** P1 plans only with the owner's word (8 Dec 2026); the flows below use P1 as their job, so they give it. */
const ED = "--allow-editorials";
const NOW = () => new Date("2026-12-08T10:00:00Z");

type Listed = { id: string; created_at: string; processing_status: string; request_counts: Record<string, number> };
/** The SDK's "no answer" error, by name (the script reads only its name and that it has no status). */
class APIConnectionTimeoutError extends Error {}
/**
 * A fake of the SDK's client: the batches it was given (and the options of each create call), the status it reports,
 * the results it streams, the account's batches it lists. `failNext` makes the next create throw after the server
 * "took" the batch (a lost answer) or before (an API refusal with a status).
 */
function fakeClient() {
  const fake = {
    created: [] as Request[][],
    createOptions: [] as unknown[],
    failNext: null as null | { error: unknown; accepted: boolean },
    status: "ended",
    results: [] as unknown[],
    listed: [] as Listed[],
    counted: 0,
    messages: {
      countTokens: async (p: { messages: Message[] }) => {
        fake.counted++;
        return { input_tokens: 100 + p.messages.reduce((n, m) => n + m.content.length, 0) };
      },
      batches: {
        create: async ({ requests }: { requests: Request[] }, options?: unknown) => {
          fake.createOptions.push(options);
          const fail = fake.failNext;
          fake.failNext = null;
          if (fail !== null && !fail.accepted) throw fail.error;
          fake.created.push(requests);
          const id = `msgbatch_${fake.created.length}`;
          if (fail !== null) {
            // The server made it; the answer was lost. The account lists it.
            fake.listed.unshift({ id, created_at: NOW().toISOString(), processing_status: "in_progress", request_counts: { processing: requests.length, succeeded: 0, errored: 0, canceled: 0, expired: 0 } });
            throw fail.error;
          }
          return { id, processing_status: "in_progress", created_at: "2026-12-08T10:00:00Z" };
        },
        retrieve: async (id: string) => {
          const listed = fake.listed.find((b) => b.id === id);
          return { id, processing_status: fake.status, created_at: listed?.created_at ?? "2026-12-08T10:00:00Z", request_counts: listed?.request_counts ?? { processing: 0, succeeded: 3, errored: 1, canceled: 0, expired: 1 }, ended_at: "2026-12-08T11:00:00Z" };
        },
        results: async () =>
          (async function* () {
            for (const r of fake.results) yield r;
          })(),
        list: () =>
          (async function* () {
            for (const b of fake.listed) yield b;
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
    const r = await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left,kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "p1-two"]);
    expect(r.err).toBe("");
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/planned 2 P1 requests/);
    expect(r.out).toMatch(/expected \$\d+\.\d\d · guarded \$\d+\.\d\d \(expected x 1\.5: what the budget counts\) · worst case \$\d+\.\d\d/);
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
    const manifest = w.json("runs", "p1-two", "manifest.json") as { items: { expect: { files: string[] }; level: string }[]; estimate: { usd: number; guard_usd: number; worst_usd: number }; batch: unknown };
    expect(manifest.items.map((i) => i.level)).toEqual(["L0", "L1"]);
    // The budget counts the expected cost times the safety factor (default 1.5), so it errs high.
    expect(manifest.estimate.guard_usd).toBeCloseTo(manifest.estimate.usd * 1.5, 3);
    expect(manifest.items[0]!.expect.files).toEqual(["editorials/debug-line-left/editorial.md", "editorials/debug-line-left/editorial.hg.md"]);
    expect(manifest.estimate.worst_usd).toBeGreaterThan(manifest.estimate.usd);
    expect(manifest.batch).toBeNull();
    // A 5-minute cache, the model's own effort and a fixed cap.
    const again = await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", "--model", "model-a", ...PRICES, "--name", "p1-five", "--cache-ttl", "5m", "--effort", "none", "--max-tokens", "50000"]);
    expect(again.code).toBe(0);
    const q = w.requests("p1-five")[0]!;
    expect(q.params.system[0]!.cache_control).toEqual({ type: "ephemeral" });
    expect(q.params).not.toHaveProperty("output_config");
    expect(q.params.max_tokens).toBe(50000);
  });

  it("needs a model and the prices, from flags or the local config, and never plans over a submitted run", async () => {
    const w = world(join(tmp, "plan-needs"));
    expect((await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", ...PRICES])).err).toMatch(/give the model: --model <id>/);
    expect((await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", "--model", "model-a"])).err).toMatch(/give the list price --price-in/);
    expect((await w.run(["plan", "--job", "P9", "--model", "model-a", ...PRICES])).err).toMatch(/--job takes P1, P2, P3, P4, P5, P6, P6b, P10/);
    mkdirSync(w.stateDir, { recursive: true });
    writeFileSync(join(w.stateDir, "config.json"), JSON.stringify({ model: "model-b", prices: { in: 1, out: 2, cache_read: 0.1 }, jobs: { P1: { model: "model-a", effort: "xhigh" } } }));
    const r = await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", "--name", "from-config"]);
    expect(r.code).toBe(0);
    const q = w.requests("from-config")[0]!;
    expect(q.params.model).toBe("model-a");
    expect(q.params.output_config).toEqual({ effort: "xhigh" });
    expect((await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", "--name", "from-config"])).err).toMatch(/exists; --force plans it again/);
  });

  it("counts input tokens with the API when asked (--exact), and estimates a run again at new prices", async () => {
    const fake = fakeClient();
    const w = world(join(tmp, "plan-exact"), { client: fake });
    const r = await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left,kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "exact", "--exact"]);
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
    expect(cards.size).toBe(185);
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
    // Problems only (the default for P6): the pack's prompts, then the rules block that asks for the short editorial.
    expect(reqs[0]!.params.system.map((b) => b.text)).toEqual([...batch.jobPrompts("P6", prompts), batch.problemsOnlyRules("P6")]);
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

  it("refuses a run that would pass the budget, counting the money spent and the runs still pending, at the guarded figure", async () => {
    const ledger = { runs: { a: { status: "fetched", batch_id: "b1", estimate_usd: 40, actual_usd: 50 }, b: { status: "submitted", batch_id: "b2", estimate_usd: 30 }, c: { status: "planned" } } };
    expect(batch.ledgerTotals(ledger)).toEqual({ spent: 50, pending: 30 });
    // Pending counts the guarded estimate; a submit that did not finish is pending too; spend added by hand is spent.
    expect(batch.ledgerTotals({ runs: { ...ledger.runs, b: { status: "submitted", batch_id: "b2", estimate_usd: 30, guard_usd: 45 }, d: { status: "submitting", estimate_usd: 2, guard_usd: 3 }, e: { status: "manual", actual_usd: 7 } } })).toEqual({ spent: 57, pending: 48 });
    expect(batch.budgetCheck(ledger, 25, 100)).toMatchObject({ ok: false, total: 105 });
    expect(batch.budgetCheck(ledger, 20, 100)).toMatchObject({ ok: true, total: 100 });
    expect(batch.budgetCheck(ledger, 1, Number.NaN).ok).toBe(false);
    // Through the command: the first run goes, the second waits on the first's pending estimate.
    const fake = fakeClient();
    const w = world(join(tmp, "budget"), { client: fake });
    await w.run(["plan", "--job", "P1", ED, "--slugs", "debug-line-left", "--model", "model-a", ...PRICES, "--name", "one"]);
    await w.run(["plan", "--job", "P1", ED, "--slugs", "kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "two"]);
    const one = w.json("runs", "one", "manifest.json") as { estimate: { usd: number; guard_usd: number } };
    const two = w.json("runs", "two", "manifest.json") as { estimate: { usd: number; guard_usd: number } };
    expect((await w.run(["submit", "one"])).err).toMatch(/submit needs --max-usd N/);
    // Within the expected cost but not the guarded one: refused.
    const tight = await w.run(["submit", "one", "--max-usd", String(Math.ceil(one.estimate.usd * 1.2 * 100) / 100), "--dry-run"]);
    expect(tight.code).toBe(1);
    expect(tight.out).toMatch(/OVER the budget/);
    const max = String(Math.ceil((one.estimate.guard_usd + two.estimate.guard_usd / 2) * 100) / 100);
    const dry = await w.run(["submit", "one", "--max-usd", max, "--dry-run"]);
    expect(dry.code).toBe(0);
    expect(dry.out).toMatch(/money: expected \$[\d.]+, guarded \$[\d.]+ \(the budget counts the guarded figure\)/);
    expect(dry.out).toMatch(/system: 2 blocks \(\d+ chars, cached 1h; \d+ chars, cached 1h\)/);
    expect(dry.out).toMatch(/dry run: nothing was sent/);
    expect(fake.created).toHaveLength(0);
    const sent = await w.run(["submit", "one", "--max-usd", max]);
    expect(sent.code).toBe(0);
    expect(fake.created).toHaveLength(1);
    expect(fake.created[0]).toEqual(w.requests("one"));
    // One create call, never retried by the SDK (it carries no idempotency key).
    expect(fake.createOptions[0]).toMatchObject({ maxRetries: 0 });
    expect((w.json("state", "ledger.json") as Ledger).runs.one).toMatchObject({ batch_id: "msgbatch_1", status: "submitted", estimate_usd: one.estimate.usd, guard_usd: one.estimate.guard_usd });
    expect(sent.out).toMatch(/^handoff \(copy this row into docs\/LEARN-HANDOFF\.md.*\| 2026-12-08 \| one \| --job P1 --slugs debug-line-left --allow-editorials \| msgbatch_1 \| 1 requests \| expected \$[\d.]+, guarded \$[\d.]+ \| submitted \|$/m);
    // The row goes into a tracked file: no model name in it.
    expect(sent.out.split("\n").find((l) => l.startsWith("handoff"))).not.toContain("model-a");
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

describe("content batch: a submit that gets no answer, and a new session", () => {
  it("never retries the create call, marks the run before it, refuses a second submit, and recovers or clears it", async () => {
    const fake = fakeClient();
    const w = world(join(tmp, "lost"), { client: fake });
    await w.run(["plan", "--job", "P1", ED, "--stage", "S0", "--limit", "3", "--model", "model-a", ...PRICES, "--name", "pilot"]);
    const pilot = w.json("runs", "pilot", "manifest.json") as { estimate: { guard_usd: number } };
    // The server took the batch; the answer was lost (a timeout): the run stays "submitting", counted as pending.
    fake.failNext = { error: new APIConnectionTimeoutError("Request timed out."), accepted: true };
    const lost = await w.run(["submit", "pilot", "--max-usd", "50"]);
    expect(lost.code).toBe(2);
    expect(lost.err).toMatch(/^no answer from the API \(Request timed out\.\)\. The batch MAY have been created: do not submit again\. .*recover pilot/);
    expect(fake.createOptions).toEqual([{ maxRetries: 0, timeout: 30 * 60 * 1000 }]);
    expect(fake.created).toHaveLength(1);
    expect((w.json("runs", "pilot", "manifest.json") as { batch: unknown }).batch).toEqual({ status: "submitting", started_at: NOW().toISOString() });
    const ledger = w.json("state", "ledger.json") as Ledger;
    expect(ledger.runs.pilot).toMatchObject({ status: "submitting", guard_usd: pilot.estimate.guard_usd });
    expect(batch.ledgerTotals(ledger).pending).toBeCloseTo(pilot.estimate.guard_usd, 6);
    // Nothing goes again until the run is reconciled.
    for (const argv of [["submit", "pilot", "--max-usd", "50"], ["status", "pilot"], ["fetch", "pilot"]]) {
      const again = await w.run(argv);
      expect(again.code).toBe(2);
      expect(again.err).toMatch(/its submit started at .* and did not finish, so the batch may exist and be billed\. Do not submit it again: node scripts\/content-batch\.mjs recover pilot/);
    }
    expect(fake.created).toHaveLength(1);
    // A plan of the same items leaves them out: the run may be sent.
    expect((await w.run(["plan", "--job", "P1", ED, "--stage", "S0", "--limit", "3", "--model", "model-a", ...PRICES, "--name", "next"])).out).toMatch(/skipped 3 items another run already owns \(3 in pilot\)/);
    // recover finds the one batch made after the submit started with this run's request count, and attaches it.
    fake.listed.push({ id: "msgbatch_old", created_at: "2026-12-01T10:00:00Z", processing_status: "ended", request_counts: { succeeded: 3 } });
    const rec = await w.run(["recover", "pilot"]);
    expect(rec.err).toBe("");
    expect(rec.code).toBe(0);
    expect(rec.out).toMatch(/^recovered: run pilot has batch msgbatch_1 \(ended\); next: node scripts\/content-batch\.mjs status pilot$/m);
    expect((w.json("runs", "pilot", "manifest.json") as { batch: { id: string } }).batch.id).toBe("msgbatch_1");
    expect((w.json("state", "ledger.json") as Ledger).runs.pilot).toMatchObject({ status: "submitted", batch_id: "msgbatch_1", recovered: true });
    expect((await w.run(["submit", "pilot", "--max-usd", "50"])).err).toMatch(/already submitted \(batch msgbatch_1\)/);
    expect(fake.created).toHaveLength(1);
    // batches: the account's batches and their runs here.
    const listed = await w.run(["batches"]);
    expect(listed.out).toMatch(/^msgbatch_1 · created .* · 3 requests .* · run pilot$/m);
    expect(listed.out).toMatch(/^msgbatch_old · .* · not in this ledger: recover <run> --batch <id> attaches it to its run$/m);

    // The API answered no (a status below 500): no batch exists, the mark is cleared, submit may go again.
    await w.run(["plan", "--job", "P1", ED, "--slugs", "kth-smallest-by-counting", "--model", "model-a", ...PRICES, "--name", "second"]);
    fake.failNext = { error: Object.assign(new Error("requests: too large"), { status: 413 }), accepted: false };
    const no = await w.run(["submit", "second", "--max-usd", "50"]);
    expect(no.code).toBe(2);
    expect(no.err).toMatch(/^API error 413: requests: too large\. No batch was created and nothing is billed/);
    expect((w.json("runs", "second", "manifest.json") as { batch: unknown }).batch).toBeNull();
    expect((w.json("state", "ledger.json") as Ledger).runs.second).toBeUndefined();
    expect((await w.run(["submit", "second", "--max-usd", "50"])).code).toBe(0);

    // A proxy refusal: nothing left the machine. recover finds no batch; --not-created clears it.
    expect((await w.run(["plan", "--job", "P1", ED, "--slugs", "pipe-row-record", "--model", "model-a", ...PRICES, "--name", "third"])).code).toBe(0);
    fake.failNext = { error: new APIConnectionTimeoutError("Connection error."), accepted: false };
    expect((await w.run(["submit", "third", "--max-usd", "50"])).code).toBe(2);
    const none = await w.run(["recover", "third"]);
    expect(none.code).toBe(1);
    expect(none.out).toMatch(/no batch in the account looks like run third's .*recover third --not-created clears it/);
    // A candidate in the account stops --not-created.
    fake.listed.unshift({ id: "msgbatch_maybe", created_at: NOW().toISOString(), processing_status: "in_progress", request_counts: { processing: 1 } });
    const careful = await w.run(["recover", "third", "--not-created"]);
    expect(careful.code).toBe(2);
    expect(careful.err).toMatch(/not cleared: the account has 1 batch that may be this run's \(msgbatch_maybe/);
    fake.listed.shift();
    const cleared = await w.run(["recover", "third", "--not-created"]);
    expect(cleared.out).toMatch(/cleared: run third was not sent; submit may send it again/);
    expect((w.json("state", "ledger.json") as Ledger).runs.third).toBeUndefined();
    expect((await w.run(["recover", "pilot", "--not-created"])).err).toMatch(/^run pilot has batch msgbatch_1: it was sent; --not-created is only for a submit that did not finish/);
  });

  it("brings a run sent from another session back: plan it again with its handoff row, recover it by id, carry the spend", async () => {
    const fake = fakeClient();
    // The account has the batch the other session sent (3 requests), and one of another size.
    fake.listed = [
      { id: "msgbatch_other_size", created_at: "2026-12-08T09:00:00Z", processing_status: "ended", request_counts: { succeeded: 5 } },
      { id: "msgbatch_from_before", created_at: "2026-12-07T09:00:00Z", processing_status: "ended", request_counts: { succeeded: 2, errored: 1 } },
    ];
    const w = world(join(tmp, "new-session"), { client: fake });
    expect((await w.run(["recover", "pilot"])).err).toMatch(/no run "pilot" .*plan it again here with the selection and --name of its handoff row, then recover pilot/);
    await w.run(["plan", "--job", "P1", ED, "--stage", "S0", "--limit", "3", "--model", "model-a", ...PRICES, "--name", "pilot"]);
    // Without --batch: the candidates are listed, nothing attached.
    const listed = await w.run(["recover", "pilot"]);
    expect(listed.code).toBe(1);
    expect(listed.out).toMatch(/^1 batch in the account may be run pilot's \(3 requests, not known to a run here\):\n  msgbatch_from_before · created 2026-12-07T09:00:00Z · ended\nattach the right one: node scripts\/content-batch\.mjs recover pilot --batch <id>/);
    expect((w.json("runs", "pilot", "manifest.json") as { batch: unknown }).batch).toBeNull();
    expect((await w.run(["recover", "pilot", "--batch", "msgbatch_other_size"])).err).toMatch(/batch msgbatch_other_size has 5 requests, run pilot has 3: not this run's/);
    const rec = await w.run(["recover", "pilot", "--batch", "msgbatch_from_before"]);
    expect(rec.code).toBe(0);
    expect((w.json("runs", "pilot", "manifest.json") as { batch: { id: string }; submitted_at: string }).submitted_at).toBe("2026-12-07T09:00:00Z");
    // The spend of the other session, from the Console, counts against the budget here.
    expect((await w.run(["ledger", "--add-spent", "4.2"])).err).toMatch(/--add-spent needs --note/);
    const added = await w.run(["ledger", "--add-spent", "4.2", "--note", "Console usage, 8 Dec: earlier session"]);
    expect(added.out).toMatch(/^added: \$4\.20 spent \(Console usage, 8 Dec: earlier session\)\nspent \$4\.20 · pending \$[\d.]+/);
    const totals = batch.ledgerTotals(w.json("state", "ledger.json") as Ledger);
    expect(totals.spent).toBeCloseTo(4.2, 6);
    expect(totals.pending).toBeGreaterThan(0);
  });
});

describe("content batch: one item, one run", () => {
  it("plan skips what another sent run of the job owns (before --limit), submit refuses a run whose items another took since, --again allows it", async () => {
    const fake = fakeClient();
    const w = world(join(tmp, "owned"), { client: fake });
    const plan = (name: string, ...sel: string[]) => w.run(["plan", "--job", "P1", ED, ...sel, "--model", "model-a", ...PRICES, "--name", name]);
    await plan("pilot", "--stage", "S0", "--limit", "3");
    const pilotKeys = (w.json("runs", "pilot", "manifest.json") as { items: { key: string }[] }).items.map((i) => i.key);
    // Planned before the pilot went: the bulk has the pilot's items.
    await plan("bulk-early", "--stage", "S0", "--limit", "5");
    expect((w.json("runs", "bulk-early", "manifest.json") as { items: { key: string }[] }).items.map((i) => i.key).slice(0, 3)).toEqual(pilotKeys);
    expect((await w.run(["submit", "pilot", "--max-usd", "100"])).code).toBe(0);
    const refused = await w.run(["submit", "bulk-early", "--max-usd", "100", "--dry-run"]);
    expect(refused.code).toBe(1);
    expect(refused.out).toMatch(new RegExp(`refused: 3 items of this run went in another run since it was planned \\(${pilotKeys[0]} in pilot, .*\\); plan it again \\(it skips them\\)`));
    // Planned after: --limit 5 gives five new ones.
    const bulk = await plan("bulk", "--stage", "S0", "--limit", "5");
    expect(bulk.out).toMatch(/skipped 3 items another run already owns \(3 in pilot\)/);
    const bulkKeys = (w.json("runs", "bulk", "manifest.json") as { items: { key: string }[] }).items.map((i) => i.key);
    expect(bulkKeys).toHaveLength(5);
    expect(bulkKeys.filter((k) => pilotKeys.includes(k))).toEqual([]);
    expect((await w.run(["submit", "bulk", "--max-usd", "100", "--dry-run"])).code).toBe(0);
    // --again plans and sends them anyway (the owner's choice to pay twice).
    await plan("again", "--slugs", pilotKeys.join(","), "--again");
    expect((w.json("runs", "again", "manifest.json") as { items: unknown[] }).items).toHaveLength(3);
    expect((await w.run(["submit", "again", "--max-usd", "100", "--dry-run"])).code).toBe(0);
    expect(batch.claimedKeys(w.runsDir, "P1", "pilot").size).toBe(0);
    expect([...batch.claimedKeys(w.runsDir, "P1").keys()]).toEqual(pilotKeys);
    expect(batch.claimedKeys(w.runsDir, "P2").size).toBe(0);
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
    const planned = await w.run(["plan", "--job", "P1", ED, "--slugs", slugs.join(","), "--model", "model-a", ...PRICES, "--name", "p1"]);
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
      // Not one of this run's requests, but it ran: its cost counts and its reply is kept.
      { custom_id: "p1-9998-not-ours", result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(500), content: [{ type: "text", text: file(en("other"), "x") }] } } },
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
    expect(report.unknown).toEqual(["p1-9999-not-ours", "p1-9998-not-ours"]);
    expect(readFileSync(join(w.runsDir, "p1", "replies", "p1-9998-not-ours.md"), "utf8")).toContain("### FILE: editorials/other/editorial.md");
    expect(existsSync(join(delivery, "editorials", "other"))).toBe(false);
    expect(got.out).toMatch(/2 results not of this run's requests .*: cost counted, replies kept in replies\/, files not written/);
    expect(got.out).toMatch(/^handoff .*\| p1 \| --job P1 --slugs debug-line-left,.* --allow-editorials \| msgbatch_1 \| 5 requests \| expected \$[\d.]+, guarded \$[\d.]+, actual \$[\d.]+ \| fetched \|$/m);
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
    const cost = [usage(20000), usage(30000), usage(10), usage(500)].reduce((n, u) => n + batch.usageCost(u, prices), 0);
    expect(report.cost_usd).toBeCloseTo(cost, 3);
    const ledger = w.json("state", "ledger.json") as Ledger;
    expect(ledger.runs.p1).toMatchObject({ status: "fetched", batch_id: "msgbatch_1" });
    expect(ledger.runs.p1!.actual_usd as number).toBeCloseTo(cost, 3);
    expect(batch.ledgerTotals(ledger)).toEqual({ spent: report.cost_usd, pending: 0 });
    expect((await w.run(["fetch", "p1"])).err).toMatch(/was fetched at .*; --force fetches it again/);

    // check: the pack's intake gate on the delivery, a dry run.
    const checked = await w.run(["check", "p1"]);
    expect(checked.code).toBe(1);
    // Intake reads each delivery folder by name.
    expect(tools).toEqual([["content-intake.mjs", join(delivery, "editorials", slugs[0]!), join(delivery, "editorials", slugs[1]!), "--dry-run", "--json"]]);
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
    // The fix's output estimate: the named files again, with the thinking at the run's effort (high: +50%), plus the
    // missing file's share of the first estimate; the retries keep their first estimate.
    const fixManifest = w.json("runs", "p1-fix1", "manifest.json") as { items: { custom_id: string; kind: string; tokens: { outputTokens: number } }[]; estimate: { usd: number; guard_usd: number } };
    const plannedItems = (w.json("runs", "p1", "manifest.json") as { items: { custom_id: string; tokens: { outputTokens: number } }[] }).items;
    const plannedOut = (id: string) => plannedItems.find((i) => i.custom_id === id)!.tokens.outputTokens;
    const fixItem = fixManifest.items.find((i) => i.custom_id === byId(1))!;
    expect(fixItem.kind).toBe("fix");
    expect(fixItem.tokens.outputTokens).toBe(Math.round(Math.max(2000, Math.ceil("## Problem\n\nLong text.\n".length / 3.5) * 1.5 * 1.5 + plannedOut(byId(1)) / 2)));
    expect(fixManifest.items.find((i) => i.custom_id === byId(3))!.tokens.outputTokens).toBe(plannedOut(byId(3)));
    expect(fixManifest.estimate.guard_usd).toBeCloseTo(fixManifest.estimate.usd * 1.5, 3);
    // Over the budget nothing goes; within it the round is one batch.
    expect((await w.run(["fix", "p1", "--max-usd", "0.01"])).code).toBe(1);
    expect(fake.created).toHaveLength(1);
    expect((await w.run(["fix", "p1", "--max-usd", "100", "--include-refused", "--dry-run"])).out).toMatch(/4 requests/);
    const sent = await w.run(["fix", "p1", "--max-usd", "100"]);
    expect(sent.code).toBe(0);
    expect(fake.created[1]!.map((q) => q.custom_id)).toEqual([byId(3), byId(4), byId(1)]);
    expect((w.json("state", "ledger.json") as Ledger).runs["p1-fix1"]).toMatchObject({ status: "submitted", batch_id: "msgbatch_2", round: 1 });
    // While round 1 runs, another fix round would send (and pay for) the same items again: refused.
    const twice = await w.run(["fix", "p1", "--max-usd", "100"]);
    expect(twice.code).toBe(2);
    expect(twice.err).toMatch(/fix round 1 \(run p1-fix1, batch msgbatch_2\) is still running: node scripts\/content-batch\.mjs fetch p1-fix1 --wait/);
    expect(fake.created).toHaveLength(2);
    expect(existsSync(join(w.runsDir, "p1-fix2"))).toBe(false);
    // A new plan of the same job leaves out the items this run owns (its fix rounds handle them).
    const overlap = await w.run(["plan", "--job", "P1", ED, "--slugs", `${slugs[0]},${slugs[1]},missing-newline-two-values`, "--model", "model-a", ...PRICES, "--name", "p1-more"]);
    expect(overlap.code).toBe(0);
    expect(overlap.out).toMatch(/skipped 2 items another run already owns \(2 in p1\): their fix rounds handle what failed; --again plans them anyway/);
    expect(w.requests("p1-more").map((q) => q.custom_id)).toEqual(["p1-0001-missing-newline-two-values"]);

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

  it("fails only the item whose reply left a folder without its editorial.md, and fix still runs", async () => {
    const fake = fakeClient();
    const calls: string[][] = [];
    const runTool = (script: string, args: string[]) => {
      calls.push([script, ...args]);
      return { status: 0, stdout: JSON.stringify({ ok: true, global: ["G1: a run-level note that names no folder"], reports: [{ kind: "problem", slug: slugs[0], status: "PASS", gates: { G1: [], G2: [], G3: [], G4: [], G5: [], G6: [] }, warnings: [], notes: [] }] }), stderr: "" };
    };
    const w = world(join(tmp, "stray"), { client: fake, runTool });
    await w.run(["plan", "--job", "P1", ED, "--slugs", `${slugs[0]},${slugs[1]}`, "--model", "model-a", ...PRICES, "--name", "s"]);
    const ids = w.requests("s").map((q) => q.custom_id);
    await w.run(["submit", "s", "--max-usd", "100"]);
    const en = (x: string) => `editorials/${x}/editorial.md`;
    const hg = (x: string) => `editorials/${x}/editorial.hg.md`;
    // The second reply misnames its English file and gives the Hinglish one: only editorial.hg.md is written.
    fake.results = [
      { custom_id: ids[0], result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(100), content: [{ type: "text", text: `${file(en(slugs[0]!), "## Problem\n\nA.")}\n${file(hg(slugs[0]!), "## Samasya\n\nB.")}` }] } } },
      { custom_id: ids[1], result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(100), content: [{ type: "text", text: `${file(`editorials/${slugs[1]}/editorial.en.md`, "## Problem")}\n${file(hg(slugs[1]!), "## Samasya")}` }] } } },
    ];
    expect((await w.run(["fetch", "s"])).code).toBe(0);
    const checked = await w.run(["check", "s"]);
    expect(checked.err).toBe("");
    // The run-level message makes check say so (exit 1), but fails no item by itself.
    expect(checked.code).toBe(1);
    expect(checked.out).toMatch(/2 items: 1 pass, 1 fail, 0 no reply, 0 refused; 1 whole-delivery message \(on no one item: see report\.md\)/);
    const delivery = join(w.runsDir, "s", "delivery");
    expect(calls).toEqual([["content-intake.mjs", join(delivery, "editorials", slugs[0]!), "--dry-run", "--json"]]);
    const check = w.json("runs", "s", "check.json") as { items: Record<string, { verdict: string; messages: string[] }>; globals: string[] };
    expect(check.globals).toEqual(["intake: G1: a run-level note that names no folder"]);
    expect(check.items[ids[0]!]).toMatchObject({ verdict: "PASS", messages: [] });
    expect(check.items[ids[1]!]!.verdict).toBe("FAIL");
    expect(check.items[ids[1]!]!.messages).toEqual([`${en(slugs[1]!)}: missing`, `editorials/${slugs[1]}: no editorial.md, so the intake gates did not read this folder`]);
    expect(readFileSync(join(w.runsDir, "s", "report.md"), "utf8")).toContain("kisi ek item par nahi");
    const fix = await w.run(["fix", "s", "--max-usd", "100", "--dry-run"]);
    expect(fix.code).toBe(0);
    const fixReqs = w.requests("s-fix1");
    expect(fixReqs.map((q) => q.custom_id)).toEqual([ids[1]]);
    expect(fixReqs[0]!.params.messages[2]!.content).not.toContain(slugs[0]!);
    expect(fixReqs[0]!.params.messages[2]!.content).not.toContain("run-level note");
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
    // P1: a folder without its editorial.md (a reply cut off or misnamed) fails on its own unit, and the intake never
    // sees it; with no folder left, the intake is not called and nothing stops the check.
    mkdirSync(join(delivery, "editorials", "only-hinglish"), { recursive: true });
    writeFileSync(join(delivery, "editorials", "only-hinglish", "editorial.hg.md"), "## Samasya\n");
    const before = calls.length;
    const stray = gateResults("P1", delivery, { runTool });
    expect(calls.length).toBe(before);
    expect(stray.units.get("only-hinglish")!.messages).toEqual(["no editorial.md, so the intake gates did not read this folder"]);
    expect(stray.globals).toEqual([]);
    // A gate that cannot run (no build) stops the check with its reason.
    mkdirSync(join(delivery, "editorials", "whole"), { recursive: true });
    writeFileSync(join(delivery, "editorials", "whole", "editorial.md"), "## Problem\n");
    expect(() => gateResults("P1", delivery, { runTool })).toThrow(/content-intake\.mjs: .*npm run build/);
    expect(calls.pop()).toEqual(["content-intake.mjs", "<delivery>/editorials/whole", "--dry-run", "--json"]);
    // A gate's whole-delivery message that names a delivery folder goes on that unit; one that names none stays run-level.
    const globalsTool = () => ({ status: 1, stdout: JSON.stringify({ global: [`content/incoming/batch/r/delivery/mcq/chk-s1-loops-02/item.json: not JSON`, "bundle: two items share a slug"], items: [{ slug: "chk-s1-loops-01", errors: [], warnings: [] }] }), stderr: "" });
    const placed = gateResults("P3", delivery, { runTool: globalsTool });
    expect(placed.units.get("chk-s1-loops-02")!.messages).toEqual(["validator: content/incoming/batch/r/delivery/mcq/chk-s1-loops-02/item.json: not JSON"]);
    expect(placed.units.get("chk-s1-loops-01")!.messages).toEqual([]);
    expect(placed.globals).toEqual(["validator: bundle: two items share a slug"]);
  });
});

describe("content batch: problems only, editorials owed (owner, 8 Dec 2026)", () => {
  const INPUTS = new URL("../../../content/incoming/inputs/", import.meta.url);
  const checkpoints = new URL("checkpoint-S0-S3.txt", INPUTS).pathname;
  const contest = new URL("contest-first-20.txt", INPUTS).pathname;
  type Manifest = { mode: string; items: { key: string; stage: string; level: string; max_tokens: number; expect: { prefix?: string }; tokens: { outputTokens: number } }[]; selection: Record<string, unknown> };
  type Pending = { run: string; mode: string; why: string; owed: { item: string; stage: string; level: string; slug: string | null; status: string }[] };

  it("P1 does not plan without --allow-editorials, and says why in the owner's words", async () => {
    const w = world(join(tmp, "no-editorials"));
    const r = await w.run(["plan", "--job", "P1", "--stage", "S0", "--limit", "2", "--model", "model-a", ...PRICES, "--name", "p1"]);
    expect(r.code).toBe(2);
    expect(r.err).toContain(`the owner said (8 Dec 2026): "${batch.OWNER_NO_EDITORIALS}"`);
    expect(r.err).toMatch(/P1 does not plan unless --allow-editorials is given, and that flag is given only when the owner says so/);
    expect(r.err).toMatch(/node scripts\/content-batch\.mjs pending-editorials/);
    expect(existsSync(join(w.runsDir, "p1"))).toBe(false);
    expect(batch.OWNER_NO_EDITORIALS).toBe("editorials mat likhana API se mere credit se, abhi nahi; bs problems create kar do; jinka editorial reh gaya unhe yaad rakho, baad me karenge");
  });

  it("submit and fix send no run that would write long editorials without --allow-editorials at plan: an old P1 run, an old P6 run, a P6 run without the block", async () => {
    const fake = fakeClient();
    const results = (w: ReturnType<typeof world>, run: string) =>
      w.requests(run).map((q) => ({ custom_id: q.custom_id, result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(100), content: [{ type: "text", text: "no files" }] } } }));
    const runTool = () => ({ status: 0, stdout: JSON.stringify({ ok: true, global: [], reports: [] }), stderr: "" });
    const w = world(join(tmp, "held"), { client: fake, runTool });
    const manifestOf = (run: string) => join(w.runsDir, run, "manifest.json");
    /** What a run planned by the script before problems-only mode (ed778488) has: no mode, no allow-editorials. */
    const makeOld = (run: string) => {
      const m = JSON.parse(readFileSync(manifestOf(run), "utf8")) as { mode?: string; selection: Record<string, unknown> };
      delete m.mode;
      delete m.selection["allow-editorials"];
      writeFileSync(manifestOf(run), JSON.stringify(m));
    };
    const owner = `the owner said (8 Dec 2026): "${batch.OWNER_NO_EDITORIALS}". Nothing was sent.`;
    // An old P1 run: refused, even as a dry run; planned with --allow-editorials, the same run goes.
    expect((await w.run(["plan", "--job", "P1", ED, "--stage", "S0", "--limit", "2", "--model", "model-a", ...PRICES, "--name", "p1-old"])).code).toBe(0);
    makeOld("p1-old");
    const p1 = await w.run(["submit", "p1-old", "--max-usd", "100", "--dry-run"]);
    expect(p1.code).toBe(2);
    expect(p1.err).toContain(`run p1-old is not sent: it is a P1 run (long editorials), and ${owner}`);
    expect(p1.err).toMatch(/Only on the owner's word: plan it with --allow-editorials/);
    expect(p1.out).toBe("");
    expect(batch.editorialsGate({ job: "P1", run: "x", selection: { "allow-editorials": true } }, [])).toBeNull();
    // An old P6 run (no mode: its requests ask for the long editorial): refused; problems only as planned now: it goes.
    expect((await w.run(["plan", "--job", "P6", "--input", checkpoints, "--slugs", "chk-s0-f01,chk-s0-f02", "--model", "model-a", ...PRICES, "--name", "p6-old"])).code).toBe(0);
    expect((await w.run(["submit", "p6-old", "--max-usd", "100", "--dry-run"])).code).toBe(0);
    makeOld("p6-old");
    const p6 = await w.run(["submit", "p6-old", "--max-usd", "100"]);
    expect(p6.code).toBe(2);
    expect(p6.err).toContain(`run p6-old is not sent: its P6 requests ask for the long editorial (it was planned before problems-only mode), and ${owner}`);
    expect(p6.err).toMatch(/Plan it again with this script, which plans P6 problems only/);
    // "problems-only" in the manifest is not enough: every request carries the block.
    expect((await w.run(["plan", "--job", "P10", "--input", contest, "--slugs", "ct-tr-01-a,ct-tr-01-b", "--model", "model-a", ...PRICES, "--name", "p10-strip"])).code).toBe(0);
    const reqs = w.requests("p10-strip");
    reqs[1]!.params.system = reqs[1]!.params.system.slice(0, -1);
    writeFileSync(join(w.runsDir, "p10-strip", "requests.jsonl"), `${reqs.map((q) => JSON.stringify(q)).join("\n")}\n`);
    expect((await w.run(["submit", "p10-strip", "--max-usd", "100", "--dry-run"])).err).toContain("run p10-strip is not sent: it says problems only, but 1 of its requests have no PROBLEMS-ONLY MODE block, so they ask for the long editorial");
    expect(fake.created).toHaveLength(0);
    // fix: a P1 run sent with the owner's word, then (as an old-style run) held before any round is planned.
    expect((await w.run(["plan", "--job", "P1", ED, "--stage", "S0", "--limit", "2", "--model", "model-a", ...PRICES, "--name", "p1-sent"])).code).toBe(0);
    expect((await w.run(["submit", "p1-sent", "--max-usd", "100"])).code).toBe(0);
    fake.results = results(w, "p1-sent");
    expect((await w.run(["fetch", "p1-sent"])).code).toBe(0);
    await w.run(["check", "p1-sent"]);
    expect((await w.run(["fix", "p1-sent", "--max-usd", "100", "--dry-run"])).out).toMatch(/fix round 1 of p1-sent: 2 requests/);
    makeOld("p1-sent");
    const fix = await w.run(["fix", "p1-sent", "--max-usd", "100"]);
    expect(fix.code).toBe(2);
    expect(fix.err).toContain(`run p1-sent is not sent: it is a P1 run (long editorials), and ${owner}`);
    expect(fake.created).toHaveLength(1);
    // A round planned before (and not sent) carries the first run's manifest: submit holds it too.
    const round = JSON.parse(readFileSync(manifestOf("p1-sent-fix1"), "utf8")) as { selection: Record<string, unknown> };
    delete round.selection["allow-editorials"];
    writeFileSync(manifestOf("p1-sent-fix1"), JSON.stringify(round));
    expect((await w.run(["submit", "p1-sent-fix1", "--max-usd", "100"])).err).toContain("run p1-sent-fix1 is not sent: it is a P1 run");
    expect(fake.created).toHaveLength(1);
  });

  it("P6 and P10 ask for the whole problem and the shortest editorial the gates take, with a lower cap and estimate; --allow-editorials gives the long one", async () => {
    const w = world(join(tmp, "problems-only"));
    const keys = "ct-tr-01-a,ct-tr-14-e";
    const r = await w.run(["plan", "--job", "P10", "--input", contest, "--slugs", keys, "--model", "model-a", ...PRICES, "--name", "ct"]);
    expect(r.err).toBe("");
    expect(r.code).toBe(0);
    expect(r.out).toContain(`problems only (owner, 8 Dec 2026: "${batch.OWNER_NO_EDITORIALS}"): each problem in full with a short standard editorial (250-400 words a language); 2 long editorials owed (editorial-pending.json`);
    expect(r.out).toMatch(/^ {2}per problem: ~\d+k output tokens expected \(with thinking\), max_tokens \d+k; \$[\d.]+ expected, \$[\d.]+ guarded \(with the long editorial: ~\d+k tokens, \$[\d.]+ expected\)$/m);
    const reqs = w.requests("ct");
    const rules = batch.problemsOnlyRules("P10");
    for (const q of reqs) {
      expect(batch.requestProblems(q)).toEqual([]);
      // P0, P6, P10 and the rules block: four cache breakpoints, the most a request takes.
      expect(q.params.system.map((b) => b.text)).toEqual([...batch.jobPrompts("P10", prompts), rules]);
      expect(q.params.system.filter((b) => b.cache_control !== undefined)).toHaveLength(batch.MAX_CACHE_BREAKPOINTS);
      const user = q.params.messages[0]!.content;
      expect(user).toMatch(/^INPUT FOR P10\ncontest set: tr-/);
      expect(user).toContain("then the SHORT editorial.md and editorial.hg.md of PROBLEMS-ONLY MODE");
      expect(user).toContain("PROBLEMS-ONLY MODE (the last block of the rules) holds: the editorial is the short one, never the long one.");
    }
    // The block keeps every part of the problem and replaces section E with the gates' shortest editorial.
    expect(rules).toMatch(/^PROBLEMS-ONLY MODE \(this batch: it changes JOB P6 above, and JOB P10 where P10 speaks of the editorial\)/);
    for (const part of ["statement.md and statement.hg.md", "the whole test plan", "The five references (c, cpp, java, python, javascript), the brute and the wrong solutions; the five starters", '"limits" with a time limit for EACH of the five languages', "The 3 hints, the approaches, the revision card, the glossary when the INPUT asks for one", "The dry-run visual, with its step markers", '"editorial_length": {"form": "standard", "target_words": 200}. Never "long"', "250 to 400 words EACH, outside code blocks (the gate fails under 170)", "no filler, no repetition", "[[code-tabs]]", "[[visual:<the visual id>]]", '"**Why this example?**"', '"### Brute force"', '"### Optimal"', '"> **Note:** ...".', '"time complexity" in English, "samay" in Hinglish', "(name the complexity that times out)"]) expect(rules).toContain(part);
    expect(batch.problemsOnlyRules("P6")).not.toContain("JOB P10");
    const manifest = w.json("runs", "ct", "manifest.json") as Manifest;
    expect(manifest.mode).toBe("problems-only");
    expect(manifest.items.map((i) => [i.key, i.stage, i.level, i.expect.prefix])).toEqual([["ct-tr-01-a", "contest", "L1", "problems/ct-tr-01-a-"], ["ct-tr-14-e", "contest", "L3", "problems/ct-tr-14-e-"]]);
    const pending = w.json("runs", "ct", "editorial-pending.json") as Pending;
    expect(pending).toMatchObject({ run: "ct", mode: "problems-only", owed: [{ item: "ct-tr-01-a", stage: "contest", level: "L1", slug: null, status: "planned" }, { item: "ct-tr-14-e", stage: "contest", level: "L3", slug: null, status: "planned" }] });
    expect(pending.why).toContain(batch.OWNER_NO_EDITORIALS);
    // With the owner's word, the pack's job as it is: no rules block, the long editorial's cap and estimate, nothing owed.
    const full = await w.run(["plan", "--job", "P10", "--input", contest, "--slugs", keys, "--again", ED, "--model", "model-a", ...PRICES, "--name", "ct-full"]);
    expect(full.code).toBe(0);
    expect(full.out).not.toContain("problems only");
    expect(w.requests("ct-full")[0]!.params.system.map((b) => b.text)).toEqual(batch.jobPrompts("P10", prompts));
    expect(w.requests("ct-full")[0]!.params.messages[0]!.content).not.toContain("PROBLEMS-ONLY");
    const long = w.json("runs", "ct-full", "manifest.json") as Manifest;
    expect(long.mode).toBe("full");
    expect(long.selection).toMatchObject({ "allow-editorials": true });
    manifest.items.forEach((it, i) => {
      expect(it.max_tokens).toBeLessThan(long.items[i]!.max_tokens);
      expect(it.tokens.outputTokens).toBeLessThan(long.items[i]!.tokens.outputTokens / 2);
    });
    expect((w.json("runs", "ct-full", "editorial-pending.json") as Pending)).toMatchObject({ mode: "full", why: "this run writes the long editorials itself", owed: [] });
    // A request with a fifth cache breakpoint is not one the script sends.
    const q = w.requests("ct")[0]!;
    const five = { ...q, params: { ...q.params, system: [...q.params.system, { ...q.params.system[0]! }] } };
    expect(batch.requestProblems(five)).toEqual(["5 cache breakpoints in the system, at most 4"]);
    // The other jobs owe nothing.
    await w.run(["plan", "--job", "P6b", "--cards", "tree-basics-traversals", "--model", "model-a", ...PRICES, "--name", "p6b"]);
    expect(w.json("runs", "p6b", "editorial-pending.json")).toMatchObject({ mode: "none", why: "this job makes no problem", owed: [] });
  });

  it("keeps the owed editorials through submit and fetch, and lists them across runs with the S0-S5 content by stage", async () => {
    // A small content/launch: an S0 problem with a standard editorial, an S1 one already long, an S1 one with none.
    const launch = join(tmp, "pending-launch");
    const put = (stage: string, chapter: string, slug: string, item: Record<string, unknown>) => {
      mkdirSync(join(launch, stage, chapter, "problems", slug), { recursive: true });
      writeFileSync(join(launch, stage, chapter, "problems", slug, "item.json"), JSON.stringify({ slug, ...item }));
    };
    put("S0", "exact-output-format", "old-standard", { level: "L0", editorial_length: { form: "standard", target_words: 1000 } });
    put("S1", "for-loop", "already-long", { level: "L0", editorial_length: { form: "long", target_words: 3000 } });
    put("S1", "for-loop", "no-length", { level: "L0" });
    const fake = fakeClient();
    const w = world(join(tmp, "pending"), { client: fake, launchRoot: launch });
    const plan = await w.run(["plan", "--job", "P6", "--input", checkpoints, "--slugs", "chk-s0-f01,chk-s0-f02,chk-s0-f03", "--model", "model-a", ...PRICES, "--name", "chk"]);
    expect(plan.err).toBe("");
    const pending = () => w.json("runs", "chk", "editorial-pending.json") as Pending;
    expect(pending().owed.map((o) => [o.item, o.stage, o.status])).toEqual([["chk-s0-f01", "S0", "planned"], ["chk-s0-f02", "S0", "planned"], ["chk-s0-f03", "S0", "planned"]]);
    const sent = await w.run(["submit", "chk", "--max-usd", "100"]);
    expect(sent.code).toBe(0);
    expect(pending().owed.map((o) => o.status)).toEqual(["sent", "sent", "sent"]);
    expect(sent.out).toMatch(/^handoff .*\| chk \| --job P6 --slugs chk-s0-f01,chk-s0-f02,chk-s0-f03 --input \S+checkpoint-S0-S3\.txt \(problems only: long editorials owed\) \| msgbatch_1 \|/m);
    // f01 comes with the short editorial, f02 with a long one after all (not owed), f03 errs.
    const ids = w.requests("chk").map((q) => q.custom_id);
    const folder = (slug: string, form: string) => [file(`problems/${slug}/item.json`, JSON.stringify({ slug, level: "L0", editorial_length: { form, target_words: form === "long" ? 3000 : 200 } }), "json"), file(`problems/${slug}/editorial.md`, "## Problem\n\nShort.")].join("\n");
    fake.results = [
      { custom_id: ids[0], result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(9000), content: [{ type: "text", text: folder("chk-s0-f01-welcome-line", "standard") }] } } },
      { custom_id: ids[1], result: { type: "succeeded", message: { stop_reason: "end_turn", usage: usage(9000), content: [{ type: "text", text: folder("chk-s0-f02-two-lines", "long") }] } } },
      { custom_id: ids[2], result: { type: "errored", error: { type: "error", error: { type: "overloaded_error", message: "busy" } } } },
    ];
    const got = await w.run(["fetch", "chk"]);
    expect(got.code).toBe(0);
    expect(got.out).toMatch(/^long editorials owed by chk: 2 \(1 problems delivered; editorial-pending\.json; node scripts\/content-batch\.mjs pending-editorials\)$/m);
    expect(pending().owed.map((o) => [o.item, o.slug, o.status])).toEqual([["chk-s0-f01", "chk-s0-f01-welcome-line", "delivered"], ["chk-s0-f03", null, "sent"]]);
    // A second run of the same card, planned and not sent: counted once, at its furthest status.
    expect((await w.run(["plan", "--job", "P6", "--input", checkpoints, "--slugs", "chk-s0-f03", "--again", "--model", "model-a", ...PRICES, "--name", "chk-again"])).code).toBe(0);
    const listed = await w.run(["pending-editorials"]);
    expect(listed.code).toBe(0);
    expect(listed.out).toContain(`long editorials still owed: 4 (owner, 8 Dec 2026: "${batch.OWNER_NO_EDITORIALS}")`);
    expect(listed.out).toMatch(/^ {2}S0 +3 {3}1 · 1 · 1 · 0$/m);
    expect(listed.out).toMatch(/^ {2}S1 +1 {3}1 · 0 · 0 · 0$/m);
    expect(listed.out).toMatch(/^ {2}total +4$/m);
    expect(listed.out).toMatch(/^run chk \(P6, problems only\): 2 owed \(1 delivered, 1 sent\)$/m);
    expect(listed.out).toMatch(/^ {2}chk-s0-f01-welcome-line +S0 +L0 +delivered$/m);
    expect(listed.out).toMatch(/^ {2}chk-s0-f03 +S0 +L0 +planned, not sent \(counted in another run\)$/m);
    expect(listed.out).toMatch(/^content: 2 S0-S5 problems of content\/launch whose item\.json is not "form": "long" \(--list prints each\)$/m);
    expect((await w.run(["pending-editorials", "--list"])).out).toMatch(/^content S1 +L0 +no-length +for-loop \(no editorial_length\)$/m);
    const json = JSON.parse((await w.run(["pending-editorials", "--json"])).out) as { total: number; stages: { stage: string; total: number }[]; content: { slug: string }[] };
    expect(json.total).toBe(4);
    expect(json.stages.map((s) => [s.stage, s.total])).toEqual([["S0", 3], ["S1", 1]]);
    expect(json.content.map((c) => c.slug).sort()).toEqual(["no-length", "old-standard"]);
    // Once a run's problem is in content/launch, it counts there and not twice.
    put("S0", "checkpoint", "chk-s0-f01-welcome-line", { level: "L0", editorial_length: { form: "standard", target_words: 200 } });
    const after = await w.run(["pending-editorials"]);
    expect(after.out).toMatch(/^ {2}S0 +3 {3}2 · 0 · 1 · 0$/m);
    expect(after.out).toMatch(/chk-s0-f01-welcome-line +S0 +L0 +delivered \(in content\/launch now: counted there\)$/m);
  });

  it("writes the INPUT files from the curriculum (the checked-in ones are the same), and plan takes them as they are", async () => {
    const w = world(join(tmp, "inputs"), { inputsDir: join(tmp, "inputs", "out") });
    expect((await w.run(["inputs"])).out).toMatch(/^wrote .*checkpoint-S0-S3\.txt \(78 boxes\)\nwrote .*contest-first-20\.txt \(20 boxes\)\n$/);
    for (const name of ["checkpoint-S0-S3.txt", "contest-first-20.txt"]) expect(readFileSync(join(tmp, "inputs", "out", name), "utf8")).toBe(readFileSync(new URL(name, INPUTS), "utf8"));
    // The checked-in files, as the repo has them.
    const real = await world(join(tmp, "inputs-real")).run(["inputs", "--check"]);
    expect(real.code).toBe(0);
    expect(real.out).toMatch(/^same: .*checkpoint-S0-S3\.txt \(78 boxes\)\nsame: .*contest-first-20\.txt \(20 boxes\)\n$/);
    writeFileSync(join(tmp, "inputs", "out", "contest-first-20.txt"), "changed by hand\n");
    const differs = await w.run(["inputs", "--check"]);
    expect(differs.code).toBe(1);
    expect(differs.out).toMatch(/DIFFERS: .*contest-first-20\.txt \(20 boxes\): node scripts\/content-batch\.mjs inputs writes it again/);

    // The 78 checkpoint cards: S0 20, S1 24, S2 20, S3 14, a first set and a retake set each, levels as the pack's table.
    const cp = await w.run(["plan", "--job", "P6", "--input", checkpoints, "--model", "model-a", ...PRICES, "--name", "chk-all"]);
    expect(cp.err).toBe("");
    expect(cp.code).toBe(0);
    const items = (w.json("runs", "chk-all", "manifest.json") as Manifest).items;
    expect(items).toHaveLength(78);
    expect(new Set(items.map((i) => i.key)).size).toBe(78);
    const count = (f: (i: Manifest["items"][number]) => boolean) => items.filter(f).length;
    expect(["S0", "S1", "S2", "S3"].map((s) => count((i) => i.stage === s))).toEqual([20, 24, 20, 14]);
    expect(["S0", "S1", "S2", "S3"].map((s) => [count((i) => i.stage === s && i.key.includes(`-${s.toLowerCase()}-f`)), count((i) => i.stage === s && i.key.includes(`-${s.toLowerCase()}-r`))])).toEqual([[10, 10], [12, 12], [10, 10], [7, 7]]);
    expect(["L0", "L1", "L2"].map((l) => count((i) => i.stage === "S2" && i.level === l))).toEqual([14, 6, 0]);
    expect(["L0", "L1", "L2"].map((l) => count((i) => i.stage === "S3" && i.level === l))).toEqual([0, 10, 4]);
    expect(count((i) => ["S0", "S1"].includes(i.stage) && i.level !== "L0")).toBe(0);
    expect(items[0]).toMatchObject({ key: "chk-s0-f01", expect: { prefix: "problems/chk-s0-f01-" } });
    const reqs = w.requests("chk-all");
    const retake = reqs.find((q) => q.custom_id.endsWith("chk-s1-r03"))!.params.messages[0]!.content;
    expect(retake).toMatch(/^CHECKPOINT CARD\npurpose: checkpoint \(reserved: true; no placement; no seo\)\nstage: S1 · set: retake \(a whole new set, for the learner who did not pass the first\) · problem 3 of 12\nslug prefix: chk-s1-r03-\nlevel: L0 \(easy\) · the set's time: 90 minutes for 12 problems, pass 9 of 12\n/);
    expect(retake).toMatch(/^this problem's main skill: chapter [a-z0-9-]+ \(S1\): ".+" \(the curriculum's objective, in Hinglish\)$/m);
    expect(retake).toMatch(/^other problems of this set \(do not repeat an idea; each is written at the same time as this one\): chk-s1-r01-…: /m);
    expect(retake).not.toMatch(/chk-s1-r03-…/);
    const s3 = reqs.find((q) => q.custom_id.endsWith("chk-s3-f06"))!.params.messages[0]!.content;
    expect(s3).toMatch(/^level: L2 \(medium\) · the set's time: 2 hours for 7 problems, pass 5 of 7$/m);
    expect(s3).toMatch(/^rating: 1000$/m);
    expect(s3).toMatch(/glossary of English terms: yes/);
    const s0 = reqs.find((q) => q.custom_id.endsWith("chk-s0-r05"))!.params.messages[0]!.content;
    expect(s0).toMatch(/^kind: fix the bug: the starter is the whole program with ONE real bug/m);
    expect(s0).toMatch(/^this problem's main skill: chapter errors-are-friends \(S0\); the idea to start from \(make the story your own\): .+$/m);
    // In one set no two problems have the same main skill; from S1 on, not even the same chapter (S0 has three).
    for (const stage of ["s0", "s1", "s2", "s3"]) {
      for (const set of ["f", "r"]) {
        const cards = reqs.filter((q) => q.custom_id.includes(`chk-${stage}-${set}`)).map((q) => q.params.messages[0]!.content);
        const skills = cards.map((c) => /^this problem's main skill: (.*)$/m.exec(c)![1]!);
        const chapters = cards.map((c) => /^this problem's main skill: chapter ([a-z0-9-]+)/m.exec(c)![1]!);
        expect(new Set(skills).size).toBe(cards.length);
        expect(new Set(chapters).size).toBe(stage === "s0" ? 3 : cards.length);
      }
    }
    // The pilot: the first ten S0 cards.
    await w.run(["plan", "--job", "P6", "--input", checkpoints, "--stage", "S0", "--limit", "10", "--again", "--model", "model-a", ...PRICES, "--name", "pilot"]);
    expect((w.json("runs", "pilot", "manifest.json") as Manifest).items.map((i) => i.key)).toEqual(Array.from({ length: 10 }, (_, i) => `chk-s0-f${String(i + 1).padStart(2, "0")}`));

    // The 20 contest problems: four sets of five, ratings 800-1900, levels L1-L3, topics from S2-S8.
    const ct = await w.run(["plan", "--job", "P10", "--input", contest, "--model", "model-a", ...PRICES, "--name", "ct-all"]);
    expect(ct.err).toBe("");
    const ctItems = (w.json("runs", "ct-all", "manifest.json") as Manifest).items;
    expect(ctItems.map((i) => i.key)).toEqual(["tr-01", "tr-07", "tr-14", "tr-20"].flatMap((s) => ["a", "b", "c", "d", "e"].map((l) => `ct-${s}-${l}`)));
    expect(["L1", "L2", "L3"].map((l) => ctItems.filter((i) => i.level === l).length)).toEqual([8, 7, 5]);
    const ctText = readFileSync(new URL("contest-first-20.txt", INPUTS), "utf8");
    const stages = new Set([...ctText.matchAll(/ \((S\d+)\)/g)].map((m) => m[1]));
    expect([...stages].sort()).toEqual(["S2", "S3", "S4", "S5", "S6", "S7", "S8"]);
    const ratings = [...ctText.matchAll(/^letter: [A-E] · level: L\d · rating: (\d+)$/gm)].map((m) => Number(m[1]));
    expect(Math.min(...ratings)).toBe(800);
    expect(Math.max(...ratings)).toBe(1900);
  });

  it("reads a checkpoint card's set into its key, refuses two boxes of one item, and finds only real placeholders", async () => {
    const card = (set: string, n: number, prefix = "chk-s1-") => `CHECKPOINT CARD\nstage: S1 · set: ${set} · problem ${n} of 12\nslug prefix: ${prefix}\nlevel: L0 (easy)\nauthor: Parikshaa content team\n`;
    const input = join(tmp, "cards.txt");
    writeFileSync(input, [card("first", 3), card("retake", 3), card("retake (a whole new set)", 4, "chk-s1-r04-")].join("\n"));
    const w = world(join(tmp, "card-keys"));
    expect((await w.run(["plan", "--job", "P6", "--input", input, "--model", "model-a", ...PRICES, "--name", "keys"])).code).toBe(0);
    expect((w.json("runs", "keys", "manifest.json") as Manifest).items.map((i) => [i.key, i.expect.prefix])).toEqual([["chk-s1-f03", "problems/chk-s1-"], ["chk-s1-r03", "problems/chk-s1-"], ["chk-s1-r04", "problems/chk-s1-r04-"]]);
    writeFileSync(input, [card("first", 3), card("first", 3)].join("\n"));
    expect((await w.run(["plan", "--job", "P6", "--input", input, "--model", "model-a", ...PRICES, "--name", "twice"])).err).toMatch(/--input: boxes 1 and 2 are the same item chk-s1-f03/);
    expect((await w.run(["plan", "--job", "P6", "--input", checkpoints, "--slugs", "chk-s9-f01", "--model", "model-a", ...PRICES, "--name", "none"])).err).toMatch(/--slugs: no box of .* is the item chk-s9-f01/);
    expect(batch.hasPlaceholder("other problems of this set: <slug: one line, ...>")).toBe(true);
    expect(batch.hasPlaceholder('"Comparison operators (==, !=, <, >, <=, >=) se condition likhna"')).toBe(false);
    expect(batch.hasPlaceholder("Java me multiset jaisa `TreeMap<Integer,Integer>` count se banaye")).toBe(false);
  });

  it("gives each checkpoint card a main skill a program can show, and every box real slugs for related", async () => {
    type Chapter = { slug: string; objectives: string[] };
    type Candidate = { slug: string; stage: string; level: string; position: number };
    type Card = { key: string; stage: string; chapter: string; text: string };
    const inputs = (await import(new URL("../../../scripts/content-batch-inputs.mjs", import.meta.url).href)) as {
      NOT_CODABLE: Record<string, string[]>;
      readCurriculum(): { levels: { id: string; modules: { chapters: Chapter[] }[] }[] };
      allCheckpointCards(curriculum: unknown): Card[];
      contestBoxes(curriculum: unknown): { key: string; text: string }[];
      relatedPool(opts: { launch: unknown; cardsText: string }): Map<string, Candidate[]>;
      pickRelated(candidates: Candidate[], level: string, n: number): Candidate[];
    };
    const { launchIndex } = (await import(new URL("../../../scripts/content-prompt-inputs.mjs", import.meta.url).href)) as { launchIndex(root?: string, stages?: readonly string[]): { problems: Map<string, { stage: string; chapter: string }> } };
    const curriculum = inputs.readCurriculum();
    const chapters = new Map(curriculum.levels.flatMap((l) => l.modules.flatMap((m) => m.chapters.map((c) => [c.slug, c] as const))));
    // NOT_CODABLE names the curriculum's objectives word for word, so a change there shows here.
    for (const [slug, list] of Object.entries(inputs.NOT_CODABLE)) for (const o of list) expect(chapters.get(slug)?.objectives).toContain(o);
    const cards = inputs.allCheckpointCards(curriculum);
    for (const c of cards) {
      if (c.stage === "S0") continue; // S0 cards start from an idea (angles), not an objective
      const skill = /^this problem's main skill: chapter ([a-z0-9-]+) \((S\d)\): "(.+)" \(the curriculum's objective, in Hinglish\)$/m.exec(c.text);
      expect(skill, c.key).not.toBeNull();
      expect(chapters.get(skill![1]!)?.objectives).toContain(skill![3]);
      expect(inputs.NOT_CODABLE[skill![1]!] ?? []).not.toContain(skill![3]);
    }
    // What the review found: reading the input where the starter reads it; explaining, drawing, estimating.
    const all = cards.map((c) => c.text).join("\n");
    for (const bad of ["Ek line se ek ya kai numbers padhna", "T test cases wala input padh kar", "Array banana, n values padhna aur chhapna", "n × m grid padhna aur chhapna", "Call stack ko dabbon ki tower", "Local aur global variable ka scope batana", "n² kaam wala jaal", "ka andaaza lagana", "Hash table (buckets, collision, load factor)", "ke kaam aur complexity batana", "aam 15 jaal", "Trace table bana kar"]) expect(all).not.toContain(bad);
    // A chapter with nothing a program can show is no card's skill and not in "chapters it may test".
    for (const gone of ["reading-input", "time-complexity-big-o", "memory-stack-and-heap", "generics-templates-and-boxing"]) expect(all).not.toMatch(new RegExp(`[ ,]${gone}[,;\\s]`));
    expect(cards.find((c) => c.key === "chk-s2-f02")!.text).toMatch(/^this problem's main skill: chapter arrays-intro \(S2\): "Array ko loop se bharna aur ulta chhapna"/m);

    // Every box names 2 to 4 problems that exist, easier to harder; a card's are of its own chapter.
    // The cards of S6 on name the problems written up to S8 (content-chapter-cards.mjs WRITTEN).
    const launch = launchIndex(undefined, ["S0", "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"]);
    const rank = (s: string) => Number(s.slice(1));
    const boxes = [...cards.map((c) => ({ key: c.key, chapter: c.chapter as string | null, text: c.text })), ...inputs.contestBoxes(curriculum).map((b) => ({ key: b.key, chapter: null, text: b.text }))];
    expect(boxes).toHaveLength(98);
    for (const b of boxes) {
      const line = /^related candidates \(our problems that exist; put 2 to 4 of them in "related", easier to harder; never another slug\): (.+)$/m.exec(b.text);
      expect(line, b.key).not.toBeNull();
      const named = [...line![1]!.matchAll(/([a-z0-9-]+) \((S\d+), (L\d)\)/g)].map((m) => ({ slug: m[1]!, stage: m[2]!, level: m[3]! }));
      expect(named.length, b.key).toBeGreaterThanOrEqual(2);
      expect(named.length, b.key).toBeLessThanOrEqual(4);
      for (const n of named) {
        expect(launch.problems.get(n.slug)?.stage, `${b.key}: ${n.slug}`).toBe(n.stage);
        if (b.chapter !== null) expect(launch.problems.get(n.slug)!.chapter).toBe(b.chapter);
      }
      const order = named.map((n) => rank(n.stage) * 10 + rank(n.level));
      expect(order).toEqual([...order].sort((x, y) => x - y));
    }

    // The pick: none harder while an easier or equal one is left, the nearest level, the earliest; a later problem
    // in the chapter changes nothing.
    const c = (slug: string, level: string, position: number) => ({ slug, stage: "S3", level, position });
    const pool = [c("a", "L0", 1), c("b", "L1", 2), c("c", "L2", 3), c("d", "L1", 4), c("e", "L0", 5)];
    expect(inputs.pickRelated(pool, "L1", 2).map((p) => p.slug)).toEqual(["b", "d"]);
    expect(inputs.pickRelated(pool, "L1", 4).map((p) => p.slug)).toEqual(["b", "d", "a", "e"]);
    expect(inputs.pickRelated([...pool, c("f", "L1", 9)], "L1", 2).map((p) => p.slug)).toEqual(["b", "d"]);
    expect(inputs.pickRelated([c("x", "L3", 1), c("y", "L2", 2)], "L0", 2).map((p) => p.slug)).toEqual(["y", "x"]);
    // The pool: content/launch by position (reserved left out), and an S6+ chapter's card list.
    const root = join(tmp, "related-launch");
    const put = (slug: string, item: Record<string, unknown>) => {
      mkdirSync(join(root, "S2", "arrays-intro", "problems", slug), { recursive: true });
      writeFileSync(join(root, "S2", "arrays-intro", "problems", slug, "item.json"), JSON.stringify({ slug, level: "L0", ...item }));
    };
    put("later-one", { placement: [{ position: 9 }] });
    put("first-one", { placement: [{ position: 2 }] });
    put("held-back", { placement: [{ position: 1 }], reserved: true });
    const cardsText = '```text\nCHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · bfs-and-dfs\nrelated candidates (problems that exist; ...):\n- queue-walk (S5, L2): "A" · topics: queue\n- shelf-rows (S2, L1): "B" · topics: arrays\nobjectives (Hinglish; ...):\n- BFS likhna\n```\n';
    const got = inputs.relatedPool({ launch: launchIndex(root), cardsText });
    expect(got.get("arrays-intro")!.map((p) => [p.slug, p.position])).toEqual([["first-one", 2], ["later-one", 9]]);
    expect(got.get("bfs-and-dfs")).toEqual([{ slug: "queue-walk", stage: "S5", level: "L2", position: 0 }, { slug: "shelf-rows", stage: "S2", level: "L1", position: 1 }]);
    // A content/launch that cannot give a box 2 candidates: inputs writes nothing and says why.
    const w = world(join(tmp, "inputs-thin"), { launchRoot: root, inputsDir: join(tmp, "inputs-thin", "out") });
    const thin = await w.run(["inputs"]);
    expect(thin.code).toBe(2);
    expect(thin.err).toMatch(/^inputs: chk-s0-f01- \(hello-world-in-studio\): 0 related candidate\(s\); the schema wants 2 \(content\/launch or the chapter card\); nothing was written$/m);
    expect(existsSync(join(tmp, "inputs-thin", "out"))).toBe(false);
  });

  it("holds the contest specs to the curriculum", async () => {
    const inputs = (await import(new URL("../../../scripts/content-batch-inputs.mjs", import.meta.url).href)) as {
      contestBoxes(curriculum: unknown, specs: unknown[]): unknown[];
      readCurriculum(): unknown;
    };
    const curriculum = inputs.readCurriculum();
    const set = (problems: { letter: string; rating: number; topics: string[] }[], knows = "S4") => [{ set: "tr-99", nth: 9, knows, problems }];
    expect(inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 1000, topics: ["prefix-sums"] }]))).toHaveLength(1);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 1000, topics: ["dijkstra"] }]))).toThrow(/dijkstra is in S6, after what the set's learner knows \(S4\)/);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 2000, topics: ["prefix-sums"] }]))).toThrow(/rating 2000 is outside the band of every topic/);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 1000, topics: ["for-loop"] }]))).toThrow(/for-loop is in S1, not S2-S8/);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 1000, topics: ["no-such-chapter"] }]))).toThrow(/no chapter "no-such-chapter"/);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "A", rating: 1100, topics: ["prefix-sums"] }, { letter: "B", rating: 1000, topics: ["prefix-sums"] }]))).toThrow(/B: rating 1000 does not rise from 1100/);
    expect(() => inputs.contestBoxes(curriculum, set([{ letter: "B", rating: 1000, topics: ["prefix-sums"] }]))).toThrow(/letters B, not A, B, C/);
  });
});
