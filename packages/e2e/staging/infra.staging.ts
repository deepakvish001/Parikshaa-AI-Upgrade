import { expect, test, type Page } from "@playwright/test";
import { API_ORIGIN, BASE, COMMIT, EXPECT_SHA, SITE, api, asked, fetchIn, finding, getJson, metric, onSite } from "./lib.js";

/**
 * T0, the infrastructure (STAGING-FINISH §9; docs/learn/launch/STAGING-ACCEPTANCE.md):
 * the API answers through Vercel and names its commit, the pages name theirs
 * (the same, and main's HEAD when STAGING_EXPECT_SHA says which), the API's own
 * machine turns away anyone not coming through Vercel, every response carries
 * the security headers and staging's noindex, and the sign-in throttle cannot
 * be dodged with a forged X-Forwarded-For.
 */

let apiSha = "";

test("the API answers through Vercel and names the commit it runs", async ({ page }) => {
  await onSite(page);
  const health = await getJson<{ ok?: boolean; sha?: string }>(page, "/api/health");
  expect(health.status).toBe(200);
  expect(health.body?.ok).toBe(true);
  metric("healthMs", Math.round(health.ms));
  apiSha = health.body?.sha ?? "";
  metric("apiSha", apiSha === "" ? "missing" : apiSha);
  expect(apiSha, "/api/health has no sha: the API reports GIT_SHA (setup-server.sh writes it; lane 1B serves it)").toMatch(COMMIT);
  if (EXPECT_SHA !== "") expect(apiSha, "the API runs main's HEAD").toBe(EXPECT_SHA);
});

test("the pages name the commit they were built from, the API's", async ({ page }) => {
  const response = await page.goto(`${BASE}/practice/${SITE}`, { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  const web = await page.evaluate(() => document.querySelector('meta[name="parikshaa-build"]')?.getAttribute("content") ?? "");
  metric("webSha", web === "" ? "missing" : web);
  expect(web, "index.html has no <meta name=parikshaa-build>: deploy-web.yml builds with GIT_SHA").toMatch(COMMIT);
  if (EXPECT_SHA !== "") expect(web, "the pages are main's HEAD").toBe(EXPECT_SHA);
  if (apiSha === "") {
    await onSite(page);
    apiSha = (await getJson<{ sha?: string }>(page, "/api/health")).body?.sha ?? "";
  }
  if (COMMIT.test(apiSha)) expect(web, "the pages and the API are the same commit").toBe(apiSha);
});

test("the API's own machine turns away anyone not coming through Vercel", async ({ request }) => {
  for (const headers of [{}, { "x-parikshaa-edge": "not-the-secret" }]) {
    const direct = await request.get(`${API_ORIGIN}/api/health`, { headers, failOnStatusCode: false, maxRedirects: 0 });
    expect(direct.status(), `${API_ORIGIN}/api/health with ${JSON.stringify(headers)}`).toBe(403);
    expect(await direct.text()).not.toContain('"ok"');
  }
  metric("vmDirect", 403);
});

/** Every page's headers (packages/api/src/page-headers.ts), as Vercel serves them. */
for (const path of ["/", `/practice/${SITE}`, `/practice/${SITE}/lessons/how-to-learn-coding`, "/console/"]) {
  test(`${path} carries the security headers and staging's noindex`, async ({ page }) => {
    const response = await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    const h = await response!.allHeaders();
    const csp = h["content-security-policy"] ?? "";
    expect.soft(csp, "CSP").toContain("default-src 'self'");
    expect.soft(csp, "CSP").toContain("object-src 'none'");
    expect.soft(csp, "CSP").toContain("frame-ancestors 'none'");
    expect.soft(Number(/max-age=(\d+)/.exec(h["strict-transport-security"] ?? "")?.[1] ?? 0), "HSTS a year or more").toBeGreaterThanOrEqual(31_536_000);
    expect.soft(h["x-content-type-options"], "nosniff").toBe("nosniff");
    expect.soft(h["x-frame-options"], "frames").toBe("DENY");
    expect.soft(h["referrer-policy"], "referrer").toBe("no-referrer");
    expect.soft(h["cross-origin-opener-policy"], "COOP").toBe("same-origin");
    expect.soft(h["permissions-policy"] ?? "", "permissions").toContain("geolocation=()");
    expect.soft(h["x-robots-tag"] ?? "", "staging is kept out of search engines (deploy-web.yml, ROBOTS=noindex)").toContain("noindex");
  });
}

test("the API's answers carry staging's noindex too", async ({ page }) => {
  await onSite(page);
  const robots = await page.evaluate(async () => (await fetch("/api/health", { cache: "no-store" })).headers.get("x-robots-tag") ?? "");
  expect(robots).toContain("noindex");
});

/** 11 wrong sign-ins for an address that cannot exist (.invalid, so no one is locked out), each claiming `forwarded(i)` as the client. */
async function wrongSignIns(page: Page, email: string, forwarded: (i: number) => string): Promise<number[]> {
  const statuses: number[] = [];
  for (let i = 1; i <= 11; i += 1) {
    const got = await fetchIn(page, api("/signin"), {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": forwarded(i) },
      body: JSON.stringify({ email, password: "not-the-password" }),
    });
    statuses.push(got.status);
  }
  return statuses;
}

test.describe("the sign-in throttle", () => {
  // Never repeated: each try is more failed sign-ins.
  test.describe.configure({ retries: 0 });

  test("holds against a forged X-Forwarded-For: the 11th wrong sign-in is refused", async ({ page }) => {
    test.skip(!asked("STAGING_XFF_PROBE"), "Signs in 11 times with a wrong password (22 when the throttle does not hold): run with STAGING_XFF_PROBE=1 (the workflow does)");
    await onSite(page);
    const stamp = Date.now();
    // Each try claims another client address (TEST-NET-3): the throttle must still count them as one client.
    const statuses = await wrongSignIns(page, `xff-probe-${stamp}@example.invalid`, (i) => `203.0.113.${i}`);
    metric("xffProbe", statuses.join(","));
    if (statuses[10] !== 429) {
      // Why not: 11 more, all claiming one address. Throttled now = the API believes a client's own
      // X-Forwarded-For; not throttled either = every request reached the API as a new client (a
      // machine whose address changes between requests, as some sandboxes' proxies do) or the throttle is off.
      const control = await wrongSignIns(page, `xff-probe-${stamp}-same@example.invalid`, () => "203.0.113.200");
      metric("xffControl", control.join(","));
      finding(
        control[10] === 429
          ? `Forged X-Forwarded-For dodges the sign-in throttle: 11 tries claiming 11 addresses all answered 401, 11 claiming one were throttled. The API takes the client's own header as its address. Fix (STAGING-ACCEPTANCE.md, T0): count the hops (TRUST_PROXY_HOPS=2, Vercel then Caddy) in main.ts.`
          : `The throttle held for neither 11 forged addresses nor 11 tries claiming one (${control.join(", ")}): this machine reached the API as a new client on each request, or the throttle is off. Run the probe from a fixed address (the workflow's runner) to tell.`,
      );
    }
    expect(statuses.slice(0, 10), "the first ten are wrong passwords").toEqual(Array<number>(10).fill(401));
    expect(statuses[10], "the eleventh is throttled").toBe(429);
  });
});
