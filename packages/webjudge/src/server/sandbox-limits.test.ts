import { spawnSync } from "node:child_process";
import type { ServerStep } from "@parikshaa/core";
import { describe, expect, it } from "vitest";
import { gvisor, run, said, server, OK, lines, stillWell } from "./hostile.js";

/** What a hostile program may try to use up: processes, memory, disk, time and the log. */
describe.runIf(gvisor)("a server's limits under gVisor", { timeout: 60_000 }, () => {
  it("is held when it forks without end", async () => {
    const bomb = `const go = () => { try { const c = spawn("sh", ["-c", "f() { f | f & f | f & }; f; sleep 30"], { detached: true, stdio: "ignore" }); c.on("error", () => {}); } catch {} }; for (let i = 0; i < 20; i++) go();`;
    const began = Date.now();
    await run(server(bomb), [OK, OK]);
    expect(Date.now() - began).toBeLessThan(45_000);
    expect(spawnSync("pgrep", ["-u", "62000"]).status).toBe(1);
    expect(await stillWell()).toBe(true);
  });

  it("is ended when it fills the memory, alone or with children", async () => {
    const [one] = await run(server("", "const a = []; for (;;) { a.push(Buffer.alloc(8e6, 1)); await new Promise((r) => setTimeout(r, 5)); }"), [OK]);
    expect(said(one)).toContain("over 192 MB of memory");
    expect(one!.status).toBe("wrong_answer");
    const kin = `for (let i = 0; i < 6; i++) spawn(process.execPath, ["-e", "const a = Buffer.alloc(6e7, 1); setInterval(() => a[0]++, 1000)"], { stdio: "ignore" });`;
    const [many] = await run(server(kin, "await new Promise((r) => setTimeout(r, 4000)); res.end('ok')"), [OK]);
    expect(said(many)).toContain("over 192 MB of memory");
    expect(many!.status).toBe("wrong_answer");
    // Memory shared without a file is its own too, and hides from a count of private pages.
    const shared = `spawn("python3", ["-c", "import mmap,time\\nm=mmap.mmap(-1,400<<20)\\nfor i in range(0,400<<20,4096): m[i]=1\\ntime.sleep(9)"], { stdio: "ignore" });`;
    const [hid] = await run(server(shared, "await new Promise((r) => setTimeout(r, 4000)); res.end('ok')"), [OK]);
    expect(said(hid)).toContain("over 192 MB of memory");
    expect(await stillWell()).toBe(true);
  });

  it("is counted what it has written and then closed for writing, and is given no memory that nobody has mapped", async () => {
    const closed = `
import ctypes, os, sys, time
libc = ctypes.CDLL(None)
libc.mmap.restype = ctypes.c_void_p
at = os.path.realpath(sys.executable)
size = os.path.getsize(at) & ~4095
fd = os.open(at, os.O_RDONLY)
for _ in range(400_000_000 // size):
    m = libc.mmap(None, ctypes.c_size_t(size), 3, 2, fd, ctypes.c_long(0))
    ctypes.memset(m, 1, size)
    libc.mprotect(ctypes.c_void_p(m), ctypes.c_size_t(size), 1)
time.sleep(9)`;
    const [hid] = await run({ ...server('spawn("python3", ["closed.js"], { stdio: "ignore" });', "await new Promise((r) => setTimeout(r, 4000)); res.end('ok')"), "closed.js": closed }, [OK]);
    expect(said(hid)).toContain("over 192 MB of memory");
    const unmapped = `
import ctypes, os
libc = ctypes.CDLL(None, use_errno=True)
try: os.memfd_create("x"); print("GOT memfd")
except OSError: print("NO memfd")
print("NO shm" if libc.shmget(0, 4096, 0o1600) < 0 else "GOT shm")`;
    const [none] = await run({ ...server('const out = spawnSync("python3", ["unmapped.js"], { encoding: "utf8" }); console.log(out.stdout + out.stderr);'), "unmapped.js": unmapped }, [OK]);
    expect([none!.status, ...lines(none, "NO"), ...lines(none, "GOT")]).toEqual(["passed", "NO memfd", "NO shm"]);
    expect(await stillWell()).toBe(true);
  });

  it("cannot fill the machine through its database, nor the judge through what the database tells it", async () => {
    const db = `import { MongoClient } from "mongodb"; import { createServer } from "node:http"; const db = (await new MongoClient(process.env.MONGO_URL).connect()).db();`;
    const more = { packages: ["mongodb"] as const, seed: { a: [{ n: 1 }] } };
    // `/full` is answered once the database is gone, or after four seconds: how fast it fills is the machine's business. One
    // small buffer, sent again and again: the program itself stays far from its own limit.
    const endless = `import { MongoClient } from "mongodb"; import { createServer } from "node:http"; const db = (await new MongoClient(process.env.MONGO_URL, { serverSelectionTimeoutMS: 500 }).connect()).db();
      const pause = (ms) => new Promise((next) => setTimeout(next, ms)); let gone = false; const b = Buffer.alloc(4e6, 1);
      createServer(async (q, r) => {
        if (q.url === "/full") { for (let i = 0; i < 40 && !gone; i++) await pause(100); return r.end("ok"); }
        r.end("ok");
        while (!gone) { await db.collection("x").insertOne({ b }).catch(() => db.command({ ping: 1 }).catch(() => { gone = true; })); await pause(1); }
      }).listen(process.env.PORT);`;
    const [full] = await run({ "server.js": endless }, [[...OK, ...Array.from({ length: 4 }, () => ({ do: "request", path: "/full" }) as const), { expect: "db", in: "a", count: 1 }]], more);
    expect(`${full!.message} ${full!.log}`).toContain("The database did not answer");
    const wide = `${db} createServer(async (q, r) => { for (let i = 0; i < 12; i++) await db.collection("c" + i).insertOne({ t: "x".repeat(2_000_000) }); await db.collection("big").insertOne({ t: "x".repeat(6_000_000) }); r.end("ok"); }).listen(process.env.PORT);`;
    const [big, small] = await run({ "server.js": wide }, [[...OK, { expect: "db", in: "big", count: 1 }], [...OK, { expect: "db", in: "a", count: 1 }]], more);
    expect(big!.message).toContain("over 4 MB");
    expect(small!.status).toBe("passed");
    expect(JSON.stringify(small!.db).length).toBeLessThan(40_000);
    expect(await stillWell()).toBe(true);
  });

  it("may take most of its memory: Node's own program, the same for all, is not counted to it", async () => {
    const [much, hashes] = await run(server("globalThis.held = Buffer.alloc(9e7, 1);", `const { scryptSync } = await import("node:crypto"); for (let i = 0; i < 5; i++) scryptSync("sunday-rotis", "salt" + i, 32); res.end("ok")`), [[{ do: "wait", ms: 500 }, ...OK, { expect: "running" }], [...OK, ...OK, ...OK, { expect: "running" }]]);
    expect([much!.message, much!.log, hashes!.message, hashes!.log]).toEqual(["", "", "", ""]);
  });

  it("may start two more Node processes, or four threads", async () => {
    const me = `import { isMainThread, Worker } from "node:worker_threads"; import cluster from "node:cluster"; import { fork } from "node:child_process"; import { fileURLToPath } from "node:url"; import http from "node:http"; const me = fileURLToPath(import.meta.url); const serve = () => http.createServer((q, r) => r.end("ok")).listen(process.env.PORT); const idle = () => setInterval(() => {}, 1000);`;
    const steps: ServerStep[] = [{ do: "wait", ms: 1000 }, ...OK, { expect: "running" }];
    for (const body of ["if (cluster.isPrimary) { cluster.fork(); cluster.fork(); } else serve();", "if (process.argv[2]) idle(); else { fork(me, ['c']); fork(me, ['c']); serve(); }", "if (!isMainThread) idle(); else { for (let i = 0; i < 4; i++) new Worker(me); serve(); }"]) {
      const [t] = await run({ "server.js": `${me}\n${body}\n` }, [steps]);
      expect([body, t!.message, t!.log]).toEqual([body, "", ""]);
    }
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
    expect(await stillWell()).toBe(true);
  });

  it("has the same five seconds for an answer that comes a drop at a time, or whose headers never end", async () => {
    const drip = `
      const every = (s, ms, text) => { const t = setInterval(() => s.destroyed ? clearInterval(t) : s.write(text), ms); };
      net.createServer((s) => { s.on("error", () => {}); s.once("data", (d) => { const path = d.toString().split(" ")[1];
        if (path === "/body") { s.write("HTTP/1.1 200 OK\\r\\ncontent-length: 100000\\r\\n\\r\\n"); every(s, 50, "x"); }
        else if (path === "/status") { s.write("HTTP/1.1 200 "); every(s, 50, "O"); }
        else { s.write("HTTP/1.1 200 OK\\r\\n"); every(s, 1, "a: b\\r\\n".repeat(50)); } }); }).listen(process.env.PORT);`;
    const began = Date.now();
    const got = await run({ "server.js": `import net from "node:net";\n${drip}` }, ["/body", "/status", "/headers"].map((path): ServerStep[] => [{ do: "request", path }, { expect: "status", is: 200 }]));
    expect(got.slice(0, 2).map((t) => t.message)).toEqual([expect.stringContaining("no answer in 5 seconds"), expect.stringContaining("no answer in 5 seconds")]);
    expect(got[2]!.status).toBe("wrong_answer");
    expect(Date.now() - began).toBeLessThan(25_000);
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
    expect(mute!.status).toBe("time_limit");
  });
});
