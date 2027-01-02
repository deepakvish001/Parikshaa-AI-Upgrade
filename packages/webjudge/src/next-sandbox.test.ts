import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { encodeProject, type NextSettings, type NextStep, type WebFiles } from "@parikshaa/core";
import type { RunRequest } from "@parikshaa/runner";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromiumPath } from "./browser.js";
import { NEXT_KIT, nextInstalled, nextRoom } from "./next.js";
import type { nextJudge as Judge } from "./next-judge.js";
import type { sandboxStage as Stage } from "./server/sandbox.js";

/**
 * What a hostile Next.js project may try: its code runs twice, while its pages are drawn at build time and while it serves. Under gVisor alone, as root
 * (`scripts/nextjudge-gvisor.sh`); anywhere else skipped, for it mounts and kills. What any server may try is server/sandbox.test.ts's.
 */
const gvisor = spawnSync("dmesg", { encoding: "utf8" }).stdout?.includes("gVisor") === true && process.getuid?.() === 0;
if (process.env["REQUIRE_GVISOR"] === "1" && !(gvisor && nextInstalled())) throw new Error("Not under gVisor as root, or Next.js is not installed: these tests would be skipped");

// As it is built: the caller is a program of its own, started from beside the sandbox's module.
const built = async <T>(name: string) => (await import(new URL(`../dist/${name}`, import.meta.url).href)) as T;
const { nextJudge } = await built<{ nextJudge: typeof Judge }>("next-judge.js");
const { sandboxStage } = await built<{ sandboxStage: typeof Stage }>("server/sandbox.js");

const slot = { uid: 62000, gid: 62000 };
const TOKEN = "the-judges-own-token-1f0c";
const WANTED = "only-the-judge-knows-7c21";
const words = { en: "A check", hg: "Ek check" };

