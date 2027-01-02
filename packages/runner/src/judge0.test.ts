import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CONTENT_RUNNER_TIMEOUT_MS, contentRunnerFromEnv, runnerFromEnv, sharedContentClientFromEnv } from "./backend.js";
import { HttpCodeRunner, RunnerTimedOut, RunnerUnavailable, type CodeRunner } from "./client.js";
import type { RunRequest, RunResult } from "./execute.js";
import { CHECKER_WRAPPER, FallbackCodeRunner, Judge0CodeRunner, mapLanguages, sqlProgram } from "./judge0.js";

/**
 * The Judge0 backend (G3), against a fake Judge0 that speaks its HTTP API:
 * `/languages`, batch submit, batch poll by token. What a "program" does is
 * up to each test; the fake keeps every submission so a test can see what was
 * sent. The real Judge0 is held to the in-house runner by the parity suite on
 * staging (`npm run parity`), not here: it needs cgroup v1.
 */

const LANGUAGES = [
  { id: 71, name: "Python (3.8.1)" },
  { id: 100, name: "Python (3.12.5)" },
  { id: 102, name: "JavaScript (Node.js 22.08.0)" },
  { id: 103, name: "C (GCC 14.1.0)" },
  { id: 105, name: "C++ (GCC 14.1.0)" },
  { id: 91, name: "Java (JDK 17.0.6)" },
  { id: 82, name: "SQL (SQLite 3.27.2)" },
];

interface Sent {
  readonly source_code: string;
  readonly language_id: number;
  readonly stdin: string;
  readonly cpu_time_limit: number;
  readonly wall_time_limit: number;
  readonly memory_limit: number;
  readonly enable_network: boolean;
}

interface Ran {
  readonly status: number;
  readonly stdout?: string;
  readonly stderr?: string;
  readonly compile_output?: string;
  readonly exit_code?: number;
  readonly memory?: number;
  readonly time?: string;
}

const b64 = (text: string) => Buffer.from(text, "utf8").toString("base64");
const unb64 = (text: string) => Buffer.from(text, "base64").toString("utf8");

interface Fake {
  readonly url: string;
  readonly sent: { source: string; stdin: string; raw: Sent }[];
  readonly posts: number;
  readonly headers: string[];
  close(): Promise<void>;
}

let open: Server[] = [];
afterEach(async () => {
  await Promise.all(open.map((s) => new Promise((resolve) => s.close(resolve))));
  open = [];
});

