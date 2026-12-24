import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_COINS, DEFAULT_LEARN_CONFIG, type LearnConfig, type OrgId } from "@parikshaa/core";
import { pgliteExecutor, type LearnSettingsStore } from "@parikshaa/store";
import { COINS, DAILY_COIN_CAP, FREEZES_PER_MONTH } from "./prep.js";
import { LEARN_CONFIG_CACHE_MS, LearnSettings } from "./learn-settings.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Learn's settings (migration 0097, TUF-PARITY-PLAN §4 TP0 lane D) through the HTTP API: the open read every Learn
 * makes, the console's read and save (an owner's, audit logged, refused when stale), and Prep paying by them.
 * Runs as `parikshaa_app`, so row-level security is live.
 */

const S = "/practice/nit-practice";
const PASSWORD = "a long enough password";

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let author: string;
let viewer: string;

function call(method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}
const withScreen = (config: LearnConfig, id: string, state: "on" | "off" | "soon", signIn = false): LearnConfig => ({
  ...config,
  screens: config.screens.map((s) => (s.id === id ? { ...s, state, signIn } : s)),
});

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  let identity;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "author@nit.test", "author");
  await addStaff(identity, org, "viewer@nit.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  author = await signIn(app, "author@nit.test");
  viewer = await signIn(app, "viewer@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("Learn's settings (0097)", () => {
  it("serves the default to anyone, cached, until an owner saves: exactly Learn before the setting", async () => {
    const res = await call("GET", null, `${S}/learn-config`);
    expect(res.statusCode).toBe(200);
    expect(res.headers["cache-control"]).toBe("public, max-age=30");
    expect(res.json()).toEqual(DEFAULT_LEARN_CONFIG);
    expect(res.json().screens.filter((s: { state: string }) => s.state === "on").map((s: { id: string }) => s.id)).toEqual(["aaj", "courses", "contests"]);
    // The defaults are prep.ts's own numbers.
    expect(DEFAULT_LEARN_CONFIG.freezesPerMonth).toBe(FREEZES_PER_MONTH);
    expect(DEFAULT_COINS).toEqual({ checkin: COINS.checkin, solveEasy: COINS.solve.easy, solveMedium: COINS.solve.medium, solveHard: COINS.solve.hard, mcq: COINS.mcq, potd: COINS.potd, lesson: COINS.lesson, quiz: COINS.quiz, module: COINS.module, track: COINS.track, dailyCap: DAILY_COIN_CAP });
    expect(await ok("GET", viewer, "/practice-admin/learn-config")).toEqual({ config: DEFAULT_LEARN_CONFIG, version: 0, updatedAt: null, updatedBy: null });
    // No such site.
    expect((await call("GET", null, "/practice/nope/learn-config")).statusCode).toBe(404);
  });

  it("is an owner's to change (org:manage); a save is audit logged with what changed", async () => {
    const next = { ...withScreen(DEFAULT_LEARN_CONFIG, "plan", "soon", true), freezesPerMonth: 3 };
    for (const token of [author, viewer]) expect((await call("PUT", token, "/practice-admin/learn-config", { config: next, version: 0 })).statusCode).toBe(403);
    expect((await call("PUT", null, "/practice-admin/learn-config", { config: next, version: 0 })).statusCode).toBe(401);
    const saved = await ok("PUT", owner, "/practice-admin/learn-config", { config: next, version: 0 });
    expect(saved).toMatchObject({ config: next, version: 1, updatedBy: "Ravi Kumar" });
    expect(await ok("GET", null, `${S}/learn-config`)).toEqual(next);
    const audit = JSON.stringify(await ok("GET", owner, "/audit"));
    expect(audit).toContain("learn.settings_saved");
    expect(audit).toContain("plan: off → soon");
    expect(audit).toContain("freezesPerMonth: 2 → 3");
  });

  it("saves and serves TP1's keys, audit logged; a setting from before them reads their defaults", async () => {
    const next: LearnConfig = {
      ...DEFAULT_LEARN_CONFIG,
      levelNames: { easy: "Warm-up", medium: "Steady", hard: "Stretch" },
      peerSolutions: "on",
      supportEmail: "help@example.in",
      popularTopics: [{ tag: "dp", label: "Dynamic programming" }],
    };
    await ok("PUT", owner, "/practice-admin/learn-config", { config: next, version: 0 });
    expect(await ok("GET", null, `${S}/learn-config`)).toEqual(next);
    const audit = JSON.stringify(await ok("GET", owner, "/audit"));
    for (const line of ["levelNames.hard: Hard → Stretch", "peerSolutions: off → on", "supportEmail: none → help@example.in", "popularTopics"]) expect(audit).toContain(line);
    const { reading: _r, levelNames: _l, patterns: _p, promos: _o, popularTopics: _t, video: _v, peerSolutions: _s, supportEmail: _e, ...before } = DEFAULT_LEARN_CONFIG;
    const old = await ok("PUT", owner, "/practice-admin/learn-config", { config: before, version: 1 });
    expect(old.config).toEqual(DEFAULT_LEARN_CONFIG);
    const bad = await call("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, supportEmail: "nope" }, version: 2 });
    expect(bad.statusCode).toBe(422);
    expect(bad.json().message).toContain("supportEmail");
  });

  it("refuses a setting that is not whole, and a save from a stale read", async () => {
    const bad = await call("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 99, screens: DEFAULT_LEARN_CONFIG.screens.slice(1) }, version: 0 });
    expect(bad.statusCode).toBe(422);
    expect(bad.json().message).toContain("freezesPerMonth");
    expect(bad.json().message).toContain("aaj missing");
    await ok("PUT", owner, "/practice-admin/learn-config", { config: DEFAULT_LEARN_CONFIG, version: 0 });
    const stale = await call("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, launch: false }, version: 0 });
    expect(stale.statusCode).toBe(409);
    expect(stale.json().error).toBe("stale");
  });

  it("pays and freezes by the site's rules", async () => {
    const learner = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@nit.test", password: PASSWORD })).token as string;
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 0, coins: { ...DEFAULT_COINS, checkin: 7, dailyCap: 250 } }, version: 0 });
    const home = await ok("GET", learner, `${S}/home`);
    expect(home.checkin).toBe(7);
    expect(home.freezesLeft).toBe(0);
    expect((await ok("GET", learner, `${S}/coins`)).dailyCap).toBe(250);
    const frozen = await call("POST", learner, `${S}/streak/freeze`);
    expect(frozen.statusCode).toBe(409);
  });
});

describe("LearnSettings' cache", () => {
  it("reads an organisation's settings once a while, and does not keep a failed read", async () => {
    let now = 0;
    let reads = 0;
    let fail = true;
    const store = {
      get: async () => {
        reads++;
        if (fail) throw new Error("down");
        return { config: { freezesPerMonth: 5 }, version: 1, updatedBy: "x", updatedAt: "" };
      },
    } as unknown as LearnSettingsStore;
    const settings = new LearnSettings({ store, now: () => now });
    const org = "org-a" as OrgId;
    await expect(settings.config(org)).rejects.toThrow("down");
    fail = false;
    expect((await settings.config(org)).freezesPerMonth).toBe(5);
    expect((await settings.config(org)).freezesPerMonth).toBe(5);
    expect(reads).toBe(2);
    now += LEARN_CONFIG_CACHE_MS;
    await settings.config(org);
    expect(reads).toBe(3);
  });
});
