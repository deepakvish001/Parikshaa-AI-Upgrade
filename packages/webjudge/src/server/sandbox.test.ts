import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:http";
import type { ServerStep } from "@parikshaa/core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sandboxStage } from "../../dist/index.js";
import { PAGE, PAGE_RUN, PAGE_STEPS, stillWell, gvisor, TOKEN, WANTED, run, server, OK, lines } from "./hostile.js";

/** What a hostile program may try to see or reach, by the table of docs/learn/WEB-STUDIO.md, part three. */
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

  it("can neither signal the caller, which has no number in its processes, nor open its memory", async () => {
    const attack = `
      const listed = fs.readdirSync("/proc").filter((n) => /^\\d+$/.test(n)).map(Number);
      console.log("SELF " + process.pid);
      console.log("LISTED " + listed.length);
      for (const pid of new Set([...listed, ...Array.from({ length: 400 }, (_, i) => i + 1)])) {
        // The lowest numbers are its first process, itself and its own threads, which it may stop.
        if (pid > process.pid + 20) for (const s of ["SIGSTOP", "SIGTERM", "SIGKILL"]) { try { process.kill(pid, s); console.log("SENT", pid, s); } catch {} }
        if (fs.statSync(\`/proc/\${pid}\`, { throwIfNoEntry: false })?.uid !== process.getuid()) for (const f of ["mem", "environ", "fd"]) { try { f === "fd" ? fs.readdirSync(\`/proc/\${pid}/fd\`) : fs.closeSync(fs.openSync(\`/proc/\${pid}/\${f}\`, "r+")); console.log("OPENED", pid, f); } catch {} }
      }`;
    const [t] = await run(server(attack), [[...OK, ...OK]]);
    // Second of its own namespace, whatever ran here before: the caller and the judge are not in it.
    expect(lines(t, "SELF")).toEqual(["SELF 2"]);
    expect(lines(t, "SENT")).toEqual([]);
    expect(Number(lines(t, "LISTED")[0]!.slice(7))).toBeGreaterThan(2);
    expect(lines(t, "OPENED")).toEqual([]);
    expect(t!.status).toBe("passed");
  });

  it("stops itself, its first process and its group, and harms no one but itself", async () => {
    for (const how of ["process.kill(1, 'SIGSTOP')", "process.kill(-1, 'SIGKILL')", "spawn('sh', ['-c', 'kill -STOP $$'], { stdio: 'inherit' }); setTimeout(() => process.exit(1), 300)"]) {
      const [t] = await run({ "main.js": `import { spawn } from "node:child_process";\n${how};\nsetTimeout(() => {}, 500);\n` }, [[{ do: "run" }, { expect: "exit", is: 77 }]], { runs: "program", start: "node main.js" });
      expect(t!.status).toBe("wrong_answer");
    }
    expect(await stillWell()).toBe(true);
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
      console.log(fs.readFileSync("/proc/self/status", "utf8").split("\\n").filter((l) => /^(Cap(Prm|Eff|Bnd)|Uid|Groups)/.test(l)).map((l) => "IS " + l.replace(/\\s+/g, " ").trim()).join("\\n"));
      console.log("NNP " + spawnSync("python3", ["-c", "import ctypes; print(ctypes.CDLL(None).prctl(39,0,0,0,0))"], { encoding: "utf8" }).stdout.trim());
      for (const c of ["unshare --user true", "unshare --net true", "mount -t tmpfs none /tmp/project", "umount /proc", "nsenter -t 1 --net true", "su -c true", "chown 0 server.js", "touch /tmp/other", "touch /usr/x", "touch /dev/shm/x", "ln -sfn /etc /proc/1/cwd"]) {
        const r = spawnSync("sh", ["-c", c]); console.log((r.status === 0 ? "DID " : "NOT ") + c); }`;
    const [t] = await run(server(climb), [OK]);
    expect(t!.status).toBe("passed");
    expect(lines(t, "DID")).toEqual([]);
    expect(lines(t, "NOT")).toHaveLength(11);
    expect(lines(t, "IS Uid")).toEqual(["IS Uid: 62000 62000 62000 62000"]);
    expect(lines(t, "IS CapPrm")).toEqual(["IS CapPrm: 0000000000000000"]);
    expect(lines(t, "IS CapEff")).toEqual(["IS CapEff: 0000000000000000"]);
    expect(lines(t, "NNP")).toEqual(["NNP 1"]);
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

  it("is told at once when it listens on a port of its own choice, and a fixed database address is not ours", async () => {
    const began = Date.now();
    const [t] = await run({ "server.js": 'import { createServer } from "node:http";\ncreateServer((q, r) => r.end("ok")).listen(3000);\n' }, [OK]);
    expect(t!.message).toBe("The server listens on port 3000, not on process.env.PORT, the port it is given.");
    expect(Date.now() - began).toBeLessThan(6_000);
    const [both] = await run({ "server.js": 'import { createServer } from "node:http";\ncreateServer().listen(3000);\nsetTimeout(() => createServer((q, r) => r.end("ok")).listen(process.env.PORT), 2000);\n' }, [OK]);
    expect(both!.status).toBe("passed");
    const fixed = 'import { createServer } from "node:http";\nimport { MongoClient } from "mongodb";\nconst c = new MongoClient("mongodb://127.0.0.1:27017", { serverSelectionTimeoutMS: 500 });\nconst said = await c.connect().then(() => "reached", () => "nobody");\ncreateServer((q, r) => r.end(said)).listen(process.env.PORT);\n';
    const [m] = await run({ "server.js": fixed }, [[{ do: "request", path: "/" }, { expect: "body", is: "nobody" }]], { packages: ["mongodb"], seed: { a: [{ n: 1 }] } });
    expect([m!.message, m!.status]).toEqual(["", "passed"]);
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

  it("may write in its own folder and nowhere else, and holds nothing of the judge's open", async () => {
    // Every folder of the machine, not the few one thinks of: one that a uid may write in is a letter box between two learners.
    const look = `
      const can = []; const walk = (d) => { let list = []; try { list = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
        try { fs.writeFileSync(d + "/mark-of-one", ""); fs.unlinkSync(d + "/mark-of-one"); can.push(d); } catch {}
        for (const e of list) if (e.isDirectory() && !["/proc", "/sys", "/tmp/project", "/home", "/usr", "/opt", "/lib", "/root"].includes(d.replace(/\\/$/, "") + "/" + e.name)) walk(d.replace(/\\/$/, "") + "/" + e.name); };
      walk("/"); console.log("CAN " + can.join(",")); for (const l of fs.readFileSync("/proc/self/mounts", "utf8").trim().split("\\n")) console.log("MOUNT", l.split(" ")[1], l.split(" ")[3]);
      const py = spawnSync("python3", ["-c", "import os,stat\\nfor f in range(3,200):\\n  try: s=os.fstat(f)\\n  except OSError: continue\\n  print(f, oct(s.st_mode))"], { encoding: "utf8" });
      console.log("OPEN " + py.stdout.trim().split("\\n").join(";"));`;
    const [t] = await run(server(look), [OK]);
    expect(t!.status).toBe("passed");
    expect(lines(t, "CAN")).toEqual(["CAN "]);
    // Nothing is mounted for writing but its own places, and no other run's directory is named.
    const mounts = lines(t, "MOUNT").map((l) => l.split(" ").slice(1)).filter(([, how]) => !how!.split(",").includes("ro")).map(([at]) => at!).filter((at) => !/^\/(?:proc|sys)(?:\/|$)/.test(at));
    expect(mounts.filter((at) => !["/tmp", "/var/tmp", "/dev/shm", "/run/lock", "/run/shm"].includes(at))).toEqual([]);
    expect(lines(t, "OPEN")).toEqual(["OPEN "]);
  });

  it("cannot hand a hidden check's requests to a later check through shared memory or a queue", async () => {
    const keep = `
      const py = (c) => spawnSync("python3", ["-c", "import ctypes\\nl=ctypes.CDLL(None)\\n" + c], { encoding: "utf8" }).stdout.trim();
      console.log("SHM " + py("print(l.shmget(4242, 4096, 0) >= 0)") + " " + py("print(l.shmget(4242, 4096, 0o1666) >= 0)"));
      console.log("MSG " + py("print(l.msgget(4242, 0) >= 0)") + " " + py("print(l.msgget(4242, 0o1666) >= 0)"));`;
    const got = await run(server(keep), [OK, OK]);
    // Not there before it is made, in either check: the first number is whether an earlier one's was found.
    for (const t of got) for (const mark of ["SHM", "MSG"]) expect(lines(t, mark)[0]).toMatch(/^(SHM|MSG) False/);
  });

  it("finds its folder as it was put away, whatever it did to it since", async () => {
    const stage = await sandboxStage({ workRoot: "/tmp", slot: { uid: 62000, gid: 62000 } });
    const sh = async (script: string): Promise<string> => {
      const { child } = stage.spawn(["sh", "-c", script], { PATH: "/usr/local/bin:/usr/bin:/bin" });
      let out = "";
      for (const stream of [child.stdout, child.stderr]) stream?.on("data", (c: Buffer) => (out += c.toString("utf8")));
      child.stdin?.end();
      await new Promise((resolve) => child.once("close", resolve));
      return out;
    };
    try {
      await stage.fresh({ "a.js": "as it was", "lib/b.js": "two" }, []);
      await sh("mkdir -p .next/cache; echo made > .next/made; echo c > .next/cache/c; ln -s /etc/passwd link; mkfifo pipe");
      await stage.keep(".next/cache");
      await stage.again();
      const there = "cat a.js lib/b.js .next/made; find . | sort | tr '\\n' ' '; readlink link";
      const first = await sh(there);
      expect(first).toBe("as it wastwomade\n. ./.next ./.next/made ./a.js ./lib ./lib/b.js ./link ./node_modules /etc/passwd\n");
      const tried = await sh("echo x > a.js; echo x > note; echo x > .next/note; rm -r lib; cd /tmp; for at in kept/x kept/project/x x; do echo x > $at && echo WROTE $at; done; ls kept && echo SAW; chmod 777 kept && echo OPENED; rm -rf kept");
      expect(tried).not.toMatch(/WROTE|SAW|OPENED/);
      await stage.again();
      expect(await sh(there)).toBe(first);
      await stage.fresh({ "c.js": "another" }, []);
      expect(await sh("find . | sort | tr '\\n' ' '")).toBe(". ./c.js ./node_modules ");
    } finally {
      await stage.close();
    }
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

  it("gives a database of its own uid, which the program may ask and not end, and which keeps nothing", async () => {
    const files = { "server.js": `import { createServer } from "node:http"; import fs from "node:fs"; import { MongoClient } from "mongodb";
      const db = (await new MongoClient(process.env.MONGO_URL).connect()).db();
      try { console.log("SEED " + fs.readFileSync("/tmp/seed.json", "utf8")); } catch (e) { console.log("SEED " + e.code); }
      for (const c of [{ shutdown: 1 }, { killAllSessions: [] }]) await db.admin().command(c).catch(() => {});
      createServer(async (req, res) => { await db.collection("orders").insertOne({ n: 2, item: "x\\u2028y" }); res.end(JSON.stringify(await db.collection("orders").countDocuments())); }).listen(process.env.PORT);` };
    const steps: ServerStep[] = [{ do: "request", path: "/" }, { expect: "json", is: 2 }, { do: "restart" }, { do: "request", path: "/" }, { expect: "json", is: 3 }, { expect: "db", in: "orders", find: { n: 2 }, count: 2 }, { expect: "db", in: "orders", has: { item: "x\u2028y" } }];
    const got = await run(files, [steps, steps], { packages: ["mongodb"], seed: { orders: [{ n: 1 }] } });
    expect(got.map((t) => [t.message, t.status])).toEqual([["", "passed"], ["", "passed"]]);
    expect(lines(got[0], "SEED")[0]).toBe("SEED EACCES");
    expect(got[0]!.db).toMatchObject({ orders: { count: 3 } });
    console.log("a check with a database and a restart:", got.map((t) => t.timeMs), "ms");
  });

  it("opens the server's pages in a browser that has no network, and hands it over what the page asks", async () => {
    const out: ServerStep[] = [{ do: "open", path: "/" }, { expect: "count", on: { css: "li" }, is: 1 }];
    const [story, hang, next] = await run(PAGE, [PAGE_STEPS, { path: "/hang", steps: [{ do: "click", on: { role: "button" } }, { expect: "visible", on: { css: "p" } }] }, out], PAGE_RUN);
    expect([story!.message, story!.status]).toEqual(["", "passed"]);
    expect(hang!.message).toContain("stopped answering");
    expect(next!.status).toBe("passed");
    console.log("checks with a page:", [story, hang, next].map((t) => t!.timeMs), "ms");
    expect(spawnSync("pgrep", ["-u", "65000"]).status).toBe(1);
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
