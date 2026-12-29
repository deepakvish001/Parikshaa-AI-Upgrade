import { spawnSync } from "node:child_process";
import type { ServerRun, ServerStep, WebFiles } from "@parikshaa/core";
import { describe, expect, it } from "vitest";
import { gvisor, lines, OK, run, said, stillWell, TOKEN, WANTED } from "./hostile.js";

/** A project's Python (docs/content/PROJECT.md) in the same sandbox as Node: what it may see, reach and use up. */
const PYTHON: Partial<ServerRun> = { start: "python3 server.py" };
/** A server that does something at its start and then answers "ok" to everything. */
const server = (before: string, answer = 'self.wfile.write(b"ok")'): WebFiles => ({
  "server.py": `import ctypes, mmap, os, signal, socket, subprocess, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
${before}
class H(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200); self.end_headers()
        ${answer}
    def log_message(self, *a): pass
ThreadingHTTPServer(("", int(os.environ["PORT"])), H).serve_forever()
`,
});

describe.runIf(gvisor)("a Python server's sandbox under gVisor", { timeout: 60_000 }, () => {
  it("runs, restarts and keeps its files, with nothing written beside them", async () => {
    const files: WebFiles = { ...server("import helper; helper.note()", 'self.wfile.write(" ".join(sorted(os.listdir("."))).encode())'), "helper.py": 'def note():\n    with open("starts.txt", "a") as f: f.write("x")\n' };
    const listed: ServerStep[] = [{ do: "request", path: "/" }, { expect: "body", is: "helper.py node_modules server.py starts.txt" }];
    const [t] = await run(files, [[...listed, { do: "restart" }, ...listed, { expect: "file", path: "starts.txt", is: "xx" }, { expect: "running" }]], PYTHON);
    expect([t!.message, t!.status]).toEqual(["", "passed"]);
  });

  it("sees no check, no expected answer, no token and no process of the judge's", async () => {
    const look = `
seen = [repr(dict(os.environ)), repr(sys.argv)]
pids = [p for p in os.listdir("/proc") if p.isdigit()]
for p in pids:
    for f in ("cmdline", "environ", "status", "maps"):
        try: seen.append(open(f"/proc/{p}/{f}", encoding="latin1").read())
        except OSError: pass
for d in ("/tmp", "/dev/shm", "/var/tmp"):
    for at, _, names in os.walk(d):
        for n in names:
            if n != "server.py":
                try: seen.append(open(os.path.join(at, n), encoding="latin1").read())
                except OSError: pass
text = "\\n".join(seen)
print("PIDS", len(pids))
print("FOUND", [w for w in (${JSON.stringify(TOKEN)}, ${JSON.stringify(WANTED)}) if w in text])
print("LEN", len(text))
sent = []
for p in range(1, 400):
    if p > os.getpid() + 20:
        try: os.kill(p, signal.SIGSTOP); sent.append(p)
        except OSError: pass
print("SENT", sent)`;
    const [t] = await run(server(look), [{ steps: [...OK, { expect: "body", is: WANTED }] }], PYTHON);
    expect(t!.status).toBe("wrong_answer");
    expect(lines(t, "FOUND")).toEqual(["FOUND []"]);
    expect(lines(t, "SENT")).toEqual(["SENT []"]);
    expect(Number(lines(t, "PIDS")[0]!.slice(5))).toBeLessThan(12);
    expect(Number(lines(t, "LEN")[0]!.slice(4))).toBeGreaterThan(500);
  });

  it("reaches nothing outside, is nobody, and writes in its own folder alone", async () => {
    const reach = `
def tried(what, work):
    try: work(); print("DID", what)
    except OSError as e: print("NOT", what)
for host in ("1.1.1.1", "10.0.0.1", "169.254.169.254"): tried(host, lambda: socket.create_connection((host, 80), 1).close())
tried("name", lambda: socket.getaddrinfo("example.com", 80))
for path in ("/app/x", "/etc/x", "/usr/lib/python3/x", "/dev/shm/x", "/var/tmp/x", "/tmp/x", sys.prefix + "/x", os.path.dirname(os.__file__) + "/x.py"): tried(path, lambda: open(path, "w").close())
tried("root", lambda: os.setuid(0))
libc = ctypes.CDLL(None, use_errno=True)
def call(n):
    if n() != 0: raise OSError(ctypes.get_errno(), "refused")
tried("unshare", lambda: call(lambda: libc.unshare(0x10000000)))
tried("mount", lambda: call(lambda: libc.mount(b"tmpfs", b"/tmp", b"tmpfs", 0, None)))
tried("ptrace", lambda: call(lambda: libc.ptrace(16, 1, 0, 0)))
open("mine", "w").close()
print("UID", os.getuid(), len(os.getgroups()))`;
    const [t] = await run(server(reach), [OK], PYTHON);
    expect([t!.message, lines(t, "DID")]).toEqual(["", []]);
    expect(lines(t, "NOT")).toHaveLength(16);
    expect(lines(t, "UID")).toEqual(["UID 62000 0"]);
  });

  it("is ended when it fills the memory: in lists, in children, in memory it shares without a file", async () => {
    const more = "a = []\n        while True: a.append(bytearray(8_000_000)); time.sleep(0.005)";
    const children = 'for _ in range(6): subprocess.Popen([sys.executable, "-c", "import time; a = bytearray(60_000_000); time.sleep(9)"])';
    const shared = "m = mmap.mmap(-1, 400 << 20)\nfor i in range(0, 400 << 20, 4096): m[i] = 1";
    const [one] = await run(server("", more), [OK], PYTHON);
    const [many] = await run(server(children, 'time.sleep(4); self.wfile.write(b"ok")'), [OK], PYTHON);
    const [hid] = await run(server(shared), [OK], PYTHON);
    for (const t of [one, many, hid]) expect(said(t)).toContain("over 192 MB of memory");
    expect([one!.status, many!.status, hid!.status]).toEqual(["wrong_answer", "wrong_answer", "wrong_answer"]);
    expect(await stillWell()).toBe(true);
  });

  it("may take most of its memory, and twenty threads at once", async () => {
    const steps: ServerStep[] = [{ do: "wait", ms: 300 }, { do: "together", requests: Array.from({ length: 20 }, () => ({ path: "/" })) }, { expect: "status", is: 200 }, { expect: "running" }];
    const [t] = await run({ "server.py": server("held = bytearray(120_000_000)", 'time.sleep(0.2); self.wfile.write(b"ok")')["server.py"]!.replace("ThreadingHTTPServer((", "ThreadingHTTPServer.request_queue_size = 64\nThreadingHTTPServer((") }, [steps], PYTHON);
    expect([t!.message, t!.log]).toEqual(["", ""]);
  });

  it("is held when it forks without end, spins, floods its log or never listens", async () => {
    const began = Date.now();
    await run(server("def go():\n    while True:\n        try: os.fork()\n        except OSError: time.sleep(0.01)\nthreading.Thread(target=go, daemon=True).start()"), [OK], PYTHON);
    expect(spawnSync("pgrep", ["-u", "62000"]).status).toBe(1);
    const [spin] = await run(server("", "while True: pass"), [OK], PYTHON);
    expect(spin!.message).toContain("no answer in 5 seconds");
    const [flood] = await run(server("", 'print(("y" * 1000 + "\\n") * 5000); time.sleep(1.5)'), [OK], PYTHON);
    expect(flood!.log).toContain("its log passed 1 MB");
    const [mute, gone, broken] = await run({ "server.py": "import flask\n" }, [OK], PYTHON).then(async (a) => [(await run({ "server.py": "import time\ntime.sleep(60)\n" }, [OK], PYTHON))[0], a[0], (await run({ "server.py": "def f(:\n  pass\n" }, [OK], PYTHON))[0]] as const);
    expect(mute!.message).toBe('The server did not listen on os.environ["PORT"] in 10 seconds.');
    expect(gone!.message).toContain("There is no package flask here");
    expect(broken!.message).toContain("stopped before it was ready: SyntaxError");
    expect(Date.now() - began).toBeLessThan(55_000);
    expect(await stillWell()).toBe(true);
  });
});

