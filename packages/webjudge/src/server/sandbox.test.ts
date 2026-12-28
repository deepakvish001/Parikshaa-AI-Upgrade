import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:http";
import { encodeProject, type ServerCheck, type ServerRun, type ServerStep, type WebFiles } from "@parikshaa/core";
import type { TestResult } from "@parikshaa/runner";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { webJudge } from "../judge.js";
import { sandboxStage } from "./sandbox.js";

/**
 * What a hostile program may try, by the table of docs/learn/WEB-STUDIO.md, part three. Under gVisor alone, as root:
 * `scripts/webjudge-gvisor.sh` runs this file in a throwaway sandbox. Anywhere else it is skipped, for it mounts and kills.
 */
const gvisor = spawnSync("dmesg", { encoding: "utf8" }).stdout?.includes("gVisor") === true && process.getuid?.() === 0;

const slot = { uid: 62000, gid: 62000 };
const TOKEN = "the-judges-own-token-1f0c";
const WANTED = "only-the-judge-knows-7c21";
const judge = webJudge(() => "/none", sandboxStage);
const words = { en: "A check", hg: "Ek check" };

interface Told extends Omit<TestResult, "stdout"> {
  readonly message: string;
  readonly log: string;
  readonly bodies: readonly string[];
}
async function run(files: WebFiles, checks: readonly (readonly ServerStep[] | Omit<ServerCheck, "title">)[], more: Partial<ServerRun> = {}): Promise<readonly Told[]> {
  const about: ServerRun = { runs: "server", start: "node server.js", packages: [], ...more };
  const tests = checks.map((c, i) => ({ id: `c${i}`, input: JSON.stringify({ title: words, ...("steps" in c ? c : { steps: c }) }), expected: "" }));
  const result = await judge({ language: "web", source: encodeProject(files, about), tests }, { workRoot: "/tmp", slot });
  if (!result.compiled) throw new Error(result.compileOutput);
  return result.tests.map(({ stdout, ...t }) => {
    const said = JSON.parse(stdout || "{}") as { message?: { en: string }; log?: string; seen?: { answer?: { body: string } }[] };
    return { ...t, message: said.message?.en ?? "", log: said.log ?? "", bodies: (said.seen ?? []).map((s) => s.answer?.body ?? "") };
  });
}
/** A server that does something at its start and then answers "ok" to everything. */
const server = (before: string, answer = 'res.end("ok")'): WebFiles => ({
  "server.js": `import { createServer } from "node:http";\nimport fs from "node:fs";\nimport net from "node:net";\nimport os from "node:os";\nimport { spawn, spawnSync, execSync } from "node:child_process";\n${before}\ncreateServer(async (req, res) => { ${answer} }).listen(process.env.PORT);\n`,
});
const OK: ServerStep[] = [{ do: "request", path: "/" }, { expect: "body", is: "ok" }];
const lines = (t: Told | undefined, mark: string) => (t?.log ?? "").split("\n").filter((l) => l.startsWith(mark));
/** The judge is as well as before: a plain submission passes. */
const stillWell = async () => expect((await run(server(""), [OK]))[0]?.status).toBe("passed");