/** A fake Judge0; `exec` decides what each program does; each is "In Queue" for `queuedPolls` polls first. */
async function fakeJudge0(exec: (source: string, stdin: string, sent: Sent) => Ran, options: { queuedPolls?: number; languages?: unknown } = {}): Promise<Fake> {
  const results = new Map<string, { ran: Ran; polls: number }>();
  const state = { sent: [] as Fake["sent"][number][], posts: 0, headers: [] as string[] };
  let next = 0;
  const server = createServer((req, res) => {
    state.headers.push(String(req.headers["x-auth-token"]));
    const url = new URL(req.url ?? "/", "http://fake");
    const reply = (status: number, body: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (req.headers["x-auth-token"] !== "secret") return reply(401, { error: "Authentication failed." });
    if (req.method === "GET" && url.pathname === "/languages") return reply(200, options.languages ?? LANGUAGES);
    if (req.method === "POST" && url.pathname === "/submissions/batch") {
      let body = "";
      req.on("data", (c: Buffer) => (body += c.toString()));
      req.on("end", () => {
        state.posts++;
        expect(url.searchParams.get("base64_encoded")).toBe("true");
        const { submissions } = JSON.parse(body) as { submissions: Sent[] };
        reply(
          201,
          submissions.map((s) => {
            const token = `t${next++}`;
            const source = unb64(s.source_code);
            const stdin = unb64(s.stdin);
            state.sent.push({ source, stdin, raw: s });
            results.set(token, { ran: exec(source, stdin, s), polls: 0 });
            return { token };
          }),
        );
      });
      return;
    }
    if (req.method === "GET" && url.pathname === "/submissions/batch") {
      const tokens = (url.searchParams.get("tokens") ?? "").split(",");
      return reply(200, {
        submissions: tokens.map((token) => {
          const r = results.get(token);
          if (r === undefined) return null;
          r.polls++;
          if (r.polls <= (options.queuedPolls ?? 1)) return { token, status: { id: 1, description: "In Queue" } };
          const { ran } = r;
          return {
            token,
            status: { id: ran.status, description: "" },
            stdout: ran.stdout === undefined ? null : b64(ran.stdout),
            stderr: ran.stderr === undefined ? null : b64(ran.stderr),
            compile_output: ran.compile_output === undefined ? null : b64(ran.compile_output),
            message: null,
            exit_code: ran.exit_code ?? (ran.status === 3 ? 0 : null),
            time: ran.time ?? "0.010",
            wall_time: ran.time ?? "0.020",
            memory: ran.memory ?? 3000,
          };
        }),
      });
    }
    reply(404, { error: "not found" });
  });
  open.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return {
    url,
    get sent() {
      return state.sent;
    },
    get posts() {
      return state.posts;
    },
    get headers() {
      return state.headers;
    },
    close: () => new Promise((resolve) => server.close(() => resolve())),
  };
}

/** Adds the two numbers on stdin, as a right program would. */
const adder = (_source: string, stdin: string): Ran => {
  const [a, b] = stdin.trim().split(/\s+/).map(Number);
  return { status: 3, stdout: `${a! + b!}\n` };
};

const sum: RunRequest = {
  language: "python",
  source: "a, b = map(int, input().split())\nprint(a + b)\n",
  tests: [
    { id: "t1", input: "2 3\n", expected: "5\n" },
    { id: "t2", input: "10 -4\n", expected: "6" },
    { id: "t3", input: "1 1\n", expected: "3\n" },
  ],
};

const statuses = (result: RunResult) => (result.compiled ? result.tests.map((t) => t.status) : ["compile_error"]);
const judge0 = (fake: Fake, options: ConstructorParameters<typeof Judge0CodeRunner>[2] = {}) => new Judge0CodeRunner(fake.url, "secret", { pollMs: 5, maxPollMs: 20, ...options });

describe("Judge0's languages", () => {
  it("are found by name, the newest version of each; SQL runs as Python", () => {
    expect(mapLanguages(LANGUAGES)).toEqual({ python: 100, javascript: 102, c: 103, cpp: 105, java: 91, sql: 100 });
    expect(mapLanguages([{ id: 1, name: "Bash (5.0.0)" }, { id: 2, name: "Lua (5.4)" }])).toEqual({ bash: 1 });
  });
});

describe("a run on Judge0", () => {
  it("sends every test in batches with the token and our limits, polls until done, and judges the outputs itself", async () => {
    const fake = await fakeJudge0(adder, { queuedPolls: 2 });
    const result = await judge0(fake, { batchSize: 2 }).run({ ...sum, limits: { timeMs: 1500, memoryMb: 128 } });
    expect(statuses(result)).toEqual(["passed", "passed", "wrong_answer"]);
    expect(fake.posts).toBe(2);
    expect(new Set(fake.headers)).toEqual(new Set(["secret"]));
    expect(fake.sent.map((s) => s.stdin)).toEqual(["2 3\n", "10 -4\n", "1 1\n"]);
    expect(fake.sent[0]!.source).toBe(sum.source);
    expect(fake.sent[0]!.raw).toMatchObject({ language_id: 100, cpu_time_limit: 1.5, wall_time_limit: 1.5, memory_limit: 128 * 1024, enable_network: false });
    if (!result.compiled) throw new Error("compiled");
    expect(result.tests[0]).toMatchObject({ id: "t1", stdout: "5\n", timeMs: 20, memoryKb: 3000 });
  });

  it("uses the question's checker, not exact matching, when it has one", async () => {
    const fake = await fakeJudge0(() => ({ status: 3, stdout: "0.3333334\n" }));
    const result = await judge0(fake).run({ ...sum, tests: [{ id: "t", input: "", expected: "0.3333333" }], checker: { kind: "numbers", tolerance: 1e-6 } });
    expect(statuses(result)).toEqual(["passed"]);
  });

  it("names each failure as the in-house runner does", async () => {
    const outcomes: Ran[] = [
      { status: 5 },
      { status: 8, stdout: "y\n".repeat(10) },
      { status: 11, stderr: "Traceback…\nZeroDivisionError", exit_code: 1 },
      { status: 11, stderr: "MemoryError", exit_code: 1 },
      { status: 7, memory: 250_000 },
      { status: 12, stderr: "Exception in thread main java.lang.OutOfMemoryError" },
      // A JVM's deep recursion fills its -Xss stack, and so its peak memory, but it is a runtime error.
      { status: 11, stderr: 'Exception in thread "main" java.lang.StackOverflowError', exit_code: 1, memory: 250_000 },
    ];
    let i = 0;
    const fake = await fakeJudge0(() => outcomes[i++]!);
    const tests = outcomes.map((_, k) => ({ id: `t${k}`, input: "", expected: "" }));
    expect(statuses(await judge0(fake).run({ ...sum, tests, limits: { memoryMb: 256 } }))).toEqual([
      "time_limit",
      "output_limit",
      "runtime_error",
      "memory_limit",
      "memory_limit",
      "memory_limit",
      "runtime_error",
    ]);
  });

  it("reports a compile error once, not per test", async () => {
    const fake = await fakeJudge0(() => ({ status: 6, compile_output: "main.cpp:1:1: error: expected ';'\n" }));
    const result = await judge0(fake).run({ ...sum, language: "cpp", source: "int main( {" });
    expect(result).toEqual({ compiled: false, compileOutput: "main.cpp:1:1: error: expected ';'" });
    expect(fake.sent[0]!.raw.language_id).toBe(105);
  });

  it("splits a function question's result from what the program printed", async () => {
    const fake = await fakeJudge0(() => ({ status: 3, stdout: "debug line\n@@R@@\n[1, 2]\n" }));
    const result = await judge0(fake).run({ ...sum, tests: [{ id: "t", input: "", expected: "[1,2]" }], checker: { kind: "json", tolerance: 0, unordered: "none" }, resultMarker: "@@R@@" });
    if (!result.compiled) throw new Error("compiled");
    expect(result.tests[0]).toMatchObject({ status: "passed", stdout: "debug line", result: "[1, 2]" });
  });

  it("runs a question's own checker as a second batch, in Python, given the input, expected and output", async () => {
    const fake = await fakeJudge0((source, stdin, sent) => {
      if (source !== CHECKER_WRAPPER) return { status: 3, stdout: `${stdin.trim()}\n` };
      expect(sent.language_id).toBe(100);
      const pk = JSON.parse(stdin) as { checker: string; output: string };
      expect(pk.checker).toBe("CHECK");
      const exit = { ok: 0, no: 1, bad: 2 }[pk.output.trim() as "ok" | "no" | "bad"];
      return exit === 0 ? { status: 3, stdout: "fine" } : { status: 11, exit_code: exit, stdout: exit === 1 ? "off by one" : "", stderr: exit === 2 ? "crash" : "" };
    });
    const tests = ["ok", "no", "bad"].map((input) => ({ id: input, input, expected: "" }));
    const result = await judge0(fake).run({ ...sum, tests, checker: { kind: "custom", source: "CHECK" } });
    expect(statuses(result)).toEqual(["passed", "wrong_answer", "checker_error"]);
    if (!result.compiled) throw new Error("compiled");
    expect(result.tests[1]!.checkerMessage).toBe("off by one");
    expect(fake.posts).toBe(2);
  });

  it("does not ask the checker about a run that already failed", async () => {
    const fake = await fakeJudge0((source) => (source === CHECKER_WRAPPER ? { status: 3 } : { status: 5 }));
    expect(statuses(await judge0(fake).run({ ...sum, tests: [{ id: "t", input: "", expected: "" }], checker: { kind: "custom", source: "x" } }))).toEqual(["time_limit"]);
    expect(fake.posts).toBe(1);
  });

  it("sends SQL as Python with the driver and the answer written in", async () => {
    const fake = await fakeJudge0(() => ({ status: 3, stdout: "Asha\n" }));
    await judge0(fake).run({ ...sum, language: "sql", source: "SELECT name FROM e;", tests: [{ id: "t", input: "CREATE TABLE e (name TEXT);", expected: "Asha" }] });
    expect(fake.sent[0]!.raw.language_id).toBe(100);
    expect(fake.sent[0]!.source).toContain('source = "SELECT name FROM e;"');
    expect(fake.sent[0]!.stdin).toBe("CREATE TABLE e (name TEXT);");
  });
});

describe("a stop rule on Judge0", () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ id: `t${i + 1}`, input: `${i} 1\n`, expected: `${i + 1}\n` }));
  const wrongAt = (...at: number[]) => many.map((t, i) => (at.includes(i + 1) ? { ...t, expected: "no" } : t));

  it("is sent a few tests at a time, and no more once the run has stopped", async () => {
    const fake = await fakeJudge0(adder);
    const first = await judge0(fake).run({ ...sum, tests: wrongAt(3, 5), stop: { afterFailures: 1 } });
    expect(first).toMatchObject({ compiled: true, stopped: "failures", stoppedEarly: true });
    expect(statuses(first)).toEqual(["passed", "passed", "wrong_answer"]);
    expect(fake.sent).toHaveLength(8);

    const slow = await fakeJudge0(() => ({ status: 5, time: "2.0" }));
    expect(statuses(await judge0(slow).run({ ...sum, tests: many, stop: { wallMs: 60_000 } }))).toEqual(["time_limit", "time_limit"]);
    expect(slow.sent).toHaveLength(8);
  });

  it("gives every test's result where nothing stopped it, and passes over the rest of a failed group", async () => {
    const fake = await fakeJudge0(adder);
    const all = await judge0(fake).run({ ...sum, tests: many, stop: { afterFailures: 1, wallMs: 60_000 } });
    expect(all.compiled && all.tests.map((t) => t.id)).toEqual(many.map((t) => t.id));
    expect(all).toMatchObject({ stoppedEarly: false });
    expect("stopped" in all).toBe(false);
    const last = await judge0(fake).run({ ...sum, tests: wrongAt(40), stop: { afterFailures: 1 } });
    expect(last).toMatchObject({ stoppedEarly: false });
    expect("stopped" in last).toBe(false);
    const groups = await judge0(fake).run({ ...sum, tests: wrongAt(2), stop: { groups: [{ from: 1, to: 30 }, { from: 31, to: 40 }] } });
    expect(groups.compiled && groups.tests.map((t) => t.id)).toEqual(["t1", "t2", ...many.slice(30).map((t) => t.id)]);
    expect(groups).toMatchObject({ stoppedEarly: true });
    expect("stopped" in groups).toBe(false);
  });

  it("counts the time its tests took, and starts none whose limit no longer fits", async () => {
    const fake = await fakeJudge0((source, stdin) => ({ ...adder(source, stdin), time: "0.9" }));
    const result = await judge0(fake).run({ ...sum, tests: many, limits: { timeMs: 1000 }, stop: { wallMs: 10_000 } });
    expect(result).toMatchObject({ stopped: "wall", stoppedEarly: true });
    // Eleven take 9.9 s: after ten, 9 s, one more still fits; after eleven none does.
    expect(statuses(result)).toEqual(Array(11).fill("passed"));
    expect(fake.sent).toHaveLength(16);
  });

  it("asks a question's own checker about the tests that ran", async () => {
    const fake = await fakeJudge0((source, stdin) => (source === CHECKER_WRAPPER ? { status: 11, exit_code: stdin.includes('"output":"3') ? 1 : 0 } : adder(source, stdin)));
    const result = await judge0(fake).run({ ...sum, tests: many.slice(2), checker: { kind: "custom", source: "x" }, stop: { afterFailures: 1 } });
    expect(statuses(result)).toEqual(["wrong_answer"]);
  });
});

