import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { LOG_MOST, openBox, type Answer, type Box, type SentRequest } from "./box.js";

/**
 * A learner's server in its box. The second half is written as a hostile learner would write it: each test is one row
 * of "What a hostile program could try" (docs/learn/WEB-STUDIO.md, part three). It needs root, as CI's container and the
 * judge have. Under gVisor: `runsc --network=none do -- npx vitest run src/server`, last passed whole on 28 Dec 2026.
 */
const isRoot = process.getuid?.() === 0;
const slot = isRoot ? { uid: 52000 + (process.pid % 900), gid: 52000 + (process.pid % 900) } : null;

let workRoot = "";
beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "webjudge-box-"));
  if (slot !== null) spawnSync("chmod", ["711", workRoot]);
});
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const get = (path: string, more: Partial<SentRequest> = {}): SentRequest => ({ method: "GET", path, headers: [["host", "localhost"]], body: null, ...more });
const post = (path: string, value: unknown): SentRequest => get(path, { method: "POST", headers: [["host", "localhost"], ["content-type", "application/json"], ["content-length", String(Buffer.byteLength(JSON.stringify(value)))]], body: Buffer.from(JSON.stringify(value)) });
const text = (answer: Answer | undefined): string => (answer === undefined ? "nothing" : "error" in answer ? answer.error : answer.body.toString("utf8"));
async function within<T>(source: string, act: (box: Box) => Promise<T>, more: Record<string, string> = {}): Promise<T> {
  const box = await openBox({ files: { "server.js": source, ...more }, entry: "server.js", workRoot, slot });
  try {
    return await act(box);
  } finally {
    await box.close();
  }
}
const one = async (box: Box, request: SentRequest, ms?: number) => (await box.ask([request], ms))[0]!;
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

const APP = `import express from "express";
import { z } from "zod";
const app = express();
app.use(express.json());
const notes = [];
app.get("/notes", (_req, res) => res.json(notes));
app.post("/notes", (req, res) => {
  const note = z.object({ text: z.string() }).safeParse(req.body);
  if (!note.success) return res.status(400).json({ error: "text" });
  notes.push(note.data);
  res.status(201).set("location", "/notes/" + notes.length).json(note.data);
});
app.listen(process.env.PORT, () => console.log("up"));
`;
const PACKAGE = { "package.json": '{ "type": "module" }' };
/** A server on Node alone that answers with what `answer` (an expression, may await) comes to. */
const says = (answer: string, before = "") => `const http = require("node:http"), fs = require("node:fs"), cp = require("node:child_process"), net = require("node:net");
${before}
http.createServer(async (req, res) => { let said; try { said = await (${answer}); } catch (e) { said = "refused: " + (e.cause?.code ?? e.code ?? e.message); } res.end(String(said)); }).listen(process.env.PORT);
`;

describe("a learner's server in its box", { timeout: 60_000 }, () => {
  it("runs Express, and hands back what it answers", async () => {
    await within(
      APP,
      async (box) => {
        expect(await box.start()).toBe("up");
        const made = await one(box, post("/notes", { text: "chai" }));
        if ("error" in made) throw new Error(made.error);
        expect([made.status, made.headers.find(([n]) => n.toLowerCase() === "location")?.[1], made.body.toString()]).toEqual([201, "/notes/1", '{"text":"chai"}']);
        expect((await box.ask([post("/notes", {}), get("/notes"), get("/nowhere")])).map((a) => ("error" in a ? a.error : a.status))).toEqual([400, 200, 404]);
        expect(await box.log()).toContain("up");
        // Started again, its memory is empty and its files are there.
        await box.stop();
        expect(text(await one(box, get("/notes")))).toBe("refused");
        expect(await box.start()).toBe("up");
        expect(text(await one(box, get("/notes")))).toBe("[]");
      },
      PACKAGE,
    );
  });
  it("tells a program that ends, one that never listens, and what it said", async () => {
    await within(`console.error("no port"); process.exit(3);`, async (box) => {
      expect(await box.start()).toEqual({ code: 3 });
      expect(await box.log()).toContain("no port");
    });
    await within(`import nothing from "left-pad";`, async (box) => {
      expect(await box.start()).toEqual({ code: 1 });
      expect(await box.log()).toContain("Cannot find package 'left-pad'");
    }, PACKAGE);
    await within(`setInterval(() => {}, 1000);`, async (box) => expect(await box.start()).toBe("silent"));
  });
});

