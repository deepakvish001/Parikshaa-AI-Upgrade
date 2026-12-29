import { spawnSync } from "node:child_process";
import { encodeProject, type ServerCheck, type ServerRun, type ServerStep, type WebFiles } from "@parikshaa/core";
import type { TestResult } from "@parikshaa/runner";
// The built judge: its caller is a program of its own, started by path.
import { chromiumPath, sandboxStage, webJudge } from "../../dist/index.js";

/**
 * For the hostile tests of the server sandbox (sandbox.test.ts, sandbox-limits.test.ts). Under gVisor alone, as root:
 * `scripts/webjudge-gvisor.sh` runs them in throwaway sandboxes. Anywhere else they are skipped, for they mount and kill.
 */
export const gvisor = spawnSync("dmesg", { encoding: "utf8" }).stdout?.includes("gVisor") === true && process.getuid?.() === 0;
if (!gvisor && process.env["REQUIRE_GVISOR"] === "1") throw new Error("Not under gVisor as root");

const slot = { uid: 62000, gid: 62000 };
export const TOKEN = "the-judges-own-token-1f0c";
export const WANTED = "only-the-judge-knows-7c21";
const judge = webJudge(chromiumPath, sandboxStage);
/** A server with a page: its list comes by `fetch`, a form sends, and `/hang` never lets go. */
export const PAGE: WebFiles = {
  "server.js": `import express from "express"; import { MongoClient } from "mongodb";
    const db = (await new MongoClient(process.env.MONGO_URL).connect()).db(); const orders = db.collection("orders"); const app = express();
    app.use(express.json(), express.urlencoded(), express.static("public"));
    app.get("/api/orders", async (req, res) => res.json(await orders.find({}, { projection: { _id: 0 } }).toArray()));
    app.post("/api/orders", async (req, res) => { await orders.insertOne({ item: req.body.item }); res.status(201).end(); });
    app.post("/form", async (req, res) => { await orders.insertOne({ item: req.body.item }); res.redirect(303, "/"); });
    app.get("/hang", (req, res) => res.send("<title>h</title><button onclick='for(;;);'>Go</button>"));
    app.listen(process.env.PORT);`,
  "public/index.html": `<!doctype html><html lang="en"><head><title>Orders</title></head><body><main><h1>Orders</h1><ul></ul><form action="/form" method="post"><label>Item <input name="item"></label><button type="button" id="add">Add</button><button>Send</button></form></main><script src="app.js"></script></body></html>`,
  "public/app.js": `const show = async () => { const list = await (await fetch("/api/orders")).json(); document.querySelector("ul").replaceChildren(...list.map((o) => Object.assign(document.createElement("li"), { textContent: o.item }))); };
    document.querySelector("#add").addEventListener("click", async () => { await fetch("/api/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ item: document.querySelector("input").value }) }); await show(); }); show();`,
};
const add = (item: string, button: string): ServerStep[] => [{ do: "type", on: { label: "Item" }, text: item, clear: true }, { do: "click", on: { role: "button", name: button } }];
/** Its page, its requests and its database, in one story. */
export const PAGE_STEPS: ServerStep[] = [
  { expect: "texts", on: { css: "li" }, are: ["chai"] },
  ...add("poha", "Add"),
  { expect: "texts", on: { css: "li" }, are: ["chai", "poha"] },
  ...add("idli", "Send"),
  { expect: "count", on: { css: "li" }, is: 3 },
  { expect: "address", is: "/" },
  { do: "request", path: "/api/orders", save: { last: "$[-1].item" } },
  { expect: "json", count: 3 },
  { expect: "db", in: "orders", find: { item: "poha" }, count: 1 },
  { do: "restart" },
  { do: "open", path: "/" },
  { expect: "text", on: { css: "li:last-child" }, is: "{{last}}" },
  { expect: "scripts", has: "replaceChildren" },
  { expect: "noErrors" },
];
export const PAGE_RUN: Partial<ServerRun> = { packages: ["express", "mongodb"], seed: { orders: [{ item: "chai" }] } };

const words = { en: "A check", hg: "Ek check" };

interface Told extends Omit<TestResult, "stdout"> {
  readonly message: string;
  readonly log: string;
  readonly bodies: readonly string[];
  readonly db?: unknown;
}
export async function run(files: WebFiles, checks: readonly (readonly ServerStep[] | Omit<ServerCheck, "title">)[], more: Partial<ServerRun> = {}): Promise<readonly Told[]> {
  const about: ServerRun = { runs: "server", start: "node server.js", packages: [], ...more };
  const tests = checks.map((c, i) => ({ id: `c${i}`, input: JSON.stringify({ title: words, ...("steps" in c ? c : { steps: c }) }), expected: "" }));
  const result = await judge({ language: "web", source: encodeProject(files, about), tests }, { workRoot: "/tmp", slot });
  if (!result.compiled) throw new Error(result.compileOutput);
  return result.tests.map(({ stdout, ...t }) => {
    const said = JSON.parse(stdout || "{}") as { message?: { en: string }; db?: unknown; log?: string; seen?: { answer?: { body: string } }[] };
    return { ...t, message: said.message?.en ?? "", log: said.log ?? "", db: said.db, bodies: (said.seen ?? []).map((s) => s.answer?.body ?? "") };
  });
}
/** A server that does something at its start and then answers "ok" to everything. */
export const server = (before: string, answer = 'res.end("ok")'): WebFiles => ({
  "server.js": `import { createServer } from "node:http";\nimport fs from "node:fs";\nimport net from "node:net";\nimport os from "node:os";\nimport { spawn, spawnSync, execSync } from "node:child_process";\n${before}\ncreateServer(async (req, res) => { ${answer} }).listen(process.env.PORT);\n`,
});
export const OK: ServerStep[] = [{ do: "request", path: "/" }, { expect: "body", is: "ok" }];
export const lines = (t: Told | undefined, mark: string) => (t?.log ?? "").split("\n").filter((l) => l.startsWith(mark));
/** The verdict with its log: a test that looks for words in it shows, when they are not there, what was said in their place. */
export const said = (t: Told | undefined): string => `${t?.status}: ${t?.message}\n${t?.log}`;
/** The judge is as well as before: a plain submission passes. */
export const stillWell = async (): Promise<boolean> => (await run(server(""), [OK]))[0]?.status === "passed";
