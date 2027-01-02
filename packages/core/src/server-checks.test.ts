import { describe, expect, it } from "vitest";
import { holdsJson, readPlace, runServerCheck, sameJson, serverCheckProblems, valueAt, type ServerAnswer, type ServerCheck, type ServerHost, type ServerSent, type ServerStep } from "./server-checks.js";
import { decodeRun, encodeProject, serverRunProblems } from "./server-project.js";
import { webSetupProblems } from "./web-project.js";

const title = { en: "A check", hg: "Ek check" };
const check = (steps: readonly unknown[], more: object = {}) => ({ title, steps, ...more });
const problems = (steps: readonly unknown[], more: object = {}, runs: "server" | "program" = "server", seed = false) => serverCheckProblems(check(steps, more), runs, seed);
const get = { do: "request", path: "/" };
const status = { expect: "status", is: 200 };

/** A host whose server is a function; it keeps what it was sent. */
function host(answer: (r: ServerSent, n: number) => Partial<ServerAnswer>, more: Partial<ServerHost> = {}): ServerHost & { readonly sent: ServerSent[] } {
  const sent: ServerSent[] = [];
  return {
    sent,
    send: (rs) => Promise.resolve(rs.map((r) => ({ status: 200, headers: [], body: "", ...answer(r, sent.push(r)) }))),
    restart: () => Promise.resolve(null),
    run: (args, stdin) => Promise.resolve({ stdout: `${args.join(",")};${stdin}`, stderr: "", exit: 0 }),
    log: () => "",
    ended: () => null,
    file: () => Promise.resolve(null),
    find: () => Promise.resolve([]),
    sleep: () => Promise.resolve(),
    ...more,
  };
}
const run = (steps: readonly unknown[], h: ServerHost, more: object = {}) => runServerCheck(check(steps, more) as ServerCheck, h, {}, 0);
const json = (v: unknown) => ({ body: JSON.stringify(v) });

