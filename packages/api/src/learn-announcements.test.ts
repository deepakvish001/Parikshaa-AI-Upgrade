import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EMPTY_ANNOUNCEMENT, type AnnouncementDraft, type OrgId } from "@parikshaa/core";
import { pgliteExecutor, type LearnAnnouncementStore } from "@parikshaa/store";
import { ANNOUNCEMENT_CACHE_MS, LearnAnnouncements } from "./learn-announcements.js";
import { specDocument } from "./openapi.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Learn's announcements (migration 0098) through the HTTP API: the console's list, write, change and delete (an
 * author's, audit logged, refused when stale or not whole), and the banner Learn reads: audience, schedule, a
 * learner's own "closed". Runs as `parikshaa_app`, so row-level security is live.
 */

const S = "/practice/nit-practice";
const PASSWORD = "a long enough password";
const HOUR = 3_600_000;

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let author: string;
let viewer: string;

function call(method: "GET" | "POST" | "PUT" | "DELETE", token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: "GET" | "POST" | "PUT" | "DELETE", token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return status === 204 ? null : res.json();
}
const draft = (change: Partial<AnnouncementDraft> = {}): AnnouncementDraft => ({ ...EMPTY_ANNOUNCEMENT, text: { en: "Contest on Sunday", hg: "", hi: "" }, ...change });
const at = (ms: number) => new Date(Date.now() + ms).toISOString();
const banner = async (token: string | null) => (await ok("GET", token, `${S}/announcement`)).announcement as { id: string } | null;

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  let identity;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "author@nit.test", "author", "Asha Rao");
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

describe("Learn's announcements (0098): the console", () => {
  it("is written by an author (exam:write), read by a viewer, and audit logged", async () => {
    expect((await call("POST", viewer, "/practice-admin/announcements", { announcement: draft() })).statusCode).toBe(403);
    expect((await call("POST", null, "/practice-admin/announcements", { announcement: draft() })).statusCode).toBe(401);
    const made = await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ text: { en: "  Contest on Sunday ", hg: "", hi: "" } }) });
    expect(made).toMatchObject({ text: { en: "Contest on Sunday", hg: "", hi: "" }, version: 1, updatedBy: "Asha Rao", audience: "all", enabled: true });
    expect((await ok("GET", viewer, "/practice-admin/announcements")).announcements).toEqual([made]);

    // English only (owner, 16 Dec 2026): Hinglish or Hindi sent by an older console is not kept.
    const saved = await ok("PUT", author, `/practice-admin/announcements/${made.id}`, { announcement: draft({ audience: "signed_in", text: { en: "Contest on Sunday at 8", hg: "Sunday 8 baje contest", hi: "रविवार" } }), version: 1 });
    expect(saved).toMatchObject({ version: 2, audience: "signed_in", text: { en: "Contest on Sunday at 8", hg: "", hi: "" } });
    const stale = await call("PUT", author, `/practice-admin/announcements/${made.id}`, { announcement: draft(), version: 1 });
    expect(stale.statusCode).toBe(409);
    expect(stale.json().error).toBe("stale");
    expect((await call("PUT", author, `/practice-admin/announcements/nope`, { announcement: draft(), version: 1 })).statusCode).toBe(404);

    await ok("DELETE", author, `/practice-admin/announcements/${made.id}`, undefined, 204);
    expect((await call("DELETE", author, `/practice-admin/announcements/${made.id}`)).statusCode).toBe(404);
    const audit = JSON.stringify(await ok("GET", owner, "/audit"));
    for (const action of ["learn.announcement_created", "learn.announcement_saved", "learn.announcement_deleted", "audience: all → signed_in", "text.en"]) expect(audit).toContain(action);
  });

  it("refuses one that is not whole, naming every problem", async () => {
    const bad = await call("POST", author, "/practice-admin/announcements", { announcement: { ...draft(), text: { en: "", hg: "", hi: "" }, link: { href: "javascript:x", label: { en: "Go", hg: "", hi: "" } } } });
    expect(bad.statusCode).toBe(422);
    expect(bad.json().message).toContain("text.en: English is required");
    expect(bad.json().message).toContain("link.href");
  });
});