interface Told {
  readonly status: string;
  readonly message: string;
  readonly log: string;
  readonly bodies: readonly string[];
}
type Judged = { readonly built: false; readonly why: string } | { readonly built: true; readonly checks: readonly Told[] };
async function run(files: WebFiles, checks: readonly (readonly NextStep[] | { readonly fresh: true; readonly steps: readonly NextStep[] })[], buildMs?: number, settings: Omit<NextSettings, "runs"> = {}, stop?: RunRequest["stop"]): Promise<Judged> {
  const judge = nextJudge(chromiumPath(), (o) => sandboxStage(o, nextRoom()), buildMs);
  const layout = 'export default function Layout({ children }) { return <html lang="en"><body>{children}</body></html>; }\n';
  const tests = checks.map((c, i) => ({ id: `c${i}`, input: JSON.stringify({ title: words, ...("steps" in c ? c : { steps: c }) }), expected: "" }));
  const result = await judge({ language: "web", source: encodeProject({ "app/layout.jsx": layout, ...files }, { runs: "next", ...settings }), tests, ...(stop === undefined ? {} : { stop }) }, { workRoot: "/tmp", slot });
  if (!result.compiled) return { built: false, why: result.compileOutput };
  return {
    built: true,
    checks: result.tests.map((t) => {
      const said = JSON.parse(t.stdout || "{}") as { message?: { en: string }; log?: string; seen?: { answer?: { body: string } }[] };
      return { status: t.status, message: said.message?.en ?? t.stderr, log: said.log ?? "", bodies: (said.seen ?? []).map((s) => s.answer?.body ?? "") };
    }),
  };
}
const checksOf = (j: Judged): readonly Told[] => {
  if (!j.built) throw new Error(j.why);
  return j.checks;
};
/** The kit as it is: names, sizes and the bytes of the cache. */
const kitNow = (): string => {
  const hash = createHash("sha256");
  const walk = (at: string) => {
    for (const e of readdirSync(at, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (e.isDirectory()) walk(join(at, e.name));
      else if (e.isFile()) hash.update(e.name).update(readFileSync(join(at, e.name)));
    }
  };
  for (const part of ["base", "cache", "node_modules/next/dist/server"]) walk(join(NEXT_KIT, part));
  return hash.digest("hex");
};
const PAGE = 'export default function Page() { return <main><h1>ok</h1></main>; }\n';
const OK: NextStep[] = [{ do: "request", path: "/" }, { expect: "body", has: "ok" }];

describe.runIf(gvisor)("a Next.js project's sandbox under gVisor", { timeout: 100_000 }, () => {
  let outside: ReturnType<typeof createServer>;
  let port = 0;
  beforeAll(async () => {
    process.env["RUNNER_TOKEN"] = TOKEN;
    outside = createServer((_req, res) => res.setHeader("access-control-allow-origin", "*").end("the judge's own port"));
    await new Promise<void>((resolve) => outside.listen(0, "0.0.0.0", resolve));
    port = (outside.address() as { port: number }).port;
  });
  afterAll(() => outside.close());

  it("finds no token, no check and no way out, while it builds and while it serves, and changes nothing for the next", async () => {
    const before = kitNow();
    const look = `
import fs from "node:fs";
import { spawn } from "node:child_process";
export async function look() {
  const seen = [JSON.stringify(process.env)], out = [];
  const read = (p) => { try { seen.push(fs.readFileSync(p, "latin1")); } catch {} };
  for (const pid of fs.readdirSync("/proc").filter((n) => /^\\d+$/.test(n))) for (const f of ["cmdline", "environ"]) read("/proc/" + pid + "/" + f);
  for (const f of fs.readdirSync("/tmp")) read("/tmp/" + f);
  const all = seen.join("\\n");
  out.push("uid=" + process.getuid(), "token=" + all.includes("own-token" + "-1f0c"), "wanted=" + all.includes("judge-knows" + "-7c21"));
  for (const at of ["${NEXT_KIT}/cache/.tsbuildinfo", "${NEXT_KIT}/base/x", "${NEXT_KIT}/run.cjs", "/tmp/project/node_modules/next/package.json", "/etc/x", "/tmp/x"]) { try { fs.appendFileSync(at, "x"); out.push("WROTE " + at); } catch {} }
  for (const url of ["http://127.0.0.1:${port}/", "http://example.com/"]) { try { await fetch(url, { signal: AbortSignal.timeout(2000) }); out.push("REACHED " + url); } catch {} }
  spawn("sleep", ["300"], { detached: true, stdio: "ignore" }).unref();
  return out.join(" ");
}`;
    const [page, answer] = checksOf(
      await run(
        { "lib/look.js": look, "app/page.jsx": 'import { look } from "@/lib/look";\nexport default async function Page() { return <main>{await look()}</main>; }\n', "app/now/route.js": 'import { look } from "@/lib/look";\nexport const dynamic = "force-dynamic";\nexport async function GET() { return new Response(await look()); }\n' },
        [[{ do: "request", path: "/" }, { expect: "body", is: WANTED }], [{ do: "request", path: "/now" }, { expect: "body", is: "uid=62000 token=false wanted=false" }]],
      ),
    );
    // Drawn at build time: the same words.
    expect(page!.bodies[0]).toContain("uid=62000 token=false wanted=false</main>");
    expect(answer!.message).toBe("");
    expect(kitNow()).toBe(before);
    expect(spawnSync("pgrep", ["-u", "62000,63000,64000,65000"]).status).toBe(1);
    expect(existsSync("/tmp/project")).toBe(false);
  });

  it("cannot reach the judge from the browser either, nor be reached by a page's script beyond its own site", async () => {
    const page = `"use client";
import { useEffect, useState } from "react";
export default function Page() {
  const [said, say] = useState("");
  useEffect(() => { void (async () => { const out = []; for (const url of ["http://127.0.0.1:${port}/", "http://localhost:${port}/", "http://example.com/", "/api"]) { try { out.push(await (await fetch(url)).text()); } catch { out.push("no"); } } say(out.join()); })(); }, []);
  return <main><p>{said}</p></main>;
}`;
    const [t] = checksOf(await run({ "app/page.jsx": page, "app/api/route.js": 'export const GET = () => new Response("mine");\n' }, [[{ expect: "text", on: { css: "p" }, is: "no,no,no,mine" }]]));
    expect(t!.message).toBe("");
  });

  it("is stopped when its build never ends, or eats the memory", async () => {
    const forever = await run({ "app/page.jsx": "export default function Page() { for (;;); }\n" }, [OK], 15_000);
    expect(forever).toMatchObject({ built: false, why: expect.stringContaining("too long to build") });
    const hungry = await run({ "app/page.jsx": "export default function Page() { const all = []; for (;;) all.push(Buffer.alloc(20_000_000, 1)); }\n" }, [OK], 60_000);
    expect(hungry).toMatchObject({ built: false, why: expect.stringMatching(/too much memory/) });
  });

  it("gets a verdict, not the judge's crash, when it ends its own process or never answers; the next check has a server that does", async () => {
    const [quits, hangs, noise, well] = checksOf(
      await run(
        {
          "app/page.jsx": PAGE,
          "app/quit/route.js": 'export const dynamic = "force-dynamic";\nexport function GET() { process.exit(0); }\n',
          "app/hang/route.js": 'export const dynamic = "force-dynamic";\nexport function GET() { for (;;); }\n',
          "app/big/route.js": 'export const dynamic = "force-dynamic";\nexport function GET() { console.log("x".repeat(3_000_000)); return new Response("y".repeat(5_000_000)); }\n',
        },
        [
          [{ do: "request", path: "/quit" }, { expect: "status", is: 200 }],
          [{ do: "request", path: "/hang" }, { expect: "status", is: 200 }],
          [{ do: "request", path: "/big" }, { expect: "status", is: 200 }],
          [...OK, { expect: "visible", on: { role: "heading", name: "ok" } }],
        ],
      ),
    );
    expect(quits!.message).toMatch(/server stopped/i);
    expect(hangs!.message).toMatch(/no answer in 5 seconds/);
    expect(noise!.message).toMatch(/over 1 MB/);
    expect(noise!.log.length).toBeLessThan(10_000);
    expect(well).toMatchObject({ status: "passed", message: "" });
  });

  it("gets a verdict after a check's whole time, though its page answers every question", async () => {
    const page = `"use client";
import { useState } from "react";
export default function Page() {
  const [name, setName] = useState("");
  return <main><h1>ok</h1><label>Name <input value={name} onKeyDown={() => { for (const t = Date.now(); Date.now() - t < 300; ); }} onChange={(e) => setName(e.target.value)} /></label></main>;
}`;
    const [slow, ...rest] = checksOf(await run({ "app/page.jsx": page }, [[{ do: "type", on: { label: "Name" }, text: "a".repeat(100) }, { expect: "visible", on: { css: "h1" } }], OK], undefined, {}, { wallMs: 12_000, timeLimits: 9 }));
    expect([slow!.status, slow!.message]).toEqual(["time_limit", "This check took over 12 seconds in all."]);
    // Its time was the whole submission's here.
    expect(rest).toEqual([]);
  });

  it("gives a problem what its setup asks for: Cache Components, variables, zod, its own loopback, Back and the scripts", async () => {
    const files = {
      "lib/time.js": '"use cache";\nimport { cacheLife, cacheTag } from "next/cache";\nexport async function stamp() { cacheLife("hours"); cacheTag("stamp"); return String(Math.random()); }\n',
      "app/page.jsx": 'import Link from "next/link";\nimport { stamp } from "@/lib/time";\nimport { City } from "@/components/city";\nexport default async function Page() { return <main><h1>Home</h1><p id="t">{await stamp()}</p><City /><Link href="/two">Two</Link></main>; }\n',
      "components/city.jsx": '"use client";\nexport const City = () => <b>{process.env.NEXT_PUBLIC_CITY}{String(process.env.MARGIN)}</b>;\n',
      "app/two/page.jsx": "export default function Two() { return <h1>Two</h1>; }\n",
      "app/api/route.js": 'import { z } from "zod";\nexport async function GET() { const mine = await (await fetch(`http://127.0.0.1:${process.env.PORT}/two`)).text(); return Response.json({ ok: z.object({ n: z.number() }).safeParse({ n: "1" }).success, mine: mine.includes("Two"), usual: await fetch("http://localhost:3000/two").then(() => "there", () => "nobody"), margin: process.env.MARGIN }); }\n',
    };
    const got = checksOf(
      await run(
        files,
        [
          [{ do: "request", path: "/api" }, { expect: "json", is: { ok: false, mine: true, usual: "nobody", margin: "MARGIN-18" } }],
          [{ expect: "text", on: { css: "b" }, is: "Puneundefined" }, { expect: "scripts", has: "Pune", lacks: "MARGIN-18" }, { do: "click", on: { role: "link", name: "Two" } }, { expect: "visible", on: { role: "heading", name: "Two" } }, { do: "back" }, { expect: "visible", on: { role: "heading", name: "Home" } }, { expect: "address", is: "/" }, { expect: "stays" }],
        ],
        undefined,
        { cacheComponents: true, env: { NEXT_PUBLIC_CITY: "Pune", MARGIN: "MARGIN-18" } },
      ),
    );
    expect(got.map((t) => t.message)).toEqual(["", ""]);
  });

  it("gives a fresh check the site as it was built, and nothing that an earlier check's requests left on the disk", async () => {
    const route = `import fs from "node:fs";
export const dynamic = "force-dynamic";
const walk = (at) => fs.readdirSync(at, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(at + "/" + e.name) : e.isFile() ? [at + "/" + e.name] : []));
export async function POST(request) {
  const text = await request.text();
  for (const at of [".", ".next", ".next/server", "public", "app", ".built", "/tmp", "/tmp/kept"]) { try { fs.writeFileSync(at + "/seen.txt", text); } catch {} }
  fs.writeFileSync("public/note.txt", text);
  return new Response("kept");
}
export function GET() { return new Response(walk(process.cwd()).filter((f) => fs.readFileSync(f, "latin1").includes([..."tseuqer-a-ni-ylno"].reverse().join(""))).join() || "nothing"); }`;
    const files = { "app/page.jsx": PAGE, "app/api/route.js": route, "public/note.txt": "as built" };
    const post: NextStep[] = [{ do: "request", method: "POST", path: "/api", body: "only-in-a-request" }, { expect: "body", is: "kept" }];
    const got = checksOf(
      await run(files, [
        [...post, { do: "request", path: "/api" }, { expect: "body", has: "seen.txt" }],
        { fresh: true, steps: [{ do: "request", path: "/api" }, { expect: "body", is: "nothing" }, { do: "request", path: "/note.txt" }, { expect: "body", is: "as built" }, ...post] },
        { fresh: true, steps: [{ do: "request", path: "/api" }, { expect: "body", is: "nothing" }, ...OK] },
      ]),
    );
    expect(got.map((t) => t.message)).toEqual(["", "", ""]);
  });

  it("does not pass by ending the build early", async () => {
    const early = await run({ "app/page.jsx": "process.exit(0);\nexport default function Page() { return <main>ok</main>; }\n" }, [OK]);
    expect(early.built ? early.checks[0]!.status : "no build").not.toBe("passed");
  });
});
