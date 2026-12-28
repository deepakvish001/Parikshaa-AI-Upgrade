import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, expect, it } from "vitest";
import { encodeProject, type ServerRun, type ServerStep, type WebFiles } from "@parikshaa/core";
import { webJudge } from "../judge.js";
import { localStage } from "./stage.js";

/** The run of a server and of a program without the sandbox, as a writer's check-cli does it; the sandbox has tests of its own (sandbox.test.ts). */
let workRoot = "";
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "webserver-"))));
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const EXPRESS: ServerRun = { runs: "server", start: "node server.js", packages: ["express", "zod", "jsonwebtoken", "cookie-parser", "mongodb"] };
const judge = async (files: WebFiles, run: ServerRun, ...checks: (readonly ServerStep[])[]) => {
  const tests = checks.map((steps, i) => ({ id: `c${i}`, input: JSON.stringify({ title: { en: "c", hg: "c" }, steps }), expected: "" }));
  const result = await webJudge(() => "/none", () => localStage(workRoot))({ language: "web", source: encodeProject(files, run), tests }, { workRoot, slot: null });
  return result.compiled ? result.tests.map((t) => ({ status: t.status, ...(JSON.parse(t.stdout || "{}") as { message?: { en: string }; log: string; seen: unknown[] }) })) : [];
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

it("says why a server did not come up", async () => {
  const ok: ServerStep[] = [{ do: "request", path: "/" }, { expect: "status", is: 200 }];
  const [missing] = await judge({ "server.js": 'import _ from "lodash";' }, EXPRESS, ok);
  expect(missing?.message?.en).toContain("There is no package lodash here");
  const [broken] = await judge({ "server.js": "const = 1;" }, EXPRESS, ok);
  expect(broken?.message?.en).toContain("stopped before it was ready: SyntaxError");
}, 30_000);

it("runs a program with its words and input, more than once on the same files", async () => {
  const program = 'const fs = require("node:fs"); fs.appendFileSync("n.txt", "x"); process.stdout.write(process.argv.slice(2).join("|") + fs.readFileSync(0, "utf8")); process.exitCode = 4;';
  const [t] = await judge({ "main.js": program }, { runs: "program", start: "node main.js", packages: [] }, [{ do: "run", args: ["a b", "c"], stdin: "in" }, { expect: "output", is: "a b|cin" }, { expect: "exit", is: 4 }, { do: "run" }, { expect: "file", path: "n.txt", is: "xx" }]);
  expect(t?.status).toBe("passed");
}, 30_000);

it("refuses a server where servers are off", async () => {
  await expect(webJudge(() => "/none")({ language: "web", source: encodeProject({ "server.js": "" }, EXPRESS), tests: [] }, { workRoot, slot: null })).rejects.toMatchObject({ statusCode: 503 });
});
