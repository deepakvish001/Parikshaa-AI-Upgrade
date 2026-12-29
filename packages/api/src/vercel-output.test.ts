import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { baseHeaders, notebookHeaders, pagePolicy, previewHeaders } from "./page-headers.js";
import { EDGE_HEADER, EDGE_SECRET_ENV, NOINDEX_HEADERS, rootFunction, vercelConfig, writeVercelOutput, type VercelRoute } from "./vercel-output.js";

/**
 * The clients on Vercel (docs/F1-GO-LIVE-PLAN.md §8, G0): Vercel's own route
 * matching is not run here, so the routes are walked in its order — header
 * routes that `continue`, then the first route with a destination — with the
 * same regular expressions it uses.
 */

const API = "https://api.staging.parikshaa.example";

/** What Vercel would do with a path, given which files exist. */
function route(routes: readonly VercelRoute[], path: string, files: ReadonlySet<string>) {
  const headers: Record<string, string> = {};
  let filesystem = false;
  for (const r of routes) {
    if (r.handle === "filesystem") {
      filesystem = true;
      if (files.has(path)) return { headers, dest: path };
      continue;
    }
    const m = new RegExp(r.src!).exec(path);
    if (m === null) continue;
    Object.assign(headers, r.headers ?? {});
    if (r.continue === true) continue;
    if (r.status !== undefined) return { headers, dest: null, status: r.status };
    return { headers, dest: r.dest!.replace("$1", m[1] ?? ""), afterFiles: filesystem };
  }
  return { headers, dest: null };
}

const FILES = new Set(["/index.html", "/assets/app-1a2b.js", "/sw.js", "/console/index.html", "/console/assets/console-9f.js", "/proctor-model/tiny_face_detector_model.bin"]);