describe("Judge0 counts as unavailable", () => {
  it("when it cannot be reached", async () => {
    const fake = await fakeJudge0(adder);
    await fake.close();
    open = [];
    await expect(judge0(fake).run(sum)).rejects.toBeInstanceOf(RunnerUnavailable);
  });

  it("when the token is wrong", async () => {
    const fake = await fakeJudge0(adder);
    await expect(new Judge0CodeRunner(fake.url, "wrong").run(sum)).rejects.toThrow("Judge0 answered 401");
  });

  it("when it fails inside, has no such language, or does not finish in time", async () => {
    const broken = await fakeJudge0(() => ({ status: 13 }));
    await expect(judge0(broken).run(sum)).rejects.toThrow(/failed internally/);
    const noJava = await fakeJudge0(adder, { languages: LANGUAGES.filter((l) => !l.name.startsWith("Java")) });
    await expect(judge0(noJava).run({ ...sum, language: "java" })).rejects.toThrow(/no language for java/);
    const stuck = await fakeJudge0(adder, { queuedPolls: Number.POSITIVE_INFINITY });
    await expect(judge0(stuck, { timeoutMs: 150 }).run(sum)).rejects.toThrow(/did not finish in time/);
  });

  it("and reads /languages again on the next run after a failed read", async () => {
    let calls = 0;
    const fake = await fakeJudge0(adder, {
      get languages() {
        calls++;
        return calls === 1 ? { not: "a list" } : LANGUAGES;
      },
    });
    const runner = judge0(fake);
    await expect(runner.run(sum)).rejects.toBeInstanceOf(RunnerUnavailable);
    expect(statuses(await runner.run(sum))).toEqual(["passed", "passed", "wrong_answer"]);
  });
});

