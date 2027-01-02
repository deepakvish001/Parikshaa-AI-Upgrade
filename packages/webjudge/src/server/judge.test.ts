import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, expect, it } from "vitest";
import { encodeProject, type ServerRun, type ServerStep, type WebFiles } from "@parikshaa/core";
import { chromiumPath } from "../browser.js";
import { webJudge } from "../judge.js";
import { PAGE, PAGE_RUN, PAGE_STEPS } from "./hostile.js";
import { viewOf } from "./judge.js";
import { localStage, type Database } from "./stage.js";

/** The run of a server and of a program without the sandbox, as a writer's check-cli does it; the sandbox has tests of its own (sandbox.test.ts). */
let workRoot = "";
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "webserver-"))));
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const EXPRESS: ServerRun = { runs: "server", start: "node server.js", packages: ["express", "zod", "jsonwebtoken", "cookie-parser", "mongodb"] };
const judge = async (files: WebFiles, run: ServerRun, ...checks: (readonly ServerStep[])[]) => {
  const tests = checks.map((steps, i) => ({ id: `c${i}`, input: JSON.stringify({ title: { en: "c", hg: "c" }, steps }), expected: "" }));
  const result = await webJudge(chromiumPath, () => localStage(workRoot))({ language: "web", source: encodeProject(files, run), tests }, { workRoot, slot: null });
  return result.compiled ? result.tests.map((t) => ({ status: t.status, ...(JSON.parse(t.stdout || "{}") as { message?: { en: string }; log: string; seen: unknown[]; db?: Record<string, { count: number; docs: unknown[] }> }) })) : [];
};

it("runs Express with the given packages, each check afresh, and shows the requests and the log", async () => {
  const server = `import express from "express"; import { z } from "zod"; import jwt from "jsonwebtoken"; import cookies from "cookie-parser"; import { MongoClient } from "mongodb";
    let n = 0; const app = express(); app.use(express.json(), cookies());
    app.post("/n", (req, res) => { console.log("asked", typeof MongoClient, typeof z.object, typeof jwt.sign); res.status(201).json({ n: ++n, got: req.body.x }); });
    app.listen(process.env.PORT);`;
  const post: ServerStep = { do: "request", method: "POST", path: "/n", json: { x: "y" } };
  const wants: ServerStep[] = [post, { expect: "json", is: { n: 1, got: "y" } }, { expect: "log", has: "asked function function function" }, { do: "restart" }, post, { expect: "json", at: "$.n", is: 1 }];
  const [a, b] = await judge({ "server.js": server }, EXPRESS, wants, wants);
  expect([a?.message, a?.status, b?.status]).toEqual([undefined, "passed", "passed"]);
  expect(a?.seen).toHaveLength(2);
  expect(a?.log).toContain("asked");
  expect(await readdir(workRoot)).toEqual([]);
}, 30_000);

it("never lets a check reach the server of the one before", async () => {
  const slow = 'import { createServer } from "node:http"; const until = Date.now() + 150; while (Date.now() < until); createServer((q, r) => r.end(process.env.PORT + " " + process.pid)).listen(process.env.PORT);';
  const got = await judge({ "server.js": slow }, { ...EXPRESS, packages: [] }, ...Array.from({ length: 12 }, (): ServerStep[] => [{ do: "request", path: "/" }, { expect: "status", is: 200 }]));
  expect(got.map((t) => t.message)).toEqual(Array.from({ length: 12 }, () => undefined));
  expect(new Set(got.map((t) => JSON.stringify((t.seen[0] as { answer: { body: string } }).answer.body))).size).toBe(12);
}, 30_000);

it("sees a file as it is after each deed, and one a server writes late", async () => {
  const server = 'import { createServer } from "node:http"; import fs from "node:fs"; let n = 0; createServer((q, r) => { const now = ++n; r.end("ok"); setTimeout(() => fs.writeFileSync("n.txt", "n" + now), 200); }).listen(process.env.PORT);';
  const ask: ServerStep = { do: "request", path: "/" };
  const file = (is: string): ServerStep => ({ expect: "file", path: "n.txt", is });
  const [t] = await judge({ "server.js": server }, { ...EXPRESS, packages: [] }, [{ expect: "file", path: "n.txt", absent: true }, ask, file("n1"), { expect: "file", path: "n.txt", has: "1" }, ask, file("n2"), { do: "wait", ms: 50 }, file("n2")]);
  expect([t?.message, t?.status]).toEqual([undefined, "passed"]);
}, 30_000);

