import { expect, test, type Page } from "@playwright/test";
import { Challenged, unlessChallenged, visit } from "../staging/visit.js";

/**
 * What staging's page visits look for (staging/visit.ts), held to pages made for it: a whole one has no fault, each fault
 * is named, and the host's browser check is told apart from a broken page. Staging itself is never asked.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The staging suite runs in Chromium.");

const AT = "http://visit.test/practice/demo/help";
const html = (body: string, title = "Help · Parikshaa Learn") => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width"></head><body>${body}</body></html>`;

/** Serve `body` at the address, `api` for everything under /api; the visit's faults that hold something. */
async function faultsOf(page: Page, body: string, { api = 200, title }: { readonly api?: number; readonly title?: string } = {}): Promise<Record<string, readonly string[]>> {
  await page.route("http://visit.test/**", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path.startsWith("/api/")) return route.fulfill({ status: api, json: {} });
    return path.endsWith(".ico") ? route.fulfill({ status: 204 }) : route.fulfill({ contentType: "text/html", body: html(body, title) });
  });
  const { faults } = await visit(page, { url: AT, name: "Help", widths: [1440, 390] });
  return Object.fromEntries(Object.entries(faults).filter(([, list]) => list.length > 0));
}

test("a whole page has no fault", async ({ page }) => {
  expect(await faultsOf(page, `<main><h1>How can we help?</h1><p>Answers.</p></main><script>fetch("/api/help")</script>`)).toEqual({});
});

test("each fault is named: another page, a lost part, a failed read, a write, the console, axe and the width", async ({ page }) => {
  const seen = await faultsOf(
    page,
    `<main><h1>Today</h1><div class="kit-error" role="alert">The list did not load</div><img src="data:," width="10" height="10"><div style="width:600px">wide</div></main>
     <script>fetch("/api/x"); fetch("/api/seen", { method: "POST" }); console.error("something broke");</script>`,
    { api: 500, title: "Today · Parikshaa Learn" },
  );
  expect(seen["its heading"]).toEqual([`the tab says "Today · Parikshaa Learn", the heading "Today": not Help`]);
  expect(seen["parts that did not load"]).toEqual(["The list did not load"]);
  expect(seen["failed requests"]).toEqual(expect.arrayContaining(["500 GET /api/x", "500 POST /api/seen"]));
  expect(seen["sent more than reads"]).toEqual(["POST /api/seen"]);
  expect(seen["console or page errors"]).toContain("console: something broke");
  expect(seen["wider than 390 px"]).toHaveLength(1);
  expect(seen["wider than 1440 px"]).toBeUndefined();
  expect(seen["axe at 1440 px"]?.join()).toContain("image-alt");
});

test("the host's browser check is said to be that, on the page or on one of its reads, and is not waited out", async ({ page }) => {
  const challenge = { status: 403, headers: { "x-vercel-mitigated": "challenge" }, contentType: "text/html", body: html("<h1>Security checkpoint</h1>", "Security Checkpoint") };
  let asked = 0;
  await page.route("http://visit.test/**", (route) => {
    asked += 1;
    return route.fulfill(challenge);
  });
  const stopped = await visit(page, { url: AT, name: "Help", widths: [1440, 390] }).catch((e: unknown) => e);
  expect(stopped).toBeInstanceOf(Challenged);
  expect((stopped as Error).message).toContain("The host's firewall stopped this visit with its browser check (/practice/demo/help). The page itself was not seen");
  // Once: not asked again to get past it (a browser asks for the icon by itself).
  expect(asked).toBeLessThanOrEqual(2);

  await page.unroute("http://visit.test/**");
  await page.route("http://visit.test/**", (route) =>
    route.fulfill(new URL(route.request().url()).pathname.startsWith("/api/") ? challenge : { contentType: "text/html", body: html(`<main><h1>Help</h1></main><script>fetch("/api/help")</script>`) }),
  );
  await expect(visit(page, { url: AT, name: "Help", widths: [390] })).rejects.toThrow("browser check (/api/help)");
});

test("a check on the test's own request, as signing in, is said to be that too, and any other failure stays its own", async ({ page }) => {
  await page.route("http://visit.test/**", (route) =>
    new URL(route.request().url()).pathname === "/api/signin" ? route.fulfill({ status: 403, headers: { "x-vercel-mitigated": "challenge" }, body: "Security checkpoint" }) : route.fulfill({ contentType: "text/html", body: html("<h1>Help</h1>") }),
  );
  await page.goto(AT);
  const signIn = async () => {
    const status = await page.evaluate(async () => (await fetch("/api/signin", { method: "POST" })).status);
    if (status !== 200) throw new Error("sign in: expected 200");
  };
  await expect(unlessChallenged(page, signIn)).rejects.toThrow("browser check (/api/signin)");
  await expect(unlessChallenged(page, () => Promise.reject(new Error("another fault")))).rejects.toThrow("another fault");
});