describe("falling back to the in-house runner", () => {
  const ok: RunResult = { compiled: true, tests: [] };
  const stub = (run: () => Promise<RunResult>) => ({ run: vi.fn(run) }) satisfies CodeRunner;

  it("happens when Judge0 is unavailable, and Judge0 is left alone for a while", async () => {
    let now = 1000;
    const primary = stub(() => Promise.reject(new RunnerUnavailable("down")));
    const fallback = stub(() => Promise.resolve(ok));
    const onFallback = vi.fn();
    const runner = new FallbackCodeRunner(primary, fallback, { cooldownMs: 30_000, onFallback, now: () => now });
    expect(await runner.run(sum)).toBe(ok);
    expect(await runner.run(sum)).toBe(ok);
    expect(primary.run).toHaveBeenCalledTimes(1);
    expect(onFallback).toHaveBeenCalledTimes(1);
    now += 30_001;
    await runner.run(sum);
    expect(primary.run).toHaveBeenCalledTimes(2);
    expect(fallback.run).toHaveBeenCalledTimes(3);
  });

  it("happens for a request Judge0 refuses as it is, and the next one is Judge0's again", async () => {
    const fake = await fakeJudge0(adder);
    const fallback = stub(() => Promise.resolve(ok));
    const onFallback = vi.fn();
    const runner = new FallbackCodeRunner(judge0(fake), fallback, { onFallback });
    expect(await runner.run({ ...sum, language: "bash", source: "echo" })).toBe(ok);
    expect(fallback.run).toHaveBeenCalledTimes(1);
    expect(onFallback).not.toHaveBeenCalled();
    expect(statuses(await runner.run(sum))).toEqual(["passed", "passed", "wrong_answer"]);
    expect(fallback.run).toHaveBeenCalledTimes(1);
  });

  it("does not happen for any other error, or when Judge0 answers", async () => {
    const fallback = stub(() => Promise.resolve(ok));
    await expect(new FallbackCodeRunner(stub(() => Promise.reject(new Error("bug"))), fallback).run(sum)).rejects.toThrow("bug");
    const answered: RunResult = { compiled: false, compileOutput: "x" };
    expect(await new FallbackCodeRunner(stub(() => Promise.resolve(answered)), fallback).run(sum)).toBe(answered);
    expect(fallback.run).not.toHaveBeenCalled();
  });

  it("works end to end: Judge0 down, the in-house runner answers", async () => {
    const fake = await fakeJudge0(adder);
    await fake.close();
    open = [];
    const inHouse = stub(() => Promise.resolve(ok));
    expect(await new FallbackCodeRunner(judge0(fake), inHouse).run(sum)).toBe(ok);
  });
});

