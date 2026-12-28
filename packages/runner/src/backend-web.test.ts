import { describe, expect, it, vi } from "vitest";
import { contentRunnerFromEnv, LeastBusyRunner, nextRunnerFromEnv, runnerFromEnv, WebRoutedRunner, webRunnerFromEnv } from "./backend.js";
import { HttpCodeRunner, type CodeRunner } from "./client.js";
import { execute, type RunRequest } from "./execute.js";
import { buildRunnerServer } from "./server.js";

const request = (language: RunRequest["language"]): RunRequest => ({ language, source: "x", tests: [] });
const fake = () => ({ run: vi.fn(() => Promise.resolve({ compiled: true as const, tests: [] })) }) satisfies CodeRunner;

describe("where a web project is judged", () => {
  it("goes to the web judge, and every program to the code runner", async () => {
    const [code, web] = [fake(), fake()];
    const both = new WebRoutedRunner(code, web);
    await both.run(request("web"));
    await both.run(request("python"));
    expect(web.run.mock.calls).toEqual([[request("web")]]);
    expect(code.run.mock.calls).toEqual([[request("python")]]);
    await expect(new WebRoutedRunner(code, undefined).run(request("web"))).rejects.toThrow("WEB_RUNNER_URL");
  });

  it("changes nothing until WEB_RUNNER_URL is set", () => {
    const env = { RUNNER_URL: "http://r", RUNNER_TOKEN: "t" };
    expect(runnerFromEnv(env)).toBeInstanceOf(HttpCodeRunner);
    expect(webRunnerFromEnv({ ...env, WEB_RUNNER_URL: "" })).toBeUndefined();
    expect(runnerFromEnv({ ...env, WEB_RUNNER_URL: "http://w" })).toBeInstanceOf(WebRoutedRunner);
    expect(contentRunnerFromEnv({ ...env, CONTENT_RUNNER_URL: "http://c", WEB_RUNNER_URL: "http://w" })).toBeInstanceOf(WebRoutedRunner);
    expect(() => webRunnerFromEnv({ WEB_RUNNER_URL: "http://w" })).toThrow("WEB_RUNNER_TOKEN");
  });

  it("is refused by the code runner, and a web judge refuses a program", async () => {
    await expect(execute(request("web"), { workRoot: "/tmp", slot: null })).rejects.toThrow("web judge");
    const token = "t".repeat(32);
    const post = async (languages: readonly [string, ...string[]] | undefined, language: RunRequest["language"]) =>
      (await buildRunnerServer({ token, workRoot: "/tmp", slots: [], run: fake().run, ...(languages === undefined ? {} : { languages }) }).inject({ method: "POST", url: "/run", headers: { authorization: `Bearer ${token}` }, payload: request(language) })).statusCode;
    expect([await post(undefined, "web"), await post(undefined, "python"), await post(["web"], "web"), await post(["web"], "python")]).toEqual([400, 200, 200, 400]);
  });

  it("sends a Next.js site to its own judges alone, the least busy first, and says so when there are none", async () => {
    const next = { language: "web", source: JSON.stringify({ files: {}, run: { runs: "next" } }), tests: [] } as unknown as Parameters<CodeRunner["run"]>[0];
    const went: string[] = [];
    const ends: (() => void)[] = [];
    const judge = (name: string): CodeRunner => ({ run: () => (went.push(name), new Promise((resolve) => ends.push(() => resolve({ compiled: true, tests: [] })))) });
    const web: CodeRunner = { run: () => Promise.reject(new Error("the web judge was asked")) };
    await expect(new WebRoutedRunner(web, web).run(next)).rejects.toThrow("NEXT_RUNNER_URLS");
    const routed = new WebRoutedRunner(undefined, web, new LeastBusyRunner([judge("a"), judge("b")]));
    const all = [routed.run(next), routed.run(next)];
    ends[0]!();
    await all[0];
    all.push(routed.run(next));
    expect(went).toEqual(["a", "b", "a"]);
    for (const end of ends) end();
    await Promise.all(all);
    expect(nextRunnerFromEnv({ NEXT_RUNNER_URLS: "" })).toBeUndefined();
    expect(() => nextRunnerFromEnv({ NEXT_RUNNER_URLS: "http://n", RUNNER_TOKEN: "t" })).toThrow("NEXT_RUNNER_TOKEN");
  });
});
