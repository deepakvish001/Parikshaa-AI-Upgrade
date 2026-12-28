import { describe, expect, it } from "vitest";
import { jsonAt, readServerCheck, runServerCheck, serverCheckProblems, type ServerAnswer, type ServerCheck, type ServerHost, type ServerStep, type SentRequest } from "./server-checks.js";

const title = { en: "A check", hg: "Ek jaanch" };
const check = (steps: readonly ServerStep[], more: Partial<ServerCheck> = {}): ServerCheck => ({ title, steps, ...more });
const answer = (status: number, body: unknown = "", headers: Record<string, string | string[]> = {}): ServerAnswer => ({ status, headers: Object.entries(headers).flatMap(([k, v]) => [v].flat().map((one) => [k, one] as const)), body: typeof body === "string" ? body : JSON.stringify(body), ms: 1 });

function host(answers: (r: SentRequest) => ServerAnswer, more: Partial<ServerHost> = {}): ServerHost & { sent: SentRequest[] } {
  const sent: SentRequest[] = [];
  return { sent, ask: async (rs) => rs.map((r) => (sent.push(r), answers(r))), restart: async () => "up", run: async () => ({ code: 0, output: "" }), log: async () => "", running: async () => true, file: async () => null, sleep: async () => undefined, ...more };
}
const said = async (steps: readonly ServerStep[], h: ServerHost, more: Partial<ServerCheck> = {}): Promise<string> => {
  const c = check(steps, more);
  expect(serverCheckProblems(c)).toEqual([]);
  const out = await runServerCheck(c, h);
  return out.ok ? "passed" : `${out.step}: ${out.message!.en}`;
};
const get = (path = "/"): ServerStep => ({ do: "request", method: "GET", path });