describe("the Vercel routes", () => {
  const { routes } = vercelConfig(API);

  it("hand everything under /api to the API, before any file or shell", () => {
    expect(route(routes, "/api/invitations/redeem", FILES)).toMatchObject({ dest: `${API}/api/invitations/redeem`, afterFiles: false });
    expect(route(routes, "/api", FILES).dest).toBe(`${API}/api`);
    expect(route(routes, "/.well-known/assetlinks.json", FILES).dest).toBe(`${API}/.well-known/assetlinks.json`);
    // Not a prefix match: /apiary is the app's.
    expect(route(routes, "/apiary", FILES).dest).toBe("/index.html");
  });

  it("mark what they pass on with the edge secret, from Vercel's environment and never the build, and keep none of it cached", () => {
    for (const path of ["/api/", "/.well-known/assetlinks.json"]) {
      const proxy = routes.find((r) => r.dest?.startsWith(`${API}/`) === true && new RegExp(r.src!).test(path))!;
      expect(proxy.transforms).toEqual([{ type: "request.headers", op: "set", target: { key: EDGE_HEADER }, args: `$${EDGE_SECRET_ENV}`, env: [EDGE_SECRET_ENV] }]);
      expect(proxy.headers).toEqual({ "x-vercel-enable-rewrite-caching": "0" });
    }
    expect(JSON.stringify(vercelConfig(API))).not.toMatch(/[0-9a-f]{64}/);
  });

  it("let the CDN keep one API answer, a Learn picture at its open address, and no signed one (plan P23, F3-A5)", () => {
    const sha = "0123456789abcdef".repeat(4);
    for (const name of [`${sha}.webp`, `${sha}-800.webp`]) {
      const open = routes.find((r) => r.dest !== undefined && new RegExp(r.src!).test(`/api/learn-media/${name}`))!;
      expect(route(routes, `/api/learn-media/${name}`, FILES).dest).toBe(`${API}/api/learn-media/${name}`);
      expect(open.headers).toEqual({ "x-vercel-enable-rewrite-caching": "1" });
      expect(open.transforms).toEqual([{ type: "request.headers", op: "set", target: { key: EDGE_HEADER }, args: `$${EDGE_SECRET_ENV}`, env: [EDGE_SECRET_ENV] }]);
    }
    for (const path of [`/api/learn-media/s/${sha}.webp`, `/api/learn-media/${sha}.png`, `/api/learn-media/${sha.toUpperCase()}.webp`, `/api/learn-media/${sha}.webp/x`, "/api/learn-media/"]) {
      expect(route(routes, path, FILES), path).toMatchObject({ dest: `${API}${path}`, headers: { "x-vercel-enable-rewrite-caching": "0" } });
    }
  });

  it("hand a learner's page and its cards to the API, kept by nobody, with the exam app's policy (no script but ours), whether or not a site is at the root", () => {
    for (const on of [routes, vercelConfig(API, { rootSite: true, noindex: true }).routes])
      for (const path of ["/u/asha-r", "/u/asha-r/card.png", "/u/Asha"]) {
        const got = route(on, path, FILES);
        expect(got, path).toMatchObject({ dest: `${API}/api${path}`, afterFiles: false, headers: { "x-vercel-enable-rewrite-caching": "0", "content-security-policy": pagePolicy("/") } });
        expect(on.find((r) => r.dest === `${API}/api/$1` && new RegExp(r.src!).test(path))!.transforms).toHaveLength(1);
      }
    // Not a prefix match: these stay the app's.
    for (const path of ["/u", "/users/asha", "/practice/nit/u/asha"]) expect(route(routes, path, FILES).dest, path).toBe("/index.html");
  });

  it("serve built files, and each client's shell for its deep links", () => {
    expect(route(routes, "/assets/app-1a2b.js", FILES).dest).toBe("/assets/app-1a2b.js");
    expect(route(routes, "/console/assets/console-9f.js", FILES).dest).toBe("/console/assets/console-9f.js");
    expect(route(routes, "/console/", FILES).dest).toBe("/console/index.html");
    expect(route(routes, "/console", FILES).dest).toBe("/console/index.html");
    expect(route(routes, "/console/exams/java-1", FILES).dest).toBe("/console/index.html");
    expect(route(routes, "/practice/nit/problems/sum", FILES).dest).toBe("/index.html");
    expect(route(routes, "/", FILES).dest).toBe("/index.html");
  });

  it("send the API's own security headers, and each page's policy", () => {
    const candidate = route(routes, "/", FILES).headers;
    expect(candidate).toMatchObject(baseHeaders({ hsts: true }));
    expect(candidate["content-security-policy"]).toBe(pagePolicy("/"));
    expect(candidate["content-security-policy"]).not.toContain("razorpay");
    expect(route(routes, "/console/billing", FILES).headers["content-security-policy"]).toBe(pagePolicy("/console/"));
    expect(route(routes, "/practice/nit", FILES).headers["content-security-policy"]).toContain("https://*.razorpay.com");
    expect(route(routes, "/console/assets/console-9f.js", FILES).headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    expect(route(routes, "/index.html", FILES).headers["cache-control"]).toBeUndefined();
  });

  it("send Code Studio's preview page with its own policy, as the API does", () => {
    const { headers, dest } = route(routes, "/studio-preview.html", new Set([...FILES, "/studio-preview.html"]));
    expect(dest).toBe("/studio-preview.html");
    expect(headers).toMatchObject(previewHeaders({}));
    expect(route(routes, "/studio-previewxhtml", FILES).headers["x-frame-options"]).toBe("DENY");
  });

  it("send a notebook's frame with its own policy, and Python's files to keep for good; one that is missing is a 404, never a page", () => {
    const files = new Set([...FILES, "/notebook-frame.html", "/python/1.2.3/pyodide.js", "/labs/mandi.csv"]);
    const frame = route(routes, "/notebook-frame.html", files);
    expect(frame.dest).toBe("/notebook-frame.html");
    expect(frame.headers).toMatchObject(notebookHeaders({}));
    const python = route(routes, "/python/1.2.3/pyodide.js", files);
    expect([python.dest, python.headers["cache-control"]]).toEqual(["/python/1.2.3/pyodide.js", "public, max-age=31536000, immutable"]);
    // A table may be corrected under its name.
    expect(route(routes, "/labs/mandi.csv", files).headers["cache-control"]).toBeUndefined();
    for (const gone of ["/python/1.2.3/none.whl", "/labs/none.csv"]) expect(route(routes, gone, files), gone).toMatchObject({ dest: null, status: 404 });
  });

  it("serve the face check's model as files kept a year, and a missing one as a 404, never the page's shell", () => {
    const found = route(routes, "/proctor-model/tiny_face_detector_model.bin", FILES);
    expect(found.dest).toBe("/proctor-model/tiny_face_detector_model.bin");
    expect(found.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    expect(route(routes, "/proctor-model/no-such-weights.bin", FILES)).toMatchObject({ dest: null, status: 404 });
  });

  it("keep staging out of search engines on every response, pages, files and the API alike, and leave production indexed", () => {
    const staging = vercelConfig(API, { noindex: true }).routes;
    for (const path of ["/", "/practice/demo/lessons/arrays-intro", "/console/", "/assets/app-1a2b.js", "/api/health", "/.well-known/assetlinks.json"]) {
      expect(route(staging, path, FILES).headers["x-robots-tag"]).toBe("noindex, nofollow");
      expect(route(routes, path, FILES).headers["x-robots-tag"]).toBeUndefined();
    }
    expect(NOINDEX_HEADERS).toEqual({ "x-robots-tag": "noindex, nofollow" });
    // Nothing else moves: the same destinations, and the same headers besides this one.
    for (const path of ["/", "/console/billing", "/api/invitations/redeem", "/assets/app-1a2b.js"]) {
      const { ["x-robots-tag"]: robots, ...rest } = route(staging, path, FILES).headers;
      expect(robots).toBe("noindex, nofollow");
      expect(rest).toEqual(route(routes, path, FILES).headers);
      expect(route(staging, path, FILES).dest).toBe(route(routes, path, FILES).dest);
    }
    expect(vercelConfig(API, { noindex: false })).toEqual(vercelConfig(API));
  });

  it("take an HTTPS origin only", () => {
    expect(() => vercelConfig("http://api.example.in")).toThrow(/HTTPS/);
    expect(() => vercelConfig(`${API}/api`)).toThrow(/without a path/);
    expect(vercelConfig(`${API}/`).routes.find((r) => r.src === "^/api(/.*)?$")?.dest).toBe(`${API}/api$1`);
  });
});

describe("the Vercel output", () => {
  it("puts the app at the root and the console under /console, with the routes beside them", async () => {
    const dir = await mkdtemp(join(tmpdir(), "vercel-"));
    for (const [client, file] of [["web", "index.html"], ["console", "index.html"]] as const) {
      await mkdir(join(dir, client, "assets"), { recursive: true });
      await writeFile(join(dir, client, file), `<title>${client}</title>`);
    }
    const out = join(dir, ".vercel", "output");
    await writeVercelOutput({ web: join(dir, "web"), console: join(dir, "console"), out, apiOrigin: API });
    expect(await readFile(join(out, "static", "index.html"), "utf8")).toBe("<title>web</title>");
    expect(await readFile(join(out, "static", "console", "index.html"), "utf8")).toBe("<title>console</title>");
    expect(JSON.parse(await readFile(join(out, "config.json"), "utf8"))).toEqual(vercelConfig(API));
    await writeVercelOutput({ web: join(dir, "web"), console: join(dir, "console"), out, apiOrigin: API, noindex: true });
    expect(JSON.parse(await readFile(join(out, "config.json"), "utf8"))).toEqual(vercelConfig(API, { noindex: true }));
    // A copy of the site says so in robots.txt by itself, however the API is set; the real one leaves it to the API.
    expect(await readFile(join(out, "static", "robots.txt"), "utf8")).toBe("User-agent: *\nDisallow: /\n");
    const copy = vercelConfig(API, { noindex: true, rootSite: true }).routes;
    expect(route(copy, "/robots.txt", new Set([...FILES, "/robots.txt"])).dest).toBe("/robots.txt");
    expect(route(copy, "/sitemap.xml", FILES).dest).toBe(`${API}/api/sitemap.xml`);
    await expect(writeVercelOutput({ web: join(dir, "nothing"), console: join(dir, "console"), out, apiOrigin: API })).rejects.toThrow(/build:clients/);
  });
});

describe("the outside pages (TP8, learn-public.ts)", () => {
  const plain = vercelConfig(API).routes;
  const rooted = vercelConfig(API, { rootSite: true }).routes;

  it("hands a site's pages to the API, and leaves the root alone until a site has it", () => {
    expect(route(plain, "/site/demo/blog/two-pointers", FILES)).toMatchObject({ dest: `${API}/api/site/demo/blog/two-pointers`, headers: { "content-security-policy": pagePolicy("/") } });
    for (const path of ["/", "/blog", "/pricing", "/robots.txt"]) expect(route(plain, path, FILES).dest, path).toBe("/index.html");
    expect(plain.some((r) => r.middlewarePath !== undefined)).toBe(false);
  });

  it("with a site at the root, hands over its pages and asks for the landing page at / alone", () => {
    for (const path of ["blog", "blog/two-pointers", "pricing", "hall-of-fame", "terms", "privacy-policy", "refund-policy", "sitemap.xml", "robots.txt"]) expect(route(rooted, `/${path}`, FILES).dest, path).toBe(`${API}/api/${path}`);
    for (const path of ["/", "/exam", "/blogs", "/privacy", "/practice/demo/blog"]) expect(route(rooted, path, FILES).dest, path).toBe("/index.html");
    // The page the root's function asks for may be kept by the CDN; nothing else of the API's is, and not where no site has the root.
    const kept = { "x-vercel-enable-rewrite-caching": "1" };
    expect(route(rooted, "/api/site-root", FILES)).toMatchObject({ dest: `${API}/api/site-root`, headers: kept });
    expect(route(rooted, "/api/health", FILES).headers).not.toMatchObject(kept);
    expect(route(plain, "/api/site-root", FILES).headers).not.toMatchObject(kept);
    expect(rooted.filter((r) => r.middlewarePath !== undefined)).toEqual([{ src: "^/$", middlewarePath: "_middleware", continue: true }]);
  });

  it("the root's function shows a landing page that is there, and otherwise lets the exam app open", async () => {
    const root = ((await import(`data:text/javascript,${encodeURIComponent(rootFunction())}`)) as { default: (r: Request) => Promise<Response> }).default;
    const asked: string[] = [];
    const answers = (make: () => Response | Promise<Response>) => {
      vi.stubGlobal("fetch", async (url: URL) => {
        asked.push(String(url));
        return make();
      });
    };
    const page = () => new Response("<h1>Hello</h1>", { headers: { "content-type": "text/html; charset=utf-8" } });
    const goesOn = async (url: string, init?: RequestInit) => (await root(new Request(url, init))).headers.get("x-middleware-next") === "1";
    try {
      answers(page);
      const shown = await root(new Request("https://x.test/?utm_source=a"));
      expect(await shown.text()).toBe("<h1>Hello</h1>");
      expect(shown.headers.get("content-security-policy")).toBe(pagePolicy("/"));
      // Without the campaign's words: one page for all, so the CDN's copy serves every visit.
      expect(asked).toEqual(["https://x.test/api/site-root"]);
      // An invitation is never held up, and nothing is asked.
      expect(await goesOn("https://x.test/?invite=a.b.c")).toBe(true);
      // The landing page has no second language to ask for.
      expect(await goesOn("https://x.test/?lang=hg")).toBe(true);
      expect(await goesOn("https://x.test/", { method: "POST" })).toBe(true);
      expect(asked).toHaveLength(1);
      for (const make of [() => new Response("{}", { status: 404 }), () => Response.json({}), () => Promise.reject(new Error("down"))]) {
        answers(make);
        expect(await goesOn("https://x.test/")).toBe(true);
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