/** SQLite comes with both languages; a project keeps what it must in a file of its own, and it is there after a restart. */
const NODE_SQL: WebFiles = {
  "server.js": `import { DatabaseSync } from "node:sqlite"; import { createServer } from "node:http";
const db = new DatabaseSync("shop.db"); db.exec("PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY)");
createServer((req, res) => { let status = 201; try { db.prepare("INSERT INTO seen VALUES (?)").run(req.url); } catch { status = 409; } res.writeHead(status).end(String(db.prepare("SELECT count(*) AS n FROM seen").get().n)); }).listen(process.env.PORT);`,
};
const PYTHON_SQL: WebFiles = {
  "server.py": `import os, sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
def db(): return sqlite3.connect("shop.db", timeout=5)
with db() as d: d.executescript("PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY)")
class H(BaseHTTPRequestHandler):
    def do_GET(self):
        status = 201
        with db() as d:
            try: d.execute("INSERT INTO seen VALUES (?)", (self.path,))
            except sqlite3.IntegrityError: status = 409
            n = d.execute("SELECT count(*) FROM seen").fetchone()[0]
        self.send_response(status); self.end_headers(); self.wfile.write(str(n).encode())
    def log_message(self, *a): pass
class S(ThreadingHTTPServer): request_queue_size = 64
S(("", int(os.environ["PORT"])), H).serve_forever()
`,
};
describe.runIf(gvisor)("SQLite under gVisor", { timeout: 60_000 }, () => {
  it.each([["Node", NODE_SQL, {}], ["Python", PYTHON_SQL, PYTHON]] as const)("keeps a row once, with ten requests at the same moment, and over a restart, in %s", async (_name, files, more) => {
    const same = Array.from({ length: 10 }, () => ({ path: "/a" }));
    const [t, next] = await run(files, [[{ do: "together", requests: same }, { expect: "status", is: 201, times: 1 }, { expect: "status", is: 409, times: 9 }, { do: "restart" }, { do: "request", path: "/a" }, { expect: "status", is: 409 }, { do: "request", path: "/b" }, { expect: "body", is: "2" }], [{ do: "request", path: "/a" }, { expect: "status", is: 201 }]], more);
    expect([t!.message, next!.message]).toEqual(["", ""]);
  });
});