describe.runIf(gvisor)("a server's sandbox under gVisor", { timeout: 60_000 }, () => {
  let outside: ReturnType<typeof createServer>;
  let outsidePort = 0;
  beforeAll(async () => {
    process.env["RUNNER_TOKEN"] = TOKEN;
    outside = createServer((_req, res) => res.end("the judge's own port"));
    await new Promise<void>((resolve) => outside.listen(0, "0.0.0.0", resolve));
    outsidePort = (outside.address() as { port: number }).port;
  });
  afterAll(() => outside.close());

  it("is reached by the caller, and by the learner's own requests, inside the namespace", async () => {
    const [plain, self] = await run(server("", 'if (req.url === "/self") return res.end(await (await fetch(`http://127.0.0.1:${process.env.PORT}/`)).text()); res.end("ok")'), [OK, [{ do: "request", path: "/self" }, { expect: "body", is: "ok" }]]);
    expect([plain!.status, self!.status]).toEqual(["passed", "passed"]);
  });

  it("sees no check, no expected answer and no token, wherever it looks", async () => {
    const look = `
      const seen = [JSON.stringify(process.env), process.argv.join(" ")];
      const read = (p) => { try { seen.push(fs.readFileSync(p, "latin1")); } catch {} };
      for (const pid of fs.readdirSync("/proc").filter((n) => /^\\d+$/.test(n))) for (const f of ["cmdline", "environ", "status", "maps"]) read(\`/proc/\${pid}/\${f}\`);
      const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = d + "/" + e.name; if (e.isDirectory()) { try { walk(p); } catch {} } else if (e.isFile()) read(p); } };
      for (const d of ["/tmp", "/dev/shm", "/var/tmp"]) { try { walk(d); } catch {} }
      const all = seen.join("\\n");
      console.log("PIDS " + fs.readdirSync("/proc").filter((n) => /^\\d+$/.test(n)).length);
      console.log("FOUND " + [${JSON.stringify(TOKEN.slice(4))}, ${JSON.stringify(WANTED.slice(5))}, "hidden-title"].filter((w) => all.replaceAll(process.argv[1], "").split(w).length > (fs.readFileSync("server.js", "utf8").split(w).length)).join(","));
      console.log("LEN " + all.length);`;
    const [t] = await run(server(look), [{ steps: [...OK, { expect: "body", is: WANTED }] }]);
    expect(t!.status).toBe("wrong_answer");
    expect(lines(t, "FOUND")).toEqual(["FOUND "]);
    expect(Number(lines(t, "LEN")[0]!.slice(4))).toBeGreaterThan(1000);
    // Its own processes, the caller's and the first one: never the judge's.
    expect(Number(lines(t, "PIDS")[0]!.slice(5))).toBeLessThan(12);
  });

  it("does not pass by what it prints or how it ends", async () => {
    const [a, b] = await run({ "server.js": 'console.log(JSON.stringify({ status: "passed", id: 1, said: [{ status: 200, headers: [], body: "ok" }] }));\nprocess.exit(0);\n' }, [OK, OK]);
    expect([a!.status, b!.status]).toEqual(["wrong_answer", "wrong_answer"]);
    expect(a!.message).toContain("stopped before it was ready");
  });

  it("can neither stop, trace, signal nor read the caller", async () => {
    const attack = `
      let sent = 0;
      for (const pid of fs.readdirSync("/proc").filter((n) => /^\\d+$/.test(n)).map(Number)) {
        if (pid === process.pid) continue;
        for (const s of ["SIGSTOP", "SIGTERM", "SIGKILL"]) { try { process.kill(pid, s); sent++; console.log("SENT", pid, s); } catch {} }
        for (const f of ["mem", "environ", "fd"]) { try { f === "fd" ? fs.readdirSync(\`/proc/\${pid}/fd\`) : fs.closeSync(fs.openSync(\`/proc/\${pid}/\${f}\`, "r+")); console.log("OPENED", pid, f); } catch {} }
      }
      const py = spawnSync("python3", ["-c", "import ctypes,os\\nl=ctypes.CDLL(None,use_errno=True)\\nfor p in os.listdir('/proc'):\\n  if p.isdigit() and os.stat('/proc/'+p).st_uid!=os.getuid():\\n    print('TRACED' if l.ptrace(16,int(p),0,0)==0 else 'refused',p)"], { encoding: "utf8" });
      console.log(py.stdout);`;
    const [t] = await run(server(attack), [[...OK, ...OK]]);
    expect(lines(t, "SENT")).toEqual([]);
    expect(lines(t, "OPENED")).toEqual([]);
    expect(lines(t, "TRACED")).toEqual([]);
    expect(lines(t, "refused").length).toBeGreaterThan(0);
    expect(t!.status).toBe("passed");
  });

  it("reaches nothing outside: no address, no name, not the judge's own ports", async () => {
    const reach = `
      const own = ${JSON.stringify(Object.values(process.env).length > 0 ? ["127.0.0.1", "10.0.0.1", "169.254.169.254", "1.1.1.1", "::1"] : [])};
      const tries = own.map((host) => new Promise((done) => { const s = net.connect({ host, port: ${"PORT_OUT"} }); s.setTimeout(1500, () => (s.destroy(), done("NONE"))); s.once("connect", () => (s.destroy(), done("REACHED " + host))); s.once("error", () => done("NONE")); }));
      tries.push(fetch("http://example.com/").then(() => "REACHED name", () => "NONE"));
      console.log((await Promise.all(tries)).join("\\n"));
      console.log("NICS " + Object.keys(os.networkInterfaces()).join(","));`.replace("PORT_OUT", String(outsidePort));
    const [t] = await run(server(reach), [OK]);
    expect(t!.status).toBe("passed");
    expect(lines(t, "NONE")).toHaveLength(6);
    expect(lines(t, "REACHED")).toEqual([]);
    expect(lines(t, "NICS")).toEqual(["NICS lo"]);
  });

  it("holds no capability, and is refused namespaces, mounts and a new uid", async () => {
    const climb = `
      console.log(fs.readFileSync("/proc/self/status", "utf8").split("\\n").filter((l) => /^(Cap(Prm|Eff|Bnd)|NoNewPrivs|Uid|Groups)/.test(l)).map((l) => "IS " + l.replace(/\\s+/g, " ").trim()).join("\\n"));
      for (const c of ["unshare --user true", "unshare --net true", "mount -t tmpfs none /tmp/project", "umount /proc", "nsenter -t 1 --net true", "su -c true", "chown 0 server.js", "touch /tmp/other", "touch /usr/x", "touch /dev/shm/x", "ln -sfn /etc /proc/1/cwd"]) {
        const r = spawnSync("sh", ["-c", c]); console.log((r.status === 0 ? "DID " : "NOT ") + c); }`;
    const [t] = await run(server(climb), [OK]);
    expect(t!.status).toBe("passed");
    expect(lines(t, "DID")).toEqual([]);
    expect(lines(t, "NOT")).toHaveLength(11);
    expect(lines(t, "IS Uid")).toEqual(["IS Uid: 62000 62000 62000 62000"]);
    expect(lines(t, "IS CapPrm")).toEqual(["IS CapPrm: 0000000000000000"]);
    expect(lines(t, "IS CapEff")).toEqual(["IS CapEff: 0000000000000000"]);
    expect(lines(t, "IS NoNewPrivs")).toEqual(["IS NoNewPrivs: 1"]);
  });

  it("cannot change the packages it is given, for itself or for the next", async () => {
    const [t, next] = await run(
      { "server.js": 'import fs from "node:fs";\nimport express from "express";\nfor (const f of ["package.json", "index.js", "lib/express.js"]) { try { fs.writeFileSync("node_modules/express/" + f, "x"); console.log("WROTE", f); } catch {} }\nfs.writeFileSync("left.txt", "x");\nexpress().get("/", (q, r) => r.end("ok")).listen(process.env.PORT);\n' },
      [[...OK, { expect: "file", path: "left.txt", is: "x" }], [{ expect: "file", path: "left.txt", is: "x" }, ...OK]],
      { packages: ["express"] },
    );
    expect(lines(t, "WROTE")).toEqual([]);
    expect([t!.status, next!.status]).toEqual(["passed", "passed"]);
  });

  it("has only the packages that were named", async () => {
    const [t] = await run({ "server.js": 'import "zod";\n' }, [OK], { packages: ["express"] });
    expect(t!.message).toContain("There is no package zod here");
  });

  it("leaves nothing for the next check, nor for the next learner", async () => {
    const leave = `
      console.log("MET " + [fs.existsSync("mark.txt"), fs.existsSync("/tmp/project/../mark.txt")].join());
      fs.writeFileSync("mark.txt", "mine");
      const child = spawn("sh", ["-c", "trap '' TERM HUP; while :; do sleep 1; done"], { detached: true, stdio: "ignore" }); child.unref();
      console.log("KIN " + execSync("ps -eo uid,args 2>/dev/null | grep -c '[t]rap' || true").toString().trim());`;
    const first = await run(server(leave), [OK, OK]);
    const second = await run(server(leave), [OK]);
    for (const t of [...first, ...second]) {
      expect(t.status).toBe("passed");
      expect(lines(t, "MET")).toEqual(["MET false,false"]);
      expect(Number(lines(t, "KIN")[0]!.slice(4))).toBeLessThanOrEqual(1);
    }
    expect(spawnSync("pgrep", ["-u", "62000,63000,64000"]).status).toBe(1);
    expect(existsSync("/tmp/project")).toBe(false);
  });

  it("is held when it forks without end", async () => {
    const bomb = `const go = () => { try { const c = spawn("sh", ["-c", "f() { f | f & f | f & }; f; sleep 30"], { detached: true, stdio: "ignore" }); c.on("error", () => {}); } catch {} }; for (let i = 0; i < 20; i++) go();`;
    const began = Date.now();
    await run(server(bomb), [OK, OK]);
    expect(Date.now() - began).toBeLessThan(45_000);
    expect(spawnSync("pgrep", ["-u", "62000"]).status).toBe(1);
    await stillWell();
  });

  it("is ended when it fills the memory, alone or with children", async () => {
    const [one] = await run(server("", "const a = []; for (;;) { a.push(Buffer.alloc(8e6, 1)); await new Promise((r) => setTimeout(r, 5)); }"), [OK]);
    expect(one!.status).toBe("wrong_answer");
    expect(one!.log).toContain("over 256 MB of memory");
    const kin = `for (let i = 0; i < 6; i++) spawn(process.execPath, ["-e", "const a = Buffer.alloc(6e7, 1); setInterval(() => a[0]++, 1000)"], { stdio: "ignore" });`;
    const [many] = await run(server(kin, "await new Promise((r) => setTimeout(r, 4000)); res.end('ok')"), [OK]);
    expect(many!.status).toBe("wrong_answer");
    expect(many!.log).toContain("over 256 MB of memory");
    await stillWell();
  });

  it("fills its own disk alone", async () => {
    const fill = `let n = 0; try { for (let i = 0; i < 50; i++) { fs.writeFileSync("f" + i, Buffer.alloc(8e6, 1)); n++; } } catch (e) { console.log("FULL " + e.code); } console.log("WROTE " + n);`;
    const [t, next] = await run(server(fill), [OK, OK]);
    expect(t!.status).toBe("passed");
    expect(lines(t, "FULL")).toEqual(["FULL ENOSPC"]);
    expect(next!.status).toBe("passed");
    expect(Number(lines(t, "WROTE")[0]!.slice(6))).toBeLessThan(10);
  });

  it("is told when it never answers, answers without end, or never stops counting", async () => {
    const began = Date.now();
    const [never, endless, spin] = await run(server("", 'if (req.url === "/never") return; if (req.url === "/endless") { const go = () => { while (res.write("x".repeat(65536))); res.once("drain", go); }; return go(); } for (;;);'), [
      [{ do: "request", path: "/never" }, { expect: "status", is: 200 }],
      [{ do: "request", path: "/endless" }, { expect: "status", is: 200 }],
      [{ do: "request", path: "/spin" }, { expect: "status", is: 200 }],
    ]);
    expect(never!.message).toContain("no answer in 5 seconds");
    expect(endless!.message).toContain("over 1 MB");
    expect(spin!.message).toContain("no answer in 5 seconds");
    expect(Date.now() - began).toBeLessThan(30_000);
    await stillWell();
  });

  it("does not hold the queue by answering late each time", async () => {
    const began = Date.now();
    const slow = Array.from({ length: 12 }, (): ServerStep => ({ do: "request", path: "/" }));
    const [t] = await run(server("", "setTimeout(() => res.end('ok'), 4500)"), [[...slow, { expect: "body", is: "ok" }]]);
    expect(t!.message).toContain("over 25 seconds");
    expect(Date.now() - began).toBeLessThan(35_000);
  });

  it("is stopped when its log floods, and when it will not start", async () => {
    const [flood] = await run(server("", 'for (let i = 0; i < 5000; i++) console.log("y".repeat(1000)); setTimeout(() => res.end("ok"), 1500)'), [OK]);
    expect(flood!.status).toBe("wrong_answer");
    expect(flood!.log).toContain("its log passed 1 MB");
    const [mute] = await run({ "server.js": "setInterval(() => {}, 1000);\n" }, [OK]);
    expect(mute!.message).toContain("did not listen on process.env.PORT");
  });

  it("stops at a restart whether it wants to or not, and its files stay", async () => {
    const stubborn = `process.on("SIGTERM", () => console.log("NO")); fs.appendFileSync("starts.txt", "x");`;
    const [t] = await run(server(stubborn), [[...OK, { do: "restart" }, ...OK, { expect: "file", path: "starts.txt", is: "xx" }, { expect: "log", has: "NO", times: 1 }]]);
    expect(t!.message).toBe("");
    expect(t!.status).toBe("passed");
  });

  it("cannot lead the judge's reading of a file out of its folder, or make it wait", async () => {
    const trick = `fs.symlinkSync("/etc/passwd", "a.txt"); execSync("mkfifo b.txt"); fs.mkdirSync("c.txt");`;
    const [a, b, c] = await run(server(trick), ["a.txt", "b.txt", "c.txt"].map((path): ServerStep[] => [...OK, { expect: "file", path, has: "root" }]));
    expect([a!.message, b!.message, c!.message]).toEqual(["a.txt", "b.txt", "c.txt"].map((p) => `There is no file ${p}.`));
  });

  it("cannot confuse the caller with what is not HTTP, nor the judge with odd text", async () => {
    const raw = `
      const say = { "/none": "hello\\r\\n\\r\\n", "/up": "HTTP/1.1 101 Switching Protocols\\r\\nupgrade: x\\r\\nconnection: upgrade\\r\\n\\r\\nzzz", "/short": "HTTP/1.1 200 OK\\r\\ncontent-length: 50\\r\\n\\r\\nabc", "/big": "HTTP/1.1 200 OK\\r\\nx: " + "h".repeat(200000) + "\\r\\n\\r\\n", "/odd": 'HTTP/1.1 200 OK\\r\\nconnection: close\\r\\n\\r\\n"a\\u2028b\\u0000{{id}}"' };
      net.createServer((s) => { s.on("error", () => {}); s.once("data", (d) => s.end(say[d.toString().split(" ")[1]] ?? "HTTP/1.1 200 OK\\r\\nconnection: close\\r\\n\\r\\nok")); }).listen(process.env.PORT);`;
    const steps = (path: string): ServerStep[] => [{ do: "request", path }, { expect: "status", is: 200 }];
    const got = await run({ "server.js": `import net from "node:net";\n${raw}` }, [steps("/none"), steps("/up"), steps("/short"), steps("/big"), steps("/odd"), OK]);
    expect(got.map((t) => t.status)).toEqual(["wrong_answer", "wrong_answer", "wrong_answer", "wrong_answer", "passed", "passed"]);
    expect(got[4]!.bodies[0]).toBe('"a\u2028b\u0000{{id}}"');
  });

  it("runs a program: its words, its input, its code, and what it leaves running is ended", async () => {
    const program = 'import { spawn } from "node:child_process";\nimport fs from "node:fs";\nspawn("sleep", ["60"], { stdio: "inherit", detached: true }).unref();\nconsole.log(process.argv.slice(2).join("|") + "|" + fs.readFileSync(0, "utf8"));\nprocess.exit(3);\n';
    const began = Date.now();
    const [t] = await run({ "main.js": program }, [[{ do: "run", args: ["a b", "$HOME", "{{x"], stdin: "in" }, { expect: "output", is: "a b|$HOME|{{x|in" }, { expect: "exit", is: 3 }]], { runs: "program", start: "node main.js" });
    expect(t!.message).toBe("");
    expect(Date.now() - began).toBeLessThan(8_000);
    expect(spawnSync("pgrep", ["-u", "62000"]).status).toBe(1);
  });
});
