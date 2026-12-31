import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import { keepAssets } from "../staging/kept-assets.js";

/** The staging suite asks the host for each hashed file once (staging/kept-assets.ts), and for everything else each time. Held to a site made for it; staging itself is never asked. */
test.skip(({ browserName }) => browserName !== "chromium", "The staging suite runs in Chromium.");

let server: Server;
let asked: string[] = [];
let checked = false;

test.beforeEach(async () => {
  asked = [];
  checked = false;
  server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://site.test");
    asked.push(pathname);
    if (pathname === "/assets/late-1a2b.js" && checked) {
      response.writeHead(403, { "x-vercel-mitigated": "challenge", "content-type": "text/html", "cache-control": "public, immutable" }).end("checkpoint");
    } else if (pathname === "/assets/app-1a2b.js" || pathname === "/assets/late-1a2b.js") {
      response.writeHead(200, { "content-type": "text/javascript", "content-encoding": "gzip", "cache-control": "public, max-age=31536000, immutable" }).end(gzipSync(`document.title += " ${pathname.slice(8, 11)}"`));
    } else if (pathname === "/assets/plain.js") {
      response.writeHead(200, { "content-type": "text/javascript" }).end("document.title += ' plain'");
    } else if (pathname === "/api/x") {
      response.writeHead(200, { "content-type": "application/json", "cache-control": "public, max-age=31536000, immutable" }).end("{}");
    } else if (pathname === "/page") {
      response.writeHead(200, { "content-type": "text/html" }).end(`<title>Page</title><script src="/assets/app-1a2b.js"></script><script src="/assets/late-1a2b.js"></script><script src="/assets/plain.js"></script><script>fetch("/api/x").then(() => { document.title += " api"; })</script>`);
    } else response.writeHead(204).end();
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
});
test.afterEach(async () => {
  await new Promise((done) => server.close(done));
});

test("a second browser gets the hashed files kept from the first, and asks the host for the rest; a browser check is never kept", async ({ browser }) => {
  const kept = new Map();
  const at = `http://127.0.0.1:${(server.address() as AddressInfo).port}/page`;
  const visit = async (title: string) => {
    const from = asked.length;
    const context = await browser.newContext();
    await keepAssets(context, kept);
    const page = await context.newPage();
    await page.goto(at);
    await expect(page).toHaveTitle(title);
    await context.close();
    return asked.slice(from).filter((path) => path !== "/favicon.ico").sort();
  };
  // The host stops one of its files at first: that answer is not kept.
  checked = true;
  expect(await visit("Page app plain api")).toEqual(["/api/x", "/assets/app-1a2b.js", "/assets/late-1a2b.js", "/assets/plain.js", "/page"]);
  expect([...kept.keys()].map((url) => new URL(url).pathname)).toEqual(["/assets/app-1a2b.js"]);
  checked = false;
  expect(await visit("Page app lat plain api")).toEqual(["/api/x", "/assets/late-1a2b.js", "/assets/plain.js", "/page"]);
  expect(await visit("Page app lat plain api")).toEqual(["/api/x", "/assets/plain.js", "/page"]);
});
