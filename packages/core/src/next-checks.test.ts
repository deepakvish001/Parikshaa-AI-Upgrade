import { describe, expect, it } from "vitest";
import { nextCheckProblems, runNextCheck, type NextCheck, type NextHost, type NextPage } from "./next-checks.js";
import { isNextPath, isNextSource, nextFilesProblems } from "./next-project.js";
import { encodeProject } from "./server-project.js";
import { decodeWebFiles, webFileKind, webSetupProblems } from "./web-project.js";

const title = { en: "A check", hg: "Ek check" };
const LAYOUT = { path: "app/layout.tsx", content: "" };

describe("a Next.js problem's files", () => {
  it("are the App Router's, and none that would change our project", () => {
    for (const p of ["app/page.tsx", "app/api/items/[id]/route.ts", "app/(shop)/[...rest]/page.jsx", "app/@side/default.tsx", "app/[[...all]]/page.tsx", "app/_parts/row.module.css", "components/room-finder.tsx", "lib/db/store.ts", "public/logo.svg", "proxy.ts", "app/@modal/(.)photos/[id]/page.tsx", "app/(...)photos/page.tsx", "app/(..)[id]/page.tsx"]) expect([p, isNextPath(p)]).toEqual([p, true]);
    for (const p of ["package.json", "next.config.mjs", "tsconfig.json", ".env", "middleware.ts", "instrumentation.ts", "app/../next.config.ts", "/app/page.tsx", "app//page.tsx", "app/.next/x.js", "node_modules/next/index.js", "lib/a b.ts", "public/x.html", "app/[..]/page.tsx", "app/page.tsx\n"]) expect([p, isNextPath(p)]).toEqual([p, false]);
    expect(webFileKind("app/(shop)/[id]/page.tsx")).toBe("tsx");
    expect(nextFilesProblems({ "lib/a.ts": "", "lib/a.ts/b.ts": "" }).join()).toMatch(/lib\/a\.ts/);
  });

  it("need a layout and a page, and are not taken for another kind of project", () => {
    const setup = (files: object[], entry = "app/page.tsx") => webSetupProblems({ runs: "next", entry, allowNew: false, files });
    expect(setup([LAYOUT, { path: "app/page.tsx", content: "" }])).toEqual([]);
    expect(setup([{ path: "app/page.tsx", content: "" }]).join()).toMatch(/layout/);
    expect(setup([LAYOUT], "app/layout.tsx").join()).toMatch(/one page or route/);
    const sent = encodeProject({ "app/page.tsx": "x" }, { runs: "next" });
    expect([isNextSource(sent), isNextSource(encodeProject({ "index.html": "" }, null))]).toEqual([true, false]);
    expect(decodeWebFiles(sent, "next")).toEqual({ "app/page.tsx": "x" });
    expect(decodeWebFiles(sent)).toBeNull();
  });
});

describe("a Next.js problem's check", () => {
  const problems = (steps: unknown[], over: object = {}) => nextCheckProblems({ title, steps, ...over }).join("\n");
  it("takes the browser's steps, the server's and its own, each in its place", () => {
    const steps = [{ do: "request", method: "POST", path: "/api/items", json: { a: 1 }, save: { id: "$.id" } }, { expect: "status", is: 201 }, { do: "open", path: "/items/{{id}}" }, { expect: "address", is: "/items/{{id}}" }, { do: "click", on: { role: "link", name: "Back" } }, { expect: "stays" }, { expect: "source", file: "app/[id]/page.tsx", lacks: "use client" }];
    expect(problems(steps, { path: "/items", fresh: true, cookies: true, width: 400 })).toBe("");
    expect(problems([{ do: "open", path: "items" }, { expect: "fits" }])).toMatch(/step 1: do open/);
    expect(problems([{ do: "open", path: "/x/{{id}}" }, { expect: "fits" }])).toMatch(/step 1: {{id}}/);
    expect(problems([{ expect: "fits" }, { expect: "status", is: 200 }])).toMatch(/step 2: status: no request before it/);
    expect(problems([{ expect: "fits" }, { do: "click", on: {} }])).toMatch(/step 2: on/);
    expect(problems([{ expect: "db", in: "x", count: 1 }])).toMatch(/db is not for a Next/);
    expect(problems([{ do: "open", path: "/" }])).toMatch(/nothing is expected/);
    expect(problems([{ expect: "fits" }], { fresh: 1, seed: {} })).toMatch(/seed: not a field[^]*fresh/);
  });

  it("opens the page only when a step needs it, and fills saved names into the browser's steps", async () => {
    const did: string[] = [];
    let at = "/";
    const page = { open: (p: string) => (did.push(`open ${p}`), (at = p), Promise.resolve()), address: () => at, back: () => (did.push("back"), Promise.resolve()), scripts: () => "const city = 1", sleep: () => Promise.resolve() } as unknown as NextPage;
    const host: NextHost = { page: () => (did.push("page"), Promise.resolve(page)), send: (r) => (did.push(r[0]!.path), Promise.resolve([{ status: 201, headers: [], body: '{"id":7}' }])), restart: () => Promise.resolve(null), log: () => "", ended: () => null, sleep: () => Promise.resolve() };
    const check = (steps: unknown[]) => runNextCheck({ title, steps } as NextCheck, host, {}, 100);
    expect((await check([{ do: "request", path: "/api", save: { id: "$.id" } }, { expect: "status", is: 201 }])).ok).toBe(true);
    expect(did).toEqual(["/api"]);
    expect((await check([{ do: "request", path: "/api", save: { id: "$.id" } }, { do: "open", path: "/items/{{id}}" }, { expect: "address", is: "/items/7" }])).ok).toBe(true);
    expect(did).toContain("open /items/7");
    expect((await check([{ do: "back" }, { expect: "scripts", has: "city", lacks: "MARGIN" }])).ok).toBe(true);
    expect(did).toContain("back");
    expect(await check([{ expect: "scripts", lacks: "city" }])).toMatchObject({ ok: false, message: { en: expect.stringContaining("sent to the browser") } });
    expect(problems([{ expect: "scripts" }, { do: "back", on: 1 }])).toMatch(/scripts: has or lacks[^]*back has no on/);
    expect(await check([{ expect: "address", has: "nowhere" }])).toMatchObject({ ok: false, step: 0, message: { en: expect.stringContaining("/items/7") } });
  });
});
