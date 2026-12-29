import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { freshDatabase, wire } from "./testing/harness.js";

/**
 * Serving both client bundles from the API process.
 *
 * Hermetic: the roots are stand-in directories rather than the real builds, so
 * this tests the wiring and the fallback rules rather than whichever bundle
 * happens to be on disk.
 */

let db: PGlite;
let app: FastifyInstance;

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);

  const root = await mkdtemp(join(tmpdir(), "parikshaa-clients-"));
  const web = join(root, "web");
  const consoleRoot = join(root, "console");
  await mkdir(web);
  await mkdir(consoleRoot);
  await writeFile(join(web, "index.html"), "<!doctype html><title>candidate</title>");
  await writeFile(join(web, "studio-preview.html"), "<!doctype html><title>preview</title>");
  await writeFile(join(web, "notebook-frame.html"), "<!doctype html><title>notebook</title>");
  await mkdir(join(web, "python"));
  await writeFile(join(web, "python", "pyodide.js"), "1\n");
  await writeFile(join(consoleRoot, "index.html"), "<!doctype html><title>console</title>");
  await mkdir(join(web, "assets"));
  await writeFile(join(web, "assets", "app.js"), "export const x = 1;\n");

  ({ app } = await wire(sql, { client: {} as unknown as Anthropic, server: { clients: { web, console: consoleRoot } } }));
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const html = { accept: "text/html" };