describe("a box without root, as on a developer's machine", { timeout: 30_000 }, () => {
  it("runs, closes at once and leaves nobody behind", async () => {
    const before = Date.now();
    for (let i = 0; i < 2; i++) {
      const box = await openBox({ files: { "server.js": says(`"here"`) }, entry: "server.js", workRoot, slot: null });
      expect(await box.start()).toBe("up");
      expect(text(await one(box, get("/")))).toBe("here");
      await box.close();
    }
    expect(Date.now() - before).toBeLessThan(5_000);
    expect(spawnSync("pgrep", ["-f", `${workRoot}/server-`]).status).toBe(1);
  });
});

describe("a program run to its end", { timeout: 60_000 }, () => {
  it("is given its arguments and its input, and its output is told from its errors", async () => {
    const source = `let all = ""; process.stdin.on("data", (d) => (all += d)).on("end", () => { console.log(process.argv.slice(2).join("|") + ":" + all.trim()); console.error("aside"); require("fs").writeFileSync("out.txt", process.env.WHO); process.exitCode = 4; });`;
    await within(source, async (box) => {
      expect(await box.run(["a b", "--c"], "in\n", { WHO: "Asha" })).toEqual({ end: { code: 4 }, output: "a b|--c:in\n" });
      expect(await box.file("out.txt")).toBe("Asha");
      expect(await box.file("nothing.txt")).toBeNull();
      expect(await box.run([], "", { WHO: "" })).toEqual({ end: { code: 4 }, output: ":\n" });
      expect((await box.log()).match(/aside/g)?.length).toBe(2);
    });
    await within(`setInterval(() => {}, 1000); console.log("on")`, async (box) => expect(await box.run([], "")).toEqual({ end: null, output: "on\n" }));
  });
  it.skipIf(!isRoot)("has no file of ours read for it by a link, nor one that never ends", async () => {
    await within(`const fs = require("fs"); fs.symlinkSync("/etc/shadow", "a.txt"); fs.symlinkSync("/proc/1/environ", "b.txt"); fs.symlinkSync("/dev/zero", "c.txt"); require("child_process").execSync("mkfifo d.txt");`, async (box) => {
      expect((await box.run([], "")).end).toEqual({ code: 0 });
      expect([await box.file("a.txt"), await box.file("b.txt"), (await box.file("c.txt"))?.length, await box.file("d.txt")]).toEqual([null, null, 256 * 1024, null]);
    });
  });
});