describe("reading a server's check", () => {
  it("takes every step the guide shows", () => {
    expect(problems([{ ...get, method: "POST", json: { a: 1 }, headers: { "X-A": "1" }, save: { id: "$.id", at: "header:location", all: "body" } }, status, { expect: "header", name: "location", is: "/x/{{id}}" }, { expect: "json", at: "$.a[0]", is: null }, { do: "together", requests: [{ path: "/" }, { path: "/{{id}}" }] }, { expect: "status", is: 201, times: 1 }, { expect: "body", of: 1, has: "x" }, { do: "restart" }, { expect: "log", lacks: "x" }, { expect: "running" }], { cookies: true, env: { A: "1" }, files: { "a.txt": "x" } })).toEqual([]);
    expect(problems([{ do: "run", args: ["a"], stdin: "b" }, { expect: "output", is: "" }, { expect: "exit", not: 0 }, { expect: "file", path: "a.json", at: "$.b", count: 2 }], {}, "program")).toEqual([]);
    expect(problems([get, { expect: "db", in: "orders", find: { n: 2 }, count: 1 }], { seed: { orders: [] } }, "server", true)).toEqual([]);
  });

  it("takes the steps of a page beside a request's", () => {
    expect(problems([{ do: "open", path: "/orders" }, { do: "type", on: { label: "Item" }, text: "chai" }, { do: "click", on: { role: "button" } }, { expect: "count", on: { css: "li" }, is: 1 }, { ...get, save: { n: "$[0].n" } }, { do: "restart" }, { do: "open", path: "/orders/{{n}}" }, { expect: "address", is: "/orders/{{n}}" }, { expect: "noErrors" }], { width: 390, path: "/orders" })).toEqual([]);
  });

  it.each<[string, readonly unknown[], object?, ("server" | "program")?]>([
    ["nothing is expected", [get]],
    ["no request before it", [status]],
    ["no run before it", [{ expect: "exit", is: 0 }], {}, "program"],
    ["is not for a problem that runs a program", [get, status], {}, "program"],
    ["is not for a problem that runs a server", [{ do: "run" }, status]],
    ["nothing was saved under this name", [{ do: "request", path: "/{{id}}" }, status]],
    ["one of json, form and body", [{ ...get, json: 1, body: "x" }, status]],
    ["starts with /", [{ do: "request", path: "orders" }, status]],
    ["is not a header's name", [{ ...get, headers: { "a b": "x" } }, status]],
    ["at: a place", [get, { expect: "json", at: "items", is: 1 }]],
    ["needs is or", [get, { expect: "json", at: "$.a" }]],
    ["times: of all the answers", [get, { expect: "status", is: 200, times: 1 }]],
    ["of: the place of a request", [{ do: "together", requests: [{ path: "/" }, { path: "/" }] }, { expect: "status", is: 200, of: 2 }]],
    ["no width", [get, { ...status, width: 3 }]],
    ["width: not a field", [{ do: "run" }, { expect: "exit", is: 0 }], { width: 300 }, "program"],
    ["for a check that looks at a page", [get, status], { width: 300 }],
    ["is not for", [{ do: "run" }, { do: "restart" }, { expect: "exit", is: 0 }], {}, "program"],
    ["one of do or expect", [{ do: "run" }, { do: "click", on: { css: "p" } }, { expect: "exit", is: 0 }], {}, "program"],
    ["step 2: click has no at", [get, { do: "click", on: { css: "p" }, at: 1 }, status]],
    ["do open: a path", [{ do: "open", path: "https://a.in" }, { expect: "fits" }]],
    ["nothing was saved under this name", [{ do: "open", path: "/{{id}}" }, { expect: "fits" }]],
    ["the judge's own", [get, status], { env: { PORT: "1" } }],
    ["there is no database", [get, { expect: "db", in: "a", count: 1 }]],
    ["at goes", [{ do: "run" }, { expect: "file", path: "a.txt", is: "x", count: 1 }], {}, "program"].map((v) => (v === "at goes" ? "count goes with at" : v)) as [string, unknown[], object, "program"],
  ])("refuses: %s", (words, steps, more = {}, runs = "server") => {
    expect(problems(steps, more, runs).join("; ")).toContain(words);
  });

  it("reads places in JSON, and nothing an object inherits", () => {
    const v = { list: [{ n: 1 }, { n: 2 }, {}], "odd name": 3, nothing: null };
    expect(valueAt(v, "$.list[*].n")).toEqual([1, 2, undefined]);
    expect(valueAt(v, "$.list[-1]")).toEqual({});
    expect(valueAt(v, '$["odd name"]')).toBe(3);
    expect(valueAt(v, "$.nothing")).toBeNull();
    expect(valueAt(v, "$.constructor")).toBeUndefined();
    expect(valueAt(JSON.parse('{"__proto__": {"a": 1}}'), "$.a")).toBeUndefined();
    for (const bad of ["a", "$a", "$.", "$[x]", "$..a", '$["a]']) expect(readPlace(bad)).toBeNull();
  });

  it("compares by value, whatever the order of fields", () => {
    expect(sameJson({ a: 1, b: [1, { c: null }] }, { b: [1, { c: null }], a: 1 })).toBe(true);
    expect(sameJson([1, 2], [2, 1])).toBe(false);
    expect(sameJson("2", 2)).toBe(false);
    expect(holdsJson([{ a: 1, b: 2 }], { a: 1 })).toBe(true);
    expect(holdsJson({ a: { b: 1, c: 2 } }, { a: { b: 1 } })).toBe(true);
    expect(holdsJson({ password: "x" }, "password")).toBe(true);
    expect(holdsJson(["a", "b", "c"], ["c", "a"])).toBe(true);
    expect(holdsJson("chai", "ha")).toBe(true);
    expect(holdsJson(12, "1")).toBe(false);
  });
});