it("says why a server did not come up", async () => {
  const ok: ServerStep[] = [{ do: "request", path: "/" }, { expect: "status", is: 200 }];
  const [missing] = await judge({ "server.js": 'import _ from "lodash";' }, EXPRESS, ok);
  expect(missing?.message?.en).toContain("There is no package lodash here");
  const [broken] = await judge({ "server.js": "const = 1;" }, EXPRESS, ok);
  expect(broken?.message?.en).toContain("stopped before it was ready: SyntaxError");
}, 30_000);

it("says that a server stopped, and why, when its end is known long after its connections closed", async () => {
  const server = 'import { createServer } from "node:http"; createServer((q, r) => { q.socket.destroy(); setTimeout(() => { console.log("the reason"); process.exit(3); }, 400); }).listen(process.env.PORT);';
  const [t] = await judge({ "server.js": server }, { ...EXPRESS, packages: [] }, [{ do: "request", path: "/" }, { expect: "status", is: 200 }]);
  expect(t?.message?.en).toBe("The server stopped (exit code 3). Its log says why.");
  expect(t?.log).toContain("the reason");
}, 30_000);

it("says which limit ended a server whose answer, without a length, looks whole though it was cut short", async () => {
  // As the sandbox does it: the limit is known at once, the end of the process a while after its connections'.
  const server = 'import { createServer } from "node:net"; createServer((s) => s.once("data", () => { s.end("HTTP/1.0 200 OK\\r\\n\\r\\n"); setTimeout(() => process.exit(137), 400); })).listen(process.env.PORT);';
  const stage = async () => {
    const own = await localStage(workRoot);
    const { spawn } = own;
    return Object.assign(own, { spawn: (...a: Parameters<typeof spawn>) => ({ ...spawn(...a), over: () => "memory" as const }) });
  };
  const tests = [{ id: "c", input: JSON.stringify({ title: { en: "c", hg: "c" }, steps: [{ do: "request", path: "/" }, { expect: "body", is: "ok" }] }), expected: "" }];
  const result = await webJudge(chromiumPath, stage)({ language: "web", source: encodeProject({ "server.js": server }, { ...EXPRESS, packages: [] }), tests }, { workRoot, slot: null });
  expect(result.compiled && result.tests[0]?.stdout).toContain("over 192 MB of memory");
}, 30_000);

it("runs a program with its words and input, more than once on the same files", async () => {
  const program = 'const fs = require("node:fs"); fs.appendFileSync("n.txt", "x"); process.stdout.write(process.argv.slice(2).join("|") + fs.readFileSync(0, "utf8")); process.exitCode = 4;';
  const [t] = await judge({ "main.js": program }, { runs: "program", start: "node main.js", packages: [] }, [{ do: "run", args: ["a b", "c"], stdin: "in" }, { expect: "output", is: "a b|cin" }, { expect: "exit", is: 4 }, { do: "run" }, { expect: "file", path: "n.txt", is: "xx" }]);
  expect(t?.status).toBe("passed");
}, 30_000);