describe("the in-house runner's client", () => {
  it("tells a request the runner did not answer in time (it may still run it) from a runner it could not reach", async () => {
    // A runner that takes the request and never answers.
    const silent = createServer(() => undefined);
    open.push(silent);
    await new Promise<void>((resolve) => silent.listen(0, "127.0.0.1", resolve));
    const slow = new HttpCodeRunner(`http://127.0.0.1:${(silent.address() as AddressInfo).port}`, "t", { timeoutMs: 50 });
    const late = await slow.run(sum).catch((e: unknown) => e);
    expect(late).toBeInstanceOf(RunnerTimedOut);
    expect(late).toBeInstanceOf(RunnerUnavailable);
    expect(late).toMatchObject({ name: "RunnerTimedOut", message: "The code runner did not answer within 50 ms" });
    silent.closeAllConnections();

    // Nothing listening: unavailable, not timed out.
    const gone = createServer(() => undefined);
    await new Promise<void>((resolve) => gone.listen(0, "127.0.0.1", resolve));
    const port = (gone.address() as AddressInfo).port;
    await new Promise((resolve) => gone.close(resolve));
    const refused = await new HttpCodeRunner(`http://127.0.0.1:${port}`, "t", { timeoutMs: 5_000 }).run(sum).catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(RunnerUnavailable);
    expect(refused).not.toBeInstanceOf(RunnerTimedOut);
    expect(refused).toMatchObject({ status: undefined });
  });

  it("says what the runner answered, and with which status: a request refused as it is, a runner that failed", async () => {
    // As the runner answers them (server.ts, and Fastify for an error in a run).
    const answers: Record<string, { status: number; body: string }> = {
      "/a/run": { status: 400, body: JSON.stringify({ error: "invalid_request", message: "tests: Too big: expected array to have <=100 items" }) },
      "/b/run": { status: 500, body: JSON.stringify({ statusCode: 500, error: "Internal Server Error", message: "Processes of uid 61001 survived cleanup; this slot must not be reused" }) },
      "/c/run": { status: 502, body: "<html>bad gateway</html>" },
      "/d/run": { status: 503, body: "" },
    };
    const server = createServer((req, res) => {
      const a = answers[req.url ?? ""]!;
      req.resume();
      req.on("end", () => res.writeHead(a.status, { "content-type": "application/json" }).end(a.body));
    });
    open.push(server);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const error = (path: string) => new HttpCodeRunner(`${base}/${path}`, "t").run(sum).catch((e: unknown) => e);
    expect(await error("a")).toMatchObject({ name: "RunnerUnavailable", status: 400, message: "The code runner answered 400: invalid_request: tests: Too big: expected array to have <=100 items" });
    expect(await error("b")).toMatchObject({
      status: 500,
      message: "The code runner answered 500: Internal Server Error: Processes of uid 61001 survived cleanup; this slot must not be reused",
    });
    expect(await error("c")).toMatchObject({ status: 502, message: "The code runner answered 502: <html>bad gateway</html>" });
    expect(await error("d")).toMatchObject({ status: 503, message: "The code runner answered 503" });
  });
});

