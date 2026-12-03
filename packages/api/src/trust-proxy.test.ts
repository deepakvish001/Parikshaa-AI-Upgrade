import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { trustHops, trustProxyFromEnv } from "./server.js";
import { LoginThrottle } from "./staff-auth.js";
import { freshDatabase, wire } from "./testing/harness.js";

/**
 * Whose address a request comes from, behind the proxies we run (STAGING-FINISH §9 T0's probe; lane 1H's
 * `TRUST_PROXY_HOPS`). Behind Vercel and then Caddy, X-Forwarded-For reaches the API as "<whatever the client wrote>,
 * <the client>, <Vercel>", from Caddy's address: with a hop count of 2 the sign-in throttle keys on the client, whatever
 * it forges in front, and two clients are two keys; with `TRUST_PROXY=true` it keys on the first address, which the
 * client writes, and a new one each time gets past it.
 */

let db: PGlite | undefined;
let app: FastifyInstance | undefined;
afterEach(async () => {
  await app?.close();
  await db?.close();
  app = undefined;
  db = undefined;
});

const ASHA = "203.0.113.7";
const RAVI = "198.51.100.23";
const VERCEL = "76.76.21.21";
const CADDY = "172.18.0.3";

async function server(trustProxy: boolean | number): Promise<FastifyInstance> {
  db = await freshDatabase();
  ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, server: { trustProxy, loginThrottle: new LoginThrottle({ limit: 3 }) } }));
  return app;
}

/** A wrong password for one account, from `client` through Vercel and Caddy, with a forged address of its own in front. */
async function wrongSignIn(api: FastifyInstance, client: string, forged: string, from = CADDY): Promise<number> {
  const res = await api.inject({
    method: "POST",
    url: "/api/auth/login",
    remoteAddress: from,
    headers: { "x-forwarded-for": `${forged}, ${client}, ${VERCEL}` },
    payload: { email: "owner@example.test", password: "not the password" },
  });
  return res.statusCode;
}

describe("the client's address behind our proxies", () => {
  it("with a hop count, keys the sign-in throttle on the client two proxies back, whatever it forges in front", async () => {
    const api = await server(2);
    const asha: number[] = [];
    for (let i = 0; i < 5; i++) asha.push(await wrongSignIn(api, ASHA, `10.9.${i}.1`));
    expect(asha).toEqual([401, 401, 401, 429, 429]);
    // Another client behind the same proxies is not held up by Asha's tries.
    expect(await wrongSignIn(api, RAVI, "10.9.0.1")).toBe(401);
  });

  it("with a hop count, takes a client that reaches the API directly at its own address, not at the header it sends", async () => {
    const api = await server(2);
    const direct: number[] = [];
    for (let i = 0; i < 4; i++) direct.push(await wrongSignIn(api, `192.0.2.${i}`, `10.9.${i}.1`, "198.51.100.200"));
    expect(direct).toEqual([401, 401, 401, 429]);
  });

  it("with TRUST_PROXY=true alone, is fooled by a forged first address: why the hop count is there", async () => {
    const api = await server(true);
    const asha: number[] = [];
    for (let i = 0; i < 5; i++) asha.push(await wrongSignIn(api, ASHA, `10.9.${i}.1`));
    expect(asha).toEqual([401, 401, 401, 401, 401]);
  });

  it("trusts the hops it is given and no more, and the last proxy only on our own network", () => {
    const trust = trustHops(2);
    expect([trust(CADDY, 0), trust("127.0.0.1", 0), trust("::ffff:172.18.0.3", 0), trust("::1", 0), trust("fd12::3", 0)]).toEqual([true, true, true, true, true]);
    expect([trust("198.51.100.200", 0), trust("::ffff:8.8.8.8", 0), trust("not an address", 0)]).toEqual([false, false, false]);
    expect([trust(VERCEL, 1), trust(ASHA, 2), trust("10.9.0.1", 3)]).toEqual([true, false, false]);
  });

  it("reads the hop count from TRUST_PROXY_HOPS, else TRUST_PROXY, and will not start on a hop count it cannot read", () => {
    expect(trustProxyFromEnv({ TRUST_PROXY_HOPS: "2" })).toBe(2);
    expect(trustProxyFromEnv({ TRUST_PROXY_HOPS: " 2\n", TRUST_PROXY: "true" })).toBe(2);
    expect(trustProxyFromEnv({ TRUST_PROXY_HOPS: "", TRUST_PROXY: "true" })).toBe(true);
    expect(trustProxyFromEnv({ TRUST_PROXY: "true" })).toBe(true);
    expect(trustProxyFromEnv({ TRUST_PROXY: "yes" })).toBe(false);
    expect(trustProxyFromEnv({})).toBe(false);
    for (const bad of ["0", "-1", "two", "2.5", "10", "1,2", "true"]) expect(() => trustProxyFromEnv({ TRUST_PROXY_HOPS: bad }), bad).toThrow(/TRUST_PROXY_HOPS/);
  });
});
