import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { BrowserGone, BrowserNotStarted } from "./cdp.js";
import { SiteBrowser } from "./site.js";

it("a browser that does not start is no page's doing: whoever judges a check is told so, and gives no verdict", async () => {
  const workRoot = await mkdtemp(join(tmpdir(), "site-"));
  const browser = new SiteBrowser("/bin/false", { workRoot, slot: null });
  try {
    const why: unknown = await browser.open({}, { origin: "http://localhost:3000", path: "/", ask: () => Promise.resolve(null) }).catch((error: unknown) => error);
    expect(why).toBeInstanceOf(BrowserNotStarted);
    expect(why).not.toBeInstanceOf(BrowserGone);
  } finally {
    await browser.end();
    await rm(workRoot, { recursive: true, force: true });
  }
});
