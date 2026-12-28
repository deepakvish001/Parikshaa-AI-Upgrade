import { spawnSync } from "node:child_process";
import type { ServerStep } from "@parikshaa/core";
import { describe, expect, it } from "vitest";
import { gvisor, run, server, OK, lines, stillWell } from "./hostile.js";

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
    expect(one!.status).toBe("wrong_answer");
    expect(one!.log).toContain("over 256 MB of memory");
    const kin = `for (let i = 0; i < 6; i++) spawn(process.execPath, ["-e", "const a = Buffer.alloc(6e7, 1); setInterval(() => a[0]++, 1000)"], { stdio: "ignore" });`;
    const [many] = await run(server(kin, "await new Promise((r) => setTimeout(r, 4000)); res.end('ok')"), [OK]);
    expect(many!.status).toBe("wrong_answer");
    expect(many!.log).toContain("over 256 MB of memory");
    expect(await stillWell()).toBe(true);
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
});