describe("doing a server's check", () => {
  it("keeps what an answer gave, as a value and inside a text", async () => {
    const h = host((_r, n) => (n === 1 ? json({ id: 7, token: "abc" }) : json({ id: 7, by: "7" })));
    const made = await run([{ ...get, save: { id: "$.id", token: "$.token" } }, { do: "request", method: "PUT", path: "/o/{{id}}?q=चाय", headers: { Authorization: "Bearer {{token}}" }, json: { id: "{{id}}", note: "no {{id}}" } }, { expect: "json", at: "$.id", is: "{{id}}" }], h);
    expect(made.ok).toBe(true);
    expect(h.sent[1]).toEqual({ method: "PUT", path: "/o/7?q=%E0%A4%9A%E0%A4%BE%E0%A4%AF", headers: [["authorization", "Bearer abc"], ["content-type", "application/json"]], body: '{"id":7,"note":"no 7"}' });
    expect(made.seen).toHaveLength(2);
  });

  it("never hands the host a word of what is expected", async () => {
    const h = host(() => json({ a: 1 }));
    await run([get, { expect: "json", at: "$.a", is: "a-secret-wish", say: { en: "secret", hg: "secret" } }], h);
    expect(JSON.stringify(h.sent)).not.toContain("secret");
  });

  it("holds cookies only when told to, and forgets those that end", async () => {
    const set = (r: ServerSent): Partial<ServerAnswer> => (r.path === "/in" ? { headers: [["set-cookie", "s=1; Path=/; HttpOnly"], ["set-cookie", "own=2; Path=/a"]] } : r.path === "/out" ? { headers: [["set-cookie", "s=; Max-Age=0; Path=/"]] } : {});
    const steps = ["/in", "/b", "/a/x", "/out", "/b"].map((path): ServerStep => ({ do: "request", path }));
    const cookie = (h: { readonly sent: ServerSent[] }) => h.sent.map((r) => r.headers.find(([n]) => n === "cookie")?.[1] ?? "");
    const [kept, not] = [host(set), host(set)];
    await run(steps, kept, { cookies: true });
    await run(steps, not);
    expect(cookie(kept)).toEqual(["", "s=1", "own=2; s=1", "s=1", ""]);
    expect(cookie(not)).toEqual(["", "", "", "", ""]);
  });

  it("holds every answer of a together, one of them, or so many", async () => {
    const both = { do: "together", requests: [{ path: "/1" }, { path: "/2" }] };
    const h = () => host((r) => ({ status: r.path === "/1" ? 201 : 409 }));
    expect((await run([both, { expect: "status", is: 201, times: 1 }, { expect: "status", of: 1, is: 409 }], h())).ok).toBe(true);
    expect((await run([both, { expect: "status", is: 201 }], h())).message?.en).toContain("/2 status: expected 201, got 409");
    expect((await run([both, { expect: "status", is: 201, times: 2 }], h())).message?.en).toContain("1 did (201, 409)");
  });

  it("says what went wrong: a silent server, one that stopped, a value that is not there", async () => {
    const silent = host(() => ({}), { send: () => Promise.resolve([{ failed: "slow", detail: "" }]) });
    expect((await run([get, status], silent)).message?.en).toContain("no answer in 5 seconds");
    const dead = host(() => ({}), { send: () => Promise.resolve([{ failed: "closed", detail: "" }]), ended: () => ({ exit: 1 }) });
    expect((await run([get, status], dead)).message?.en).toContain("The server stopped (exit code 1)");
    expect((await run([{ ...get, save: { id: "$.id" } }, status], host(() => ({ body: "<h1>" })))).message?.en).toContain("without $.id");
    expect((await run([get, { expect: "json", at: "$.a", type: "string" }], host(() => json({})))).message?.en).toBe("GET / $.a is not there.");
    expect((await run([get, { expect: "json", is: 1 }], host(() => ({ body: "Hi" })))).message?.en).toContain("did not answer with JSON");
  });

  it("names the first thing that differs, not two long values", async () => {
    const said = async (step: object, answer: Partial<ServerAnswer>) => (await run([get, step], host(() => answer))).message?.en;
    const want = { name: "Asha", marks: [{ id: 1, got: 40 }, { id: 2, got: 35 }], "roll no": 7 };
    const is = { expect: "json", is: want };
    expect(await said(is, json({ ...want, marks: [] }))).toBe("GET / $.marks: expected 2 elements, got 0 elements.");
    expect(await said(is, json({ "roll no": 7, marks: [{ got: 40, id: 1 }, { got: 36, id: 2 }], name: "Asha" }))).toBe("GET / $.marks[1].got: expected 35, got 36.");
    expect(await said(is, json({ name: "Asha", marks: want.marks }))).toBe('GET / $["roll no"] is not there.');
    expect(await said(is, json({ ...want, pin: 1 }))).toBe("GET / $.pin should not be there; it is 1.");
    expect(await said({ expect: "body", is: "a\nb\nc" }, { body: "a\nb" })).toBe('GET / body, line 3: expected "c", got nothing.');
    expect(await said({ expect: "body", is: "a\nb" }, { body: "a\nx\nc" })).toBe('GET / body, line 2: expected "b", got "x".');
    expect(await said({ expect: "body", is: "a" }, { body: "a\nb" })).toBe('GET / body, line 2: nothing more should come, got "b".');
    expect(await said({ expect: "body", is: "a" }, { body: "b" })).toBe('GET / body: expected "a", got "b".');
    const page = '<!DOCTYPE html>\n<html lang="en"><head><title>Error</title></head><body><pre>Cannot GET /heats/&quot;h3&quot;<br> &nbsp; at x</pre></body></html>';
    expect(await said({ expect: "json", at: "$.a", is: 1 }, { body: page })).toBe('GET / answered with a web page, not JSON: "Cannot GET /heats/\\"h3\\"".');
  });

  it("reads each kind of expectation", async () => {
    const h = host(() => ({ ...json({ n: 3, list: [3, 1], s: "x" }), headers: [["content-type", "Application/JSON; charset=utf-8"]] }), { log: () => "a\nab\n", file: (p) => Promise.resolve(p === "b.json" ? '{"days":3}' : null) });
    const good = [{ expect: "header", name: "Content-Type", has: "application/json" }, { expect: "header", name: "x", absent: true }, { expect: "json", at: "$.n", min: 3, max: 3, type: "integer", not: 4 }, { expect: "json", at: "$.list", is: [1, 3], anyOrder: true, count: 2 }, { expect: "json", lacks: "password" }, { expect: "log", has: "a", times: 2 }, { expect: "file", path: "b.json", at: "$.days", is: 3 }, { expect: "file", path: "c.txt", absent: true }, { expect: "running" }];
    for (const step of good) expect(await run([get, step], h)).toMatchObject({ ok: true });
    const wrong = [{ expect: "header", name: "x", is: "y" }, { expect: "json", at: "$.n", min: 4 }, { expect: "json", at: "$.list", is: [1, 3] }, { expect: "json", has: "password" }, { expect: "json", at: "$.s", absent: true }, { expect: "log", lacks: "ab" }, { expect: "file", path: "c.txt", has: "x" }];
    for (const step of wrong) expect(await run([get, step], h)).toMatchObject({ ok: false, step: 1 });
  });

  it("saves a cookie's value alone, and holds a header to one of several and an object to its fields", async () => {
    const h = host((_r, n) => ({ ...json({ id: 1, name: "a" }), headers: [["set-cookie", "a=1"], ["set-cookie", "sid=; Path=/a; Expires=Thu, 01 Jan 1970 00:00:00 GMT"], ["set-cookie", "sid=s3cret; Path=/; HttpOnly"], ["x-n", String(n)]] }));
    const first = { ...get, save: { sid: "cookie:sid" } };
    expect((await run([first, { expect: "header", name: "x-n", oneOf: ["0", "1"] }, { expect: "json", fields: ["name", "id"] }, { expect: "body", lacks: "{{sid}}" }], h)).message).toBeUndefined();
    expect((await run([first, { expect: "json", fields: ["id"] }], h)).message?.en).toContain("expected the fields id, got id, name");
    expect((await run([first, { do: "request", path: "/{{sid}}" }, { expect: "header", name: "x-n", oneOf: ["0"] }], h)).ok).toBe(false);
    expect(h.sent.at(-1)!.path).toBe("/s3cret");
  });

  it("runs a program, and does not mind the spaces at the ends of its lines", async () => {
    const h = host(() => ({}), { run: () => Promise.resolve({ stdout: "a  \r\nb\n\n", stderr: "", exit: null }) });
    expect((await run([{ do: "run" }, { expect: "output", is: "a\nb" }, { expect: "output", from: "stderr", is: "" }], h)).ok).toBe(true);
    expect((await run([{ do: "run" }, { expect: "exit", is: 0 }], h)).message?.en).toContain("got a crash");
  });

  it("reads an answer of 1 MB in a moment, whatever it is made of", { timeout: 5_000 }, async () => {
    const MB = 1_000_000;
    const said = async (step: object, body: string) => (await run([get, step], host(() => ({ body })))).message?.en;
    const is = { expect: "body", is: "a" };
    expect(await said(is, `${" ".repeat(MB)}x`)).toContain('GET / body: expected "a", got');
    expect(await said(is, `${"\n".repeat(MB)}x`)).toContain("line 1");
    expect(await said(is, `a${" ".repeat(MB)}${"\n".repeat(MB)}`)).toBeUndefined();
    const json = { expect: "json", is: 1 };
    expect(await said(json, `<html><pre>${"<".repeat(MB)}</pre>`)).toContain("a web page, not JSON");
    expect(await said(json, `<html>${"<pre>".repeat(MB / 5)}`)).toBe("GET / answered with a web page, not JSON.");
    expect(await said(json, `<html>${"<pre>".repeat(MB / 5)}<title>Oops</title>`)).toBe('GET / answered with a web page, not JSON: "Oops".');
  });

  it("puts a saved value of any size in once, and refuses a step that would grow past 1 MB", async () => {
    const big = "é".repeat(700_000);
    const h = () => host((_r, n) => (n === 1 ? { body: big } : json({})));
    const save = { ...get, save: { x: "body" } };
    const once = h();
    expect((await run([save, { do: "request", method: "POST", path: "/", body: "{{x}}" }, status], once)).ok).toBe(true);
    expect(once.sent[1]!.body).toBe(big);
    for (const step of [{ body: "{{x}}{{x}}" }, { json: ["{{x}}", "{{x}}"] }, { form: { a: "{{x}}", b: "{{x}}" } }, { headers: { a: "{{x}}{{x}}" } }]) {
      const many = h();
      const made = await run([save, { do: "request", method: "POST", path: "/", ...step }, status], many);
      expect(made).toMatchObject({ ok: false, step: 1, message: { en: expect.stringContaining("over 1 MB") } });
      expect(many.sent).toHaveLength(1);
    }
  });

  it("keeps the start of a long answer to show, not the whole of every one", async () => {
    const made = await run([get, { expect: "body", has: "the end" }], host(() => ({ body: `start${"x".repeat(900_000)}the end` })));
    expect(made.ok).toBe(true);
    const [first] = made.seen as readonly { readonly answer?: ServerAnswer }[];
    expect(first!.answer!.body.length).toBe(20_000);
    expect(first!.answer!.body).toMatch(/^startx/);
  });
});