describe("choosing the backend from the environment", () => {
  it("is the in-house runner by default, or none without RUNNER_URL", () => {
    expect(runnerFromEnv({})).toBeUndefined();
    expect(runnerFromEnv({ RUNNER_URL: "http://runner:8080", RUNNER_TOKEN: "t" })).toBeInstanceOf(HttpCodeRunner);
    expect(() => runnerFromEnv({ RUNNER_URL: "http://runner:8080" })).toThrow("RUNNER_TOKEN");
  });

  it("is Judge0 with the in-house runner behind it, when asked", () => {
    expect(runnerFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://10.0.0.5:2358", JUDGE0_TOKEN: "t" })).toBeInstanceOf(Judge0CodeRunner);
    expect(runnerFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://j", JUDGE0_TOKEN: "t", RUNNER_URL: "http://r", RUNNER_TOKEN: "t" })).toBeInstanceOf(FallbackCodeRunner);
    expect(() => runnerFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://j" })).toThrow("JUDGE0_TOKEN");
    expect(() => runnerFromEnv({ RUNNER_BACKEND: "isolate" })).toThrow("gvisor or judge0");
  });

  it("puts content gates on the own runner, never Judge0 (D26)", () => {
    // Its own runner: CONTENT_RUNNER_URL, with its own token or the learners'.
    expect(contentRunnerFromEnv({ CONTENT_RUNNER_URL: "http://gates:8080", CONTENT_RUNNER_TOKEN: "c" })).toBeInstanceOf(HttpCodeRunner);
    expect(contentRunnerFromEnv({ CONTENT_RUNNER_URL: "http://gates:8080", RUNNER_TOKEN: "t", RUNNER_BACKEND: "judge0" })).toBeInstanceOf(HttpCodeRunner);
    expect(() => contentRunnerFromEnv({ CONTENT_RUNNER_URL: "http://gates:8080" })).toThrow("CONTENT_RUNNER_TOKEN");
    // The in-house runner the learners use: shared (undefined), or none without it.
    expect(contentRunnerFromEnv({ RUNNER_URL: "http://runner:8080", RUNNER_TOKEN: "t" })).toBeUndefined();
    expect(contentRunnerFromEnv({})).toBeUndefined();
    // Learners on Judge0: the in-house runner behind it, in its own slots; with none, content has no runner at all.
    const behind = contentRunnerFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://j", JUDGE0_TOKEN: "t", RUNNER_URL: "http://r", RUNNER_TOKEN: "t" });
    expect(behind).toBeInstanceOf(HttpCodeRunner);
    expect(behind).not.toBeInstanceOf(FallbackCodeRunner);
    expect(contentRunnerFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://j", JUDGE0_TOKEN: "t" })).toBeNull();
  });

  it("gives content a client of its own for the learners' runner when it shares it, and only then", () => {
    // Shared (contentRunnerFromEnv gives undefined): the in-house runner, through content's own client (its longer timeout).
    const shared = sharedContentClientFromEnv({ RUNNER_URL: "http://runner:8080", RUNNER_TOKEN: "t" });
    expect(shared).toBeInstanceOf(HttpCodeRunner);
    expect(sharedContentClientFromEnv({ RUNNER_URL: "http://runner:8080", RUNNER_TOKEN: "t", RUNNER_BACKEND: "gvisor", CONTENT_RUNNER_URL: "" })).toBeInstanceOf(HttpCodeRunner);
    expect(() => sharedContentClientFromEnv({ RUNNER_URL: "http://runner:8080" })).toThrow("RUNNER_TOKEN");
    // Not shared: a runner of its own, the one behind Judge0, or no runner at all.
    expect(sharedContentClientFromEnv({ RUNNER_URL: "http://runner:8080", RUNNER_TOKEN: "t", CONTENT_RUNNER_URL: "http://gates:8080" })).toBeUndefined();
    expect(sharedContentClientFromEnv({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://j", JUDGE0_TOKEN: "t", RUNNER_URL: "http://r", RUNNER_TOKEN: "t" })).toBeUndefined();
    expect(sharedContentClientFromEnv({})).toBeUndefined();
    expect(CONTENT_RUNNER_TIMEOUT_MS).toBeGreaterThan(120_000);
  });
});

const python = spawnSync("python3", ["--version"]).status === 0;

describe.skipIf(!python)("the programs Judge0 is sent, run by a real Python", () => {
  const py = (source: string, stdin: string) => spawnSync("python3", ["-c", source], { input: stdin, encoding: "utf8", cwd: mkdtempSync(join(tmpdir(), "judge0-py-")) });

  it("the SQL program prints a query's rows as the in-house runner does", () => {
    const out = py(sqlProgram("SELECT name, boss FROM e ORDER BY id; -- \"quotes\" and \\ too"), "CREATE TABLE e (id INT, name TEXT, boss INT); INSERT INTO e VALUES (1,'Asha',NULL),(2,'Ravi',1);");
    expect(out.stdout).toBe("Asha\tNULL\nRavi\t1\n");
  });

  it("the checker wrapper gives the checker its three files and passes on its exit code", () => {
    const checker = "import sys\nout = open(sys.argv[3]).read().split()\nexp = open(sys.argv[2]).read().split()\nprint('saw', open(sys.argv[1]).read().strip())\nsys.exit(0 if sorted(out) == sorted(exp) else 1)\n";
    const run = (output: string) => py(CHECKER_WRAPPER, JSON.stringify({ checker, input: "IN", expected: "1 2 3", output }));
    const right = run("3 2 1");
    expect([right.status, right.stdout.trim()]).toEqual([0, "saw IN"]);
    expect(run("3 2 2").status).toBe(1);
  });
});