describe("reading a server check", () => {
  it.each<[string, unknown, RegExp]>([
    ["no steps", [], /steps: 1 to/],
    ["nothing expected", [get()], /nothing is expected/],
    ["an unknown step", [{ do: "shell", run: "ls" }], /by a name the checks know/],
    ["an answer before a request", [{ expect: "status", is: 200 }], /no request before it/],
    ["a name not saved", [get("/{{id}}"), { expect: "status", is: 200 }], /\{\{id\}\} has not been saved/],
    ["a space in a path", [get("/a b"), { expect: "status", is: 200 }], /path/],
    ["a header with a line in it", [{ do: "request", method: "GET", path: "/", headers: { a: "b\r\nc: d" } }, { expect: "status", is: 200 }], /headers/],
    ["two bodies", [{ do: "request", method: "POST", path: "/", json: 1, body: "1" }, { expect: "status", is: 200 }], /one of json/],
    ["a server and a run", [get(), { do: "run" }, { expect: "exit", is: 0 }], /either runs the program/],
    ["a file outside", [{ do: "run" }, { expect: "file", file: "../secret.txt", has: "x" }], /file: a file's name/],
    ["nth past the end", [get(), { expect: "status", is: 200, nth: 1 }], /nth/],
  ])("refuses %s", (_name, steps, why) => {
    expect(serverCheckProblems({ title, steps }).join("; ")).toMatch(why);
    expect(readServerCheck(JSON.stringify({ title, steps }))).toBeNull();
  });
  it("lets no check change how Node runs", () => {
    for (const name of ["NODE_OPTIONS", "PATH", "PORT", "lower"]) expect(serverCheckProblems({ title, env: { [name]: "x" }, steps: [get(), { expect: "running" }] }).join()).toMatch(/env/);
    expect(serverCheckProblems({ title, env: { JWT_SECRET: "x" }, steps: [get(), { expect: "running" }] })).toEqual([]);
  });
});

describe("running one", () => {
  it("keeps what it saves, as a value and in a path", async () => {
    const h = host((r) => (r.method === "POST" ? answer(201, { id: 7, tag: "a/b" }, { Location: "/x/7" }) : answer(200, { id: 7, path: r.path })));
    expect(
      await said(
        [
          { do: "request", method: "POST", path: "/x", json: { n: 1 }, save: { id: "$.id", tag: "$.tag", at: "header:location" } },
          { do: "request", method: "GET", path: "/x/{{id}}?tag={{tag}}", headers: { "X-At": "{{at}}" } },
          { expect: "json", is: { path: "/x/7?tag=a%2Fb", id: "{{id}}" } },
        ],
        h,
      ),
    ).toBe("passed");
    expect(h.sent[0]!.headers).toContainEqual(["Content-Length", "7"]);
    expect(h.sent[1]!.headers).toContainEqual(["X-At", "/x/7"]);
  });
  it("sends no line break that an answer slipped into a header", async () => {
    const h = host((r) => answer(200, r.path === "/" ? { t: "a\r\nX-Evil: 1" } : {}));
    await said([{ do: "request", method: "GET", path: "/", save: { t: "$.t" } }, { do: "request", method: "GET", path: "/b", headers: { Authorization: "Bearer {{t}}" } }, { expect: "status", is: 200 }], h);
    expect(h.sent[1]!.headers.at(-1)).toEqual(["Authorization", "Bearer aX-Evil: 1"]);
  });
  it("reads JSON by its meaning: any order of keys, parts, lists", async () => {
    const body = { b: 2, a: [{ n: "chai", p: 10 }, { n: "samosa", p: 15, at: "2026-12-28T10:00:00.000Z" }], none: null };
    const holds = (step: object) => said([get(), { expect: "json", ...step } as ServerStep], host(() => answer(200, body)));
    expect(await holds({ is: { none: null, a: body.a, b: 2 } })).toBe("passed");
    expect(await holds({ at: "$.a[*].n", is: ["chai", "samosa"] })).toBe("passed");
    expect(await holds({ at: "$.a[-1]", has: { p: 15 } })).toBe("passed");
    expect(await holds({ at: "$.a", has: { n: "chai" } })).toBe("passed");
    expect(await holds({ at: "$.a", count: 2 })).toBe("passed");
    expect(await holds({ at: "$.a[1].at", type: "date" })).toBe("passed");
    expect(await holds({ at: "$.none", type: "null" })).toBe("passed");
    expect(await holds({ at: "$.password", absent: true })).toBe("passed");
    expect(await holds({ at: "$.a[*].n", is: ["samosa", "chai"] })).toBe('1: GET /, $.a[*].n: expected ["samosa","chai"], got ["chai","samosa"].');
    expect(await holds({ at: "$.b", is: "2" })).toBe('1: GET /, $.b: expected "2", got 2.');
    expect(await holds({ at: "$.c", is: 1 })).toMatch(/\$\.c is not in the answer/);
    expect(await holds({ at: "$.a", absent: true })).toMatch(/should not be there/);
    expect(await said([get(), { expect: "json", is: 1 }], host(() => answer(200, "<h1>")))).toMatch(/is not JSON: "<h1>"/);
  });
  it("takes nothing a page could inherit for a key", () => {
    expect(jsonAt({}, "$.constructor")).toBeUndefined();
    expect(jsonAt(JSON.parse('{"__proto__": {"a": 1}}'), "$.a")).toBeUndefined();
  });
  it("carries cookies as a browser does, when it is asked to", async () => {
    const steps: ServerStep[] = [get("/in"), get("/a"), get("/admin/x"), get("/out"), get("/a"), { expect: "status", is: 200 }];
    const answers = (r: SentRequest) => answer(200, "", r.path === "/in" ? { "set-cookie": ["sid=s1; HttpOnly; Path=/", "adm=1; Path=/admin"] } : r.path === "/out" ? { "Set-Cookie": "sid=; Max-Age=0" } : {});
    const cookies = (h: { sent: SentRequest[] }) => h.sent.map((r) => r.headers.find(([k]) => k === "Cookie")?.[1] ?? "");
    const [with_, without] = [host(answers), host(answers)];
    await said(steps, with_, { cookies: true });
    await said(steps, without);
    expect(cookies(with_)).toEqual(["", "sid=s1", "sid=s1; adm=1", "sid=s1", ""]);
    expect(cookies(without)).toEqual(["", "", "", "", ""]);
  });
  it("takes the statuses of requests sent together in any order", async () => {
    let n = 0;
    const h = () => host(() => answer(n++ % 2 === 0 ? 409 : 201));
    const steps = (are: number[]): ServerStep[] => [{ do: "together", requests: [{ method: "POST", path: "/seat" }, { method: "POST", path: "/seat" }] }, { expect: "statuses", are }];
    expect(await said(steps([201, 409]), h())).toBe("passed");
    expect(await said(steps([201, 201]), h())).toBe("1: The statuses, in any order: expected 201, 201, got 201, 409.");
  });
  it("says what became of a request without an answer, and of the program", async () => {
    expect(await said([get("/slow"), { expect: "status", is: 200 }], host(() => ({ error: "late" })))).toMatch(/^0: GET \/slow: no whole answer/);
    expect(await said([get(), { expect: "running" }], host(() => answer(200), { running: async () => false }))).toMatch(/The program has stopped/);
    expect(await said([{ do: "restart" }, get(), { expect: "status", is: 200 }], host(() => answer(200), { restart: async () => ({ code: 1 }) }))).toMatch(/ended by itself \(exit code 1\)/);
  });
  it("says a step's own words for what was expected, and never for a program that broke", async () => {
    const say = { en: "Only the owner may do this.", hg: "Sirf owner." };
    expect(await said([get(), { expect: "status", is: 403, say }], host(() => answer(200)))).toBe("1: Only the owner may do this.");
    expect(await said([{ ...get(), say } as ServerStep, { expect: "status", is: 403 }], host(() => ({ error: "refused" })))).toMatch(/nothing listens/);
  });
  it("reads a program run to its end", async () => {
    const h = host(() => answer(200), { run: async (args, stdin) => ({ code: 2, output: `${args.join()} ${stdin}  \r\n\n` }), file: async (p) => (p === "out.json" ? '{"b":1,"a":2}' : null) });
    expect(await said([{ do: "run", args: ["x"], stdin: "in" }, { expect: "output", is: "x in" }, { expect: "exit", is: 2 }, { expect: "file", file: "out.json", json: { a: 2, b: 1 } }, { expect: "file", file: "tmp.txt", absent: true }], h)).toBe("passed");
    expect(await said([{ do: "run" }, { expect: "exit", is: 0 }], h)).toBe("1: The exit code: expected 0, got 2.");
  });
});