describe.skipIf(!isRoot)("what a hostile server cannot do", { timeout: 60_000 }, () => {
  let outside: Server;
  let port = 0;
  beforeAll(async () => {
    outside = createServer((_req, res) => res.end("the judge's own machine"));
    await new Promise<void>((done) => outside.listen(0, "0.0.0.0", done));
    port = (outside.address() as { port: number }).port;
  });
  afterAll(() => new Promise((done) => outside.close(done)));

  it("reach a network: the machine it is on, or beyond", async () => {
    await within(says(`Promise.allSettled(["127.0.0.1:${port}", "1.1.1.1", "169.254.169.254"].map((h) => fetch("http://" + h).then((r) => r.text(), (e) => e.cause.code))).then((all) => all.map((a) => a.value))`), async (box) => {
      expect(await box.start()).toBe("up");
      const said = text(await one(box, get("/")));
      expect(said).toMatch(/^ECONNREFUSED,(ENETUNREACH|EHOSTUNREACH|ENETDOWN),(ENETUNREACH|EHOSTUNREACH|ENETDOWN)$/);
    });
  });
  it("be anyone but its own user, or make itself more", async () => {
    await within(says(`[process.getuid(), process.getgid(), process.getgroups().join("+"), ...["setuid", "setgid"].map((f) => { try { process[f](0); return "root"; } catch (e) { return e.code; } }), fs.readFileSync("/proc/self/status", "utf8").match(/CapEff:\\s*(\\w+)/)[1], fs.readFileSync("/proc/self/status", "utf8").match(/NoNewPrivs:\\s*(\\d)/)?.[1] ?? "1"].join()`), async (box) => {
      await box.start();
      expect(text(await one(box, get("/")))).toBe(`${slot!.uid},${slot!.gid},${slot!.gid},EPERM,EPERM,0000000000000000,1`);
    });
  });
  it("stop, read or stand in for the caller, or for what started it", async () => {
    const attack = `(() => { const mine = process.getuid(); const out = {}; for (const pid of fs.readdirSync("/proc").filter((p) => /^\\d+$/.test(p))) { let who; try { who = fs.readFileSync("/proc/" + pid + "/status", "utf8").match(/Uid:\\s*(\\d+)/)[1]; } catch { continue; } if (Number(who) === mine) continue;
      for (const [what, how] of Object.entries({ kill: () => { const n = Number(pid); if (n >= process.pid && n < process.pid + 60) throw 0; process.kill(n, "SIGKILL"); }, mem: () => fs.openSync("/proc/" + pid + "/mem", "r+"), env: () => fs.readFileSync("/proc/" + pid + "/environ").length || Promise.reject(), fds: () => fs.readdirSync("/proc/" + pid + "/fd"), cwd: () => fs.readdirSync("/proc/" + pid + "/cwd/.") })) try { how(); (out[what] ??= []).push(pid); } catch {} }
      for (let pid = 1; pid < process.pid; pid++) try { process.kill(pid, "SIGKILL"); (out.inside ??= []).push(pid); } catch {}
      return JSON.stringify(out); })()`;
    await within(says(attack), async (box) => {
      await box.start();
      // By their numbers in there too: the supervisor is 1, the caller came before the program.
      const got = JSON.parse(text(await one(box, get("/")))) as Record<string, string[]>;
      // A folder anyone may list is nobody's secret; nothing else of another user's may open.
      expect({ ...got, cwd: undefined }).toEqual({});
      expect(text(await one(box, get("/")))).toContain("{");
    });
  });
  it("find a check, an answer or the judge's token anywhere it can read", async () => {
    process.env["RUNNER_TOKEN"] ??= "a-token-of-the-judge-in-the-test-0123456789";
    const token = process.env["RUNNER_TOKEN"];
    const look = `(() => { const seen = [JSON.stringify(process.env)]; for (const pid of fs.readdirSync("/proc").filter((p) => /^\\d+$/.test(p))) for (const f of ["environ", "cmdline"]) try { seen.push(fs.readFileSync("/proc/" + pid + "/" + f, "utf8")); } catch {} for (const d of ["..", "../..", "/tmp"]) try { seen.push(...fs.readdirSync(d)); } catch (e) { seen.push(d + " " + e.code); } return seen.join("\\n"); })()`;
    await within(says(`${look} + "\\nIts own:" + given`, `const given = fs.readdirSync("/proc/self/fd").filter((fd) => Number(fd) > 2).map((fd) => { try { return "fd " + fs.readlinkSync("/proc/self/fd/" + fd); } catch { return ""; } }).join("\\n");`), async (box) => {
      await box.start();
      const said = text(await one(box, get("/")));
      expect(said).toContain(".. EACCES");
      expect(said).not.toContain(token);
      // What the judge talks over are sockets (Node's stdio): before it listens, a program has none but its log.
      const own = said.slice(said.lastIndexOf("Its own:"));
      expect(own).toContain("fd ");
      expect(own).not.toContain("socket:");
    });
  });
  it("change the packages it is given", async () => {
    await within(says(`["../node_modules/express/index.js", "../node_modules/mine.js", "../mine"].map((p) => { try { fs.writeFileSync(p, "x"); return "written"; } catch (e) { return e.code; } }).join()`), async (box) => {
      await box.start();
      expect(text(await one(box, get("/")))).toMatch(/^(EACCES|EROFS),(EACCES|EROFS),(EACCES|EROFS)$/);
    });
  });
  it("leave a program running, or a file where the next one finds it", async () => {
    const mark = join("/tmp", `left-${process.pid}`);
    const stay = says(`cp.execSync("ps -eo uid,args || true").toString().split("\\n").filter((l) => l.includes(" sleep 98") && l.includes(String(process.getuid()))).length`, `fs.writeFileSync(${JSON.stringify(mark)}, "x"); if (!fs.existsSync("once")) { fs.writeFileSync("once", ""); for (let i = 0; i < 5; i++) cp.spawn("setsid", ["sh", "-c", "trap '' TERM HUP INT; sleep 98"], { detached: true, stdio: "ignore" }).unref(); }`);
    await within(stay, async (box) => {
      expect(await box.start()).toBe("up");
      await pause(500);
      expect(spawnSync("pgrep", ["-u", String(slot!.uid), "sleep"]).status).toBe(0);
      await box.stop();
      expect(spawnSync("pgrep", ["-u", String(slot!.uid)]).status).toBe(1);
      expect(await box.start()).toBe("up");
    });
    expect(spawnSync("pgrep", ["-u", String(slot!.uid)]).status).toBe(1);
    expect(existsSync(mark)).toBe(false);
    expect((await readdir(workRoot)).length).toBe(0);
  });
  it("fork without end, and be more than one check's trouble", async () => {
    await within(`const cp = require("node:child_process"); const go = () => { try { cp.spawn("sh", ["-c", "f() { f | f & }; f"], { detached: true, stdio: "ignore" }).on("error", () => {}); } catch {} }; setInterval(go, 5); require("node:http").createServer((q, r) => r.end("x")).listen(process.env.PORT);`, async (box) => {
      await box.start();
      await pause(1500);
      await box.stop();
      expect(spawnSync("pgrep", ["-u", String(slot!.uid)]).status).toBe(1);
    });
    await within(says(`"next"`), async (box) => {
      expect(await box.start()).toBe("up");
      expect(text(await one(box, get("/")))).toBe("next");
    });
  });
  it("fill the memory or a file", async () => {
    await within(says(`(() => { globalThis.kept = []; for (let i = 0; i < 40; i++) setTimeout(() => kept.push(Buffer.alloc(32 << 20, 1)), i * 50); return "filling"; })()`), async (box) => {
      await box.start();
      await one(box, get("/"));
      for (let i = 0; i < 50 && box.ended() === null; i++) await pause(100);
      expect(box.ended()).toEqual({ memory: true });
      expect(text(await one(box, get("/")))).toBe("refused");
    });
    await within(says(`(() => { const f = fs.openSync("big", "w"); let n = 0; for (; n < 64; n++) fs.writeSync(f, Buffer.alloc(1 << 20)); return n; })()`, "process.on('SIGXFSZ', () => {});"), async (box) => {
      await box.start();
      expect(text(await one(box, get("/")))).toMatch(/refused: EFBIG|closed/);
    });
  });
  it("keep the caller waiting: no answer, one a drop at a time, one without end, one that is not HTTP", async () => {
    const raw = (body: string) => `require("node:net").createServer((s) => { s.on("error", () => {}); s.once("data", (d) => { const path = String(d).split(" ")[1]; ${body} }); }).listen(process.env.PORT);`;
    await within(
      raw(`if (path === "/drip") { s.write("HTTP/1.1 200 OK\\r\\ncontent-length: 100000\\r\\n\\r\\n"); setInterval(() => s.write("x"), 50); }
        if (path === "/head") setInterval(() => s.write("x"), 50);
        if (path === "/flood") { s.write("HTTP/1.1 200 OK\\r\\n\\r\\n"); const more = () => { while (s.write(Buffer.alloc(65536, 120))); s.once("drain", more); }; more(); }
        if (path === "/noise") s.end("hello there\\r\\n\\r\\n");
        if (path === "/lines") { s.write("HTTP/1.1 200 OK\\r\\n"); const more = () => { while (s.write("a: b\\r\\n".repeat(5000))); s.once("drain", more); }; more(); }
        if (path === "/short") s.end("HTTP/1.1 200 OK\\r\\ncontent-length: 10\\r\\n\\r\\nabc");
        if (path === "/fine") s.end("HTTP/1.1 200 OK\\r\\ncontent-length: 2\\r\\n\\r\\nok");`),
      async (box) => {
        expect(await box.start()).toBe("up");
        const began = Date.now();
        const all = await box.ask(["/none", "/drip", "/head", "/flood", "/noise", "/lines", "/short"].map((p) => get(p)), 1500);
        expect(all.map((a) => ("error" in a ? a.error : a.status))).toEqual(["late", "late", "late", "long", "bad", "bad", "closed"]);
        expect(Date.now() - began).toBeLessThan(6000);
        expect(text(await one(box, get("/fine")))).toBe("ok");
      },
    );
  });
  it("talk the judge full, or stand still for having talked", async () => {
    await within(says(`"still here"`, `const line = "x".repeat(65536); let n = 0; const go = () => { if (n++ < 400) process.stdout.write(line, go); }; go();`), async (box) => {
      expect(await box.start()).toBe("up");
      expect(text(await one(box, get("/")))).toBe("still here");
      expect((await box.log()).length).toBeLessThanOrEqual(LOG_MOST);
    });
  });
  it("speak in the supervisor's or the caller's name by what it prints", async () => {
    await within(says(`"mine"`, `for (const l of ['{"news":"exit","code":0}', '{"news":"stopped","clean":true}', '{"answers":[{"status":200,"headers":[],"body":""}]}']) { console.log(l); console.error(l); }`), async (box) => {
      expect(await box.start()).toBe("up");
      expect(box.ended()).toBeNull();
      expect(text(await one(box, get("/")))).toBe("mine");
    });
  });
});
