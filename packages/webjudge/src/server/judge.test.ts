import { spawnSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { encodeWebFiles, type ServerCheck, type ServerStep, type WebFiles } from "@parikshaa/core";
import type { TestResult } from "@parikshaa/runner";
import { judgeServer, type Shown } from "./judge.js";

const slot = process.getuid?.() === 0 ? { uid: 60000 + (process.pid % 900), gid: 60000 + (process.pid % 900) } : null;
let workRoot = "";
beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "webjudge-server-"));
  if (slot !== null) spawnSync("chmod", ["711", workRoot]);
});
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const check = (steps: readonly ServerStep[], more: Partial<ServerCheck> = {}): ServerCheck => ({ title: { en: "a check", hg: "ek jaanch" }, steps, ...more });
async function judge(files: WebFiles, checks: readonly ServerCheck[]): Promise<readonly (Shown & { status: TestResult["status"] })[]> {
  const result = await judgeServer({ language: "server", source: encodeWebFiles(files), tests: checks.map((c, i) => ({ id: String(i), input: JSON.stringify(c), expected: "" })) }, { workRoot, slot });
  if (!result.compiled) throw new Error(result.compileOutput);
  return result.tests.map((t) => ({ status: t.status, ...(JSON.parse(t.stdout) as Shown) }));
}

const SEATS = `import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const app = express();
app.use(express.json(), cookieParser());
const seats = existsSync("seats.json") ? JSON.parse(readFileSync("seats.json", "utf8")) : {};
app.post("/login", (req, res) => res.cookie("token", jwt.sign({ who: req.body.name }, process.env.JWT_SECRET), { httpOnly: true }).status(204).end());
app.use((req, res, next) => { try { req.who = jwt.verify(req.cookies.token, process.env.JWT_SECRET).who; next(); } catch { res.status(401).json({ error: "log in" }); } });
app.post("/seats/:n", (req, res) => {
  if (seats[req.params.n]) return res.status(409).json({ error: "taken" });
  seats[req.params.n] = req.who;
  writeFileSync("seats.json", JSON.stringify(seats));
  res.status(201).json({ seat: Number(req.params.n), who: req.who });
});
app.get("/seats", (req, res) => { console.log("asked by", req.who); res.json(seats); });
app.get("/crash", () => { setImmediate(() => { throw new Error("no one catches this"); }); });
app.listen(process.env.PORT);
`;
const files = { "server.js": SEATS, "package.json": '{"type":"module"}' };
const login: ServerStep = { do: "request", method: "POST", path: "/login", json: { name: "Asha" } };
const signed = { cookies: true, env: { JWT_SECRET: "s3cret" } };

describe("the server judge", { timeout: 60_000 }, () => {
  it("judges an Express program: cookies, two at once, a restart, its log", async () => {
    const got = await judge(files, [
      check([{ do: "request", method: "GET", path: "/seats" }, { expect: "status", is: 401 }, login, { expect: "header", name: "set-cookie", has: "httponly" }, { do: "request", method: "POST", path: "/seats/4" }, { expect: "json", is: { who: "Asha", seat: 4 } }], signed),
      check([login, { do: "together", requests: [1, 2, 3].map(() => ({ method: "POST", path: "/seats/9" })) }, { expect: "statuses", are: [201, 409, 409] }], signed),
      check([login, { do: "request", method: "POST", path: "/seats/1" }, { do: "restart" }, { do: "request", method: "GET", path: "/seats" }, { expect: "json", is: { "1": "Asha" } }, { expect: "log", has: "asked by Asha" }, { expect: "log", lacks: "s3cret" }], signed),
    ]);
    expect(got.map((g) => [g.status, g.message?.en])).toEqual([["passed", undefined], ["passed", undefined], ["passed", undefined]]);
    // What the learner sees of it: each request, its answer, and their log.
    expect(got[0]!.exchanges.map((e) => [e.request.method, e.request.path, "status" in e.answer && e.answer.status])).toEqual([["GET", "/seats", 401], ["POST", "/login", 204], ["POST", "/seats/4", 201]]);
    expect(got[2]!.log).toContain("asked by Asha");
  });
  it("starts every check afresh, files and all", async () => {
    const take = check([login, { do: "request", method: "POST", path: "/seats/1" }, { expect: "status", is: 201 }], signed);
    expect((await judge(files, [take, take])).map((g) => g.status)).toEqual(["passed", "passed"]);
  });
  it("tells a wrong answer, a program that dies under a request, and one that never starts", async () => {
    const [wrong, dies] = await judge(files, [
      check([login, { do: "request", method: "GET", path: "/seats" }, { expect: "json", is: [] }], signed),
      check([login, { do: "request", method: "GET", path: "/crash" }, { expect: "status", is: 500 }], signed),
    ]);
    expect([wrong!.status, wrong!.message!.en, wrong!.step]).toEqual(["wrong_answer", "GET /seats, the JSON: expected [], got {}.", 2]);
    expect([dies!.status, dies!.step]).toEqual(["runtime_error", 1]);
    expect(dies!.log).toContain("no one catches this");
    const [never] = await judge({ "server.js": "import x from 'lodash';", "package.json": '{"type":"module"}' }, [check([{ do: "request", method: "GET", path: "/" }, { expect: "status", is: 200 }])]);
    expect([never!.status, never!.message!.en]).toEqual(["runtime_error", "The program ended by itself (exit code 1) before it could be asked. Its log says why."]);
    expect(never!.log).toContain("Cannot find package 'lodash'");
  });
  it("judges a Node program run to its end", async () => {
    const source = `const { writeFileSync } = require("fs"); const [, , name] = process.argv; if (!name) { console.error("a name"); process.exit(1); } writeFileSync("hello.json", JSON.stringify({ name })); console.log("hello " + name);`;
    const got = await judge({ "server.js": source }, [
      check([{ do: "run", args: ["Ravi"] }, { expect: "output", is: "hello Ravi" }, { expect: "exit", is: 0 }, { expect: "file", file: "hello.json", json: { name: "Ravi" } }]),
      check([{ do: "run" }, { expect: "exit", is: 1 }, { expect: "log", has: "a name" }, { expect: "file", file: "hello.json", absent: true }]),
    ]);
    expect(got.map((g) => [g.status, g.message?.en])).toEqual([["passed", undefined], ["passed", undefined]]);
  });
});