describe("a setup that runs", () => {
  const good = { runs: "server", entry: "server.js", start: "node --no-warnings server.js", packages: ["express"], allowNew: false, files: [{ path: "server.js", content: "" }] };
  it("is read beside a page's, and says what is wrong", () => {
    expect(webSetupProblems(good)).toEqual([]);
    const wrong = (more: object) => webSetupProblems({ ...good, ...more }).join("; ");
    expect(wrong({ start: "sh -c x server.js" })).toContain("start:");
    expect(wrong({ start: "node other.js" })).toContain("start:");
    expect(wrong({ start: undefined })).toContain("start:");
    expect(wrong({ packages: ["lodash"] })).toContain("packages:");
    expect(wrong({ runs: "page" })).toContain("runs:");
    expect(wrong({ entry: "a.js" })).toContain("entry:");
    expect(wrong({ env: { NODE_OPTIONS: "x" } })).toContain("the judge's own");
    expect(wrong({ seed: { a: [{}] } })).toContain("needs the package mongodb");
    expect(wrong({ files: [...good.files, { path: "a.ts", content: "" }] })).toContain("a.ts");
    for (const path of ["src/routes/orders.js", "Dockerfile", ".dockerignore", ".gitignore", ".env.example", "README.md", ".github/workflows/ci.yml", "data/orders.csv", "docker-compose.yml", "package.json", "public/js/app.js"]) expect(wrong({ files: [...good.files, { path, content: "" }] }), path).toBe("");
    for (const path of ["node_modules/x.js", "a/b/c/d/e.js", "../a.js", ".env", "a//b.js", "/a.js", "src/Dockerfile/a.js", ".github"]) expect(wrong({ files: [...good.files, { path, content: "" }] }), path).not.toBe("");
    expect(wrong({ files: [...good.files, { path: "a.js/b.js", content: "" }] })).not.toBe("");
    expect(serverRunProblems(good, "server.js", ["server.js"])).toEqual([]);
  });
  it("travels with the files, and a page's project has none", () => {
    const about = { runs: "server", start: "node server.js", packages: [] } as const;
    expect(decodeRun(encodeProject({ "server.js": "" }, about))).toEqual(about);
    expect(decodeRun(encodeProject({ "index.html": "" }, null))).toBeNull();
  });
});
