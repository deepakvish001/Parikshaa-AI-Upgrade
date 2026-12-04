import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import { afterEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { shaFromEnv } from "./server.js";
import { freshDatabase, wire } from "./testing/harness.js";

/**
 * /health names the commit the server was built from, when it knows it (`GIT_SHA`), so a check after a deploy can
 * tell which code answers (STAGING-FINISH §9 T0, lane 1H's probe). A server that does not know says only that it is
 * up, as before.
 */

let db: PGlite | undefined;
afterEach(async () => {
  await db?.close();
  db = undefined;
});

async function health(sha?: string | null) {
  db = await freshDatabase();
  const { app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, ...(sha === undefined ? {} : { server: { sha } }) });
  try {
    const res = await app.inject({ method: "GET", url: "/api/health" });
    expect(res.statusCode).toBe(200);
    return res.json();
  } finally {
    await app.close();
  }
}

describe("/health", () => {
  it("names the commit when the server knows it, and says only that it is up when it does not", async () => {
    expect(await health("aa190bf5c2d")).toEqual({ ok: true, sha: "aa190bf5c2d" });
    expect(await health(null)).toEqual({ ok: true });
    expect(await health()).toEqual({ ok: true });
  });

  it("takes the commit from GIT_SHA only when it is one: 7 to 64 hex digits", () => {
    expect(shaFromEnv({ GIT_SHA: "aa190bf5c2d84e1f" })).toBe("aa190bf5c2d84e1f");
    expect(shaFromEnv({ GIT_SHA: " AA190BF5 \n" })).toBe("aa190bf5");
    expect(shaFromEnv({ GIT_SHA: "a".repeat(40) })).toBe("a".repeat(40));
    for (const bad of [undefined, "", "abc12", "main", "aa190bf5; rm -rf /", "g".repeat(40), "a".repeat(65)]) expect(shaFromEnv({ GIT_SHA: bad }), String(bad)).toBeNull();
    expect(shaFromEnv({})).toBeNull();
  });
});