describe("Learn's announcements (0098): the banner", () => {
  it("shows none until one is live, then the latest started, to its audience, kept a short while in a visitor's own browser only", async () => {
    let res = await call("GET", null, `${S}/announcement`);
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ announcement: null });
    // Never public: a CDN that ignores Vary would answer a signed-in learner with this signed-out copy.
    expect(res.headers["cache-control"]).toBe(`private, max-age=${ANNOUNCEMENT_CACHE_MS / 1000}`);
    expect(res.headers["cache-control"]).not.toContain("public");
    expect(res.headers["vary"]).toBe("authorization");
    expect((await call("GET", null, "/practice/nope/announcement")).statusCode).toBe(404);

    const all = await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(-2 * HOUR), link: { href: "/practice/nit-practice/contests", label: { en: "Open", hg: "Kholo", hi: "खोलें" } } }) });
    const members = await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(-HOUR), audience: "signed_in" }) });
    await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(HOUR) }) });
    await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(-3 * HOUR), endsAt: at(-HOUR) }) });
    await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ enabled: false }) });

    const learner = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@nit.test", password: PASSWORD })).token as string;
    expect(all.link.label).toEqual({ en: "Open", hg: "", hi: "" });
    expect(await ok("GET", null, `${S}/announcement`)).toEqual({ announcement: { id: all.id, text: all.text, link: all.link, dismissible: true, endsAt: null } });
    res = await call("GET", learner, `${S}/announcement`);
    expect(res.json().announcement.id).toBe(members.id);
    expect(res.headers["cache-control"]).toBe("private, no-store");
  });

  it("lets a signed-in learner close one for themselves, not one staff keep open", async () => {
    const first = await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(-2 * HOUR), dismissible: false }) });
    const second = await ok("POST", author, "/practice-admin/announcements", { announcement: draft({ startsAt: at(-HOUR) }) });
    const asha = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@nit.test", password: PASSWORD })).token as string;
    const bina = (await ok("POST", null, `${S}/signup`, { name: "Bina", email: "bina@nit.test", password: PASSWORD })).token as string;
    expect((await call("POST", null, `${S}/announcements/${second.id}/dismiss`)).statusCode).toBe(401);
    expect((await call("POST", asha, `${S}/announcements/nope/dismiss`)).statusCode).toBe(404);
    await ok("POST", asha, `${S}/announcements/${second.id}/dismiss`, undefined, 204);
    await ok("POST", asha, `${S}/announcements/${second.id}/dismiss`, undefined, 204);
    expect((await banner(asha))?.id).toBe(first.id);
    expect((await banner(bina))?.id).toBe(second.id);
    // The one staff keep open stays, closed or not.
    await ok("POST", asha, `${S}/announcements/${first.id}/dismiss`, undefined, 204);
    expect((await banner(asha))?.id).toBe(first.id);
  });

  it("follows a change at once on this server", async () => {
    const made = await ok("POST", author, "/practice-admin/announcements", { announcement: draft() });
    expect((await banner(null))?.id).toBe(made.id);
    await ok("PUT", author, `/practice-admin/announcements/${made.id}`, { announcement: draft({ enabled: false }), version: 1 });
    expect(await banner(null)).toBeNull();
  });
});

describe("LearnAnnouncements' cache", () => {
  it("reads an organisation's current ones once a while, and does not keep a failed read", async () => {
    let now = Date.parse("2026-12-15T10:00:00Z");
    let reads = 0;
    let fail = true;
    const store = {
      current: async () => {
        reads++;
        if (fail) throw new Error("down");
        return [{ ...draft(), id: "a", version: 1, updatedBy: "x", updatedAt: "2026-12-01T00:00:00.000Z", createdAt: "2026-12-01T00:00:00.000Z", endsAt: "2026-12-15T10:00:40.000Z" }];
      },
    } as unknown as LearnAnnouncementStore;
    const service = new LearnAnnouncements({ store, now: () => now });
    const org = "org-a" as OrgId;
    await expect(service.live(org, null)).rejects.toThrow("down");
    fail = false;
    expect((await service.live(org, null))?.id).toBe("a");
    expect((await service.live(org, null))?.id).toBe("a");
    expect(reads).toBe(2);
    now += ANNOUNCEMENT_CACHE_MS;
    await service.live(org, null);
    expect(reads).toBe(3);
    // Past its end it is not shown, even from the kept copy.
    now += 15_000;
    expect(await service.live(org, null)).toBeNull();
  });
});

describe("Learn's announcements (0098): the API document", () => {
  it("says what the API does: English only, `hg` and `hi` always empty and not kept", async () => {
    const spec = (await specDocument()) as unknown as { paths: Record<string, unknown> };
    const learnPaths = ["/practice/{site}/announcement", "/practice/{site}/announcements/{id}/dismiss", "/practice-admin/announcements", "/practice-admin/announcements/{id}"];
    const paths = learnPaths.map((path) => spec.paths[path]);
    for (const [i, path] of paths.entries()) expect(path, learnPaths[i]).toBeDefined();
    const text = JSON.stringify(paths);
    // Nothing tells a client that Hinglish or Hindi words are taken, or shown "when written".
    expect(text).not.toMatch(/Hinglish|Hindi|when not written/);
    expect(text).toContain("English only");
  });
});