/** Both stages do the same with it: this one, and the sandbox (sandbox.test.ts). */
it("gives a problem its database: the seed afresh for each check, kept over a restart, asked by the judge", async () => {
  const server = `import express from "express"; import { MongoClient } from "mongodb";
    const db = (await new MongoClient(process.env.MONGO_URL).connect()).db(); const app = express(); app.use(express.json());
    app.get("/orders", async (req, res) => res.json(await db.collection("orders").find().sort({ n: 1 }).toArray()));
    app.post("/orders", async (req, res) => { try { await db.collection("orders").insertOne(req.body); res.status(201).end(); } catch (e) { res.status(e.code === 11000 ? 409 : 500).end(); } });
    app.listen(process.env.PORT);`;
  const run: ServerRun = { ...EXPRESS, seed: { orders: { docs: [{ _id: { $oid: "65a000000000000000000001" }, n: 1, item: "chai" }], indexes: [{ key: { n: 1 }, unique: true }] } } };
  const add = (n: number, item: string): ServerStep => ({ do: "request", method: "POST", path: "/orders", json: { n, item } });
  const steps: ServerStep[] = [
    { do: "request", path: "/orders" }, { expect: "json", is: [{ _id: "65a000000000000000000001", n: 1, item: "chai" }] },
    add(2, "a\u2028b"), { expect: "status", is: 201 }, add(1, "poha"), { expect: "status", is: 409 }, { do: "restart" },
    { expect: "db", in: "orders", count: 2 }, { expect: "db", in: "orders", find: { n: 2 }, has: { item: "a\u2028b" } }, { expect: "db", in: "orders", lacks: "password" },
  ];
  const [a, b, wrong] = await judge({ "server.js": server }, run, steps, steps, [{ do: "request", path: "/orders" }, { expect: "db", in: "orders", count: 3 }]);
  expect([a?.message, a?.status, b?.status]).toEqual([undefined, "passed", "passed"]);
  expect(wrong?.message?.en).toBe("orders: expected 3 documents, got 1 documents.");
  // What it held at the end is shown, of a check that failed too.
  expect(wrong?.db).toEqual({ orders: { count: 1, docs: [{ _id: { $oid: "65a000000000000000000001" }, n: 1, item: "chai" }] } });
  expect(a?.db?.["orders"]?.count).toBe(2);
  const many = Array.from({ length: 300 }, (_, i) => ({ _id: i, text: "x".repeat(5_000) }));
  const [big] = await judge({ "server.js": server }, { ...run, seed: { orders: many } }, [{ do: "request", method: "POST", path: "/orders", json: { n: 1 } }, { expect: "status", is: 201 }]);
  expect(big?.db?.["orders"]?.count).toBe(301);
  expect(JSON.stringify(big?.db).length).toBeLessThan(30_100);
}, 30_000);

const chromium = (() => {
  try {
    return chromiumPath();
  } catch {
    return null;
  }
})();
it.skipIf(chromium === null)("looks at the server's pages in a browser, beside its requests and its database", async () => {
  const [a, wrong] = await judge(PAGE, { ...EXPRESS, ...PAGE_RUN }, PAGE_STEPS, [{ do: "open", path: "/" }, { expect: "text", on: { css: "h1" }, is: "Bills" }]);
  expect([a?.message, a?.status]).toEqual([undefined, "passed"]);
  expect(wrong?.message?.en).toContain('expected "Bills", got "Orders"');
}, 30_000);

it("shows of a database a little of each collection, and the count alone of one whose documents are too long", async () => {
  const held: Record<string, unknown[]> = { long: [{ t: "x".repeat(40_000) }, { n: 1 }], many: Array.from({ length: 20 }, (_, n) => ({ n, t: "y".repeat(2_000) })), small: [{ n: 1 }], untold: [{}, {}, {}] };
  const db = (names: readonly string[]): Database => ({
    url: "",
    find: () => Promise.resolve([]),
    command: async (c) => {
      if ("listCollections" in c) return { ok: 1, cursor: { firstBatch: names.map((name) => ({ name })) } };
      if ("count" in c) return { ok: 1, n: held[String(c["count"])]?.length ?? 0 };
      // As the database does when its answer would be over 4 MB.
      return c["find"] === "untold" ? { ok: 0, errmsg: "the answer is over 4 MB" } : { ok: 1, cursor: { firstBatch: [...(held[String(c["find"])] ?? [])] } };
    },
  });
  const view = await viewOf(db(Object.keys(held)));
  expect(view).toMatchObject({ long: { count: 2, docs: [] }, many: { count: 20 }, small: { count: 1, docs: [{ n: 1 }] }, untold: { count: 3, docs: [] } });
  expect(view!["many"]!.docs.length).toBe(10);
  // Names alone may be too long to tell.
  expect(await viewOf(db(["z".repeat(50_000)]))).toBeUndefined();
});

it("refuses a server where servers are off", async () => {
  await expect(webJudge(() => "/none")({ language: "web", source: encodeProject({ "server.js": "" }, EXPRESS), tests: [] }, { workRoot, slot: null })).rejects.toMatchObject({ statusCode: 503 });
});