describe("serving the clients", () => {
  it("serves the candidate app at the root", async () => {
    const res = await app.inject({ method: "GET", url: "/", headers: html });

    expect(res.statusCode).toBe(200);
    expect(res.payload).toContain("candidate");
  });

  it("serves the console under /console", async () => {
    const res = await app.inject({ method: "GET", url: "/console/", headers: html });

    expect(res.statusCode).toBe(200);
    expect(res.payload).toContain("console");
  });

  it("serves static assets", async () => {
    const res = await app.inject({ method: "GET", url: "/assets/app.js" });

    expect(res.statusCode).toBe(200);
    expect(res.payload).toContain("export const x");
  });

  it("returns each app's shell for a deep link into it", async () => {
    // Both clients hold their own view state, so a reload on any path must get
    // the shell back rather than a 404.
    const candidate = await app.inject({ method: "GET", url: "/some/deep/path", headers: html });
    expect(candidate.payload).toContain("candidate");

    const staff = await app.inject({ method: "GET", url: "/console/exams/exam-1", headers: html });
    expect(staff.payload).toContain("console");
  });

  it("gives a browser the web app at a practice site's address, and the app its JSON under /api", async () => {
    // /practice/<site> is both a page and an API route (ROADMAP §15).
    const page = await app.inject({ method: "GET", url: "/practice/nit-practice/problems/two-sum", headers: html });
    expect(page.statusCode).toBe(200);
    expect(page.payload).toContain("candidate");

    const api = await app.inject({ method: "GET", url: "/api/practice/nit-practice", headers: html });
    expect(api.statusCode).toBe(404);
    expect(api.json().error).toBe("not_found");
  });

  it("sends every page with a policy that runs only this origin's scripts, and never in a frame (ROADMAP §11)", async () => {
    const candidate = await app.inject({ method: "GET", url: "/", headers: html });
    const csp = String(candidate.headers["content-security-policy"]);
    expect(csp).toContain("script-src 'self';");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain("razorpay");
    expect(candidate.headers["x-frame-options"]).toBe("DENY");
    expect(candidate.headers["referrer-policy"]).toBe("no-referrer");
    expect(candidate.headers["x-content-type-options"]).toBe("nosniff");
    // No other site that opened this page can reach into it.
    expect(candidate.headers["cross-origin-opener-policy"]).toBe("same-origin");
    // Proctoring takes photos and listens for voices on this origin; nothing framed or elsewhere may.
    expect(candidate.headers["permissions-policy"]).toBe(
      'camera=(self), microphone=(self), geolocation=(), payment=(self), display-capture=(self), fullscreen=(self "https://www.youtube-nocookie.com" "https://player.vimeo.com"), screen-wake-lock=(self), keyboard-map=(self)',
    );

    // The console's Billing page opens Razorpay Checkout; the candidate's page never can.
    const staff = await app.inject({ method: "GET", url: "/console/", headers: html });
    expect(String(staff.headers["content-security-policy"])).toContain("script-src 'self' https://*.razorpay.com");
    // So does a practice site's page, where learners buy Plus.
    const practice = await app.inject({ method: "GET", url: "/practice/nit-practice/plus", headers: html });
    expect(String(practice.headers["content-security-policy"])).toContain("frame-src https://*.razorpay.com");
    // And frames a lesson's video from the privacy-friendly players only (TP1 L3).
    const lesson = await app.inject({ method: "GET", url: "/practice/nit-practice/lessons/two-pointers", headers: html });
    expect(String(lesson.headers["content-security-policy"])).toContain("frame-src https://*.razorpay.com https://www.youtube-nocookie.com https://player.vimeo.com 'self';");
    expect(String(staff.headers["content-security-policy"])).not.toContain("youtube");

    // JSON carries the plain headers, not a page's policy.
    const api = await app.inject({ method: "GET", url: "/health" });
    expect(api.headers["content-security-policy"]).toBeUndefined();
    expect(api.headers["referrer-policy"]).toBe("no-referrer");
  });

  it("sends Code Studio's preview page with a policy of its own, which a page of this site may frame", async () => {
    const preview = await app.inject({ method: "GET", url: "/studio-preview.html", headers: html });
    expect(preview.payload).toContain("preview");
    expect(String(preview.headers["content-security-policy"])).toMatch(/^sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' blob:;.*frame-ancestors 'self'$/);
    expect(preview.headers["x-frame-options"]).toBe("SAMEORIGIN");
    // The copy a browser has is the newest: it is told so with the same headers, not the site's own.
    const again = await app.inject({ method: "GET", url: "/studio-preview.html", headers: { ...html, "if-none-match": String(preview.headers["etag"]) } });
    expect(again.statusCode).toBe(304);
    for (const name of ["x-frame-options", "content-security-policy", "permissions-policy"]) expect(again.headers[name], name).toBe(preview.headers[name]);
  });

  it("sends a notebook's frame with a policy of its own too, and Python's files to keep for good; a missing one is no page", async () => {
    const frame = await app.inject({ method: "GET", url: "/notebook-frame.html", headers: html });
    expect(String(frame.headers["content-security-policy"])).toMatch(/^sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:;.*connect-src 'none';.*frame-ancestors 'self'$/);
    expect(frame.headers["x-frame-options"]).toBe("SAMEORIGIN");
    const python = await app.inject({ method: "GET", url: "/python/pyodide.js" });
    expect(python.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    const gone = await app.inject({ method: "GET", url: "/python/none.whl" });
    expect([gone.statusCode, gone.headers["cache-control"]]).toEqual([404, undefined]);
  });

  it("still answers API routes rather than the shell", async () => {
    const health = await app.inject({ method: "GET", url: "/health" });
    expect(health.json()).toEqual({ ok: true });

    // An unauthenticated API call must fail as an API call, not silently
    // return HTML that a client would try to parse as JSON.
    const unauthorized = await app.inject({ method: "GET", url: "/attempts/me" });
    expect(unauthorized.statusCode).toBe(401);
    expect(unauthorized.json().error).toBe("attempt_token_required");
  });

  it("returns JSON, not the shell, for an unknown non-HTML request", async () => {
    const res = await app.inject({ method: "GET", url: "/nope", headers: { accept: "application/json" } });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: "not_found" });

    const posted = await app.inject({ method: "POST", url: "/nope", headers: html });
    expect(posted.statusCode).toBe(404);
  });

  it("answers the clients' /api-prefixed requests, as the dev proxy does", async () => {
    // The bundles call `/api/...`; in development Vite strips the prefix, and
    // served from here nothing else would.
    const res = await app.inject({ method: "GET", url: "/api/health" });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ ok: true });
    expect((await app.inject({ method: "GET", url: "/api/usage?since=2026-09-01T00:00:00Z" })).statusCode).toBe(401);
    // Only the prefix is stripped; a route that merely starts with "api" is untouched.
    expect((await app.inject({ method: "GET", url: "/api-keys" })).statusCode).toBe(401);
  });

  it("reports a malformed request as the client's error, not a server fault", async () => {
    const empty = await app.inject({
      method: "POST",
      url: "/api/attempts/me/submit",
      headers: { "content-type": "application/json", authorization: "Bearer x" },
    });
    expect(empty.statusCode).toBe(400);

    const garbled = await app.inject({
      method: "POST",
      url: "/auth/login",
      headers: { "content-type": "application/json" },
      payload: "{not json",
    });
    expect(garbled.statusCode).toBe(400);
  });
});
