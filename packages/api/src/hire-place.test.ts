import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { fakeModel } from "./fake-model.js";
import { readAddress } from "./hire-place.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire, type Wiring } from "./testing/harness.js";

/** Where a company is, its size, pay on its careers page, and that page's short address, over HTTP. */

const OPS_IP = "203.0.113.7";
let db: PGlite;
let sql: SqlExecutor;
let wiring: Wiring;
let app: FastifyInstance;
const staff: Record<string, string> = {};
const company: Record<string, string> = {};

const call = (token: string | null, method: "GET" | "POST" | "PUT", url: string, payload?: object) =>
  app.inject({ method, url, remoteAddress: OPS_IP, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};
const verify = (id: string) => asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = $1`, [id]);
const careers = async (at: string) => call(null, "GET", `/hire/public/careers/${at}`);
const place = (who: string, body: object) => call(staff[who]!, "PUT", "/hire/settings/place", body);
const choose = (who: string, address: string) => call(staff[who]!, "POST", "/hire/settings/address", { address });

beforeEach(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async () => undefined }, operators: ["ops@parikshaa.test"] });
  app = wiring.app;
  for (const [id, name] of [["acme", "Acme Fintech"], ["beta", "Beta Health"], ["parikshaa", "Parikshaa"]] as const) {
    const org = await addOrganisation(wiring.identity, id, name);
    const user = await addStaff(wiring.identity, org, id === "parikshaa" ? "ops@parikshaa.test" : `owner@${id}.test`, "owner");
    if (id === "acme") await addStaff(wiring.identity, org, "viewer@acme.test", "viewer");
    company[id] = (await wiring.identity.getOrganisation(org))!.publicId;
    if (id === "parikshaa") company["ops-user"] = user;
  }
  await db.exec("SET ROLE parikshaa_app");
  staff["acme"] = await signIn(app, "owner@acme.test");
  staff["viewer"] = await signIn(app, "viewer@acme.test");
  staff["beta"] = await signIn(app, "owner@beta.test");
  staff["ops"] = await signIn(app, "ops@parikshaa.test");
  // The operator's second factor, turned on as Account settings does: this session has shown it.
  await enrolTotp(app, staff["ops"]);
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("where a company is", () => {
  it("is on its careers page and its jobs once it is verified, in plain words", async () => {
    const made = (await call(staff["acme"]!, "POST", "/hire/jobs", { title: "Backend engineer", description: "Go.", rounds: [{ kind: "offer", title: "Offer", config: {} }] })).json();
    const { publicCode } = (await call(staff["acme"]!, "POST", `/hire/jobs/${made.id}/publish`)).json();
    expect((await place("acme", { city: "  Navi   Mumbai ", people: 120 })).json()).toEqual({ city: "Navi Mumbai", people: 120, address: null, mayChoose: false });
    const page = async () => (await careers(company["acme"]!)).json().company;
    expect(await page()).toEqual({ name: "Acme Fintech", publicId: company["acme"], verified: false, line: "", logo: null, city: "", people: null });
    await verify("acme");
    expect(await page()).toMatchObject({ city: "Navi Mumbai", people: 120 });
    expect((await call(null, "GET", `/hire/public/jobs/${company["acme"]}/${publicCode}`)).json().company).toMatchObject({ city: "Navi Mumbai", people: 120 });
    for (const city of ["www.evil.com", "Pune https://x.in", "<b>Pune</b>", "evil.in", "a@b", "Pune, call 98765 43210"]) expect((await place("acme", { city, people: null })).statusCode, city).toBe(422);
    expect((await place("acme", { city: "Pune", people: 0 })).statusCode).toBe(400);
    for (const city of ["पुणे", "Pune 411001", "St. Thomas Mount, Chennai", ""]) expect((await place("acme", { city, people: null })).json().city, city).toBe(city);
    expect((await call(staff["beta"]!, "GET", "/hire/settings/place")).json()).toMatchObject({ city: "", people: null });
    expect((await place("viewer", { city: "Pune", people: null })).statusCode).toBe(403);
    expect((await call(staff["viewer"]!, "GET", "/hire/settings/place")).statusCode).toBe(200);
  });

  it("shows pay on the careers page only where the job does", async () => {
    for (const [title, showCtc] of [["Shown", true], ["Hidden", false]] as const) {
      const made = (await call(staff["acme"]!, "POST", "/hire/jobs", { title, description: "Go.", ctcMinLpa: 11, ctcMaxLpa: 17, showCtc, rounds: [{ kind: "offer", title: "Offer", config: {} }] })).json();
      await call(staff["acme"]!, "POST", `/hire/jobs/${made.id}/publish`);
    }
    const jobs = (await careers(company["acme"]!)).json().jobs as { title: string; ctc: unknown }[];
    expect(Object.fromEntries(jobs.map((j) => [j.title, j.ctc]))).toEqual({ Shown: { minLpa: 11, maxLpa: 17 }, Hidden: null });
  });
});

describe("the short careers address", () => {
  it("is picked once, by a verified company, and opens its page", async () => {
    expect((await choose("acme", "acme")).json().problems).toEqual(["not_verified"]);
    await verify("acme");
    await verify("beta");
    expect((await choose("viewer", "acme")).statusCode).toBe(403);
    expect((await choose("acme", " Acme ")).json()).toMatchObject({ address: "acme", mayChoose: false });
    expect((await careers("acme")).json().company.name).toBe("Acme Fintech");
    expect((await careers("ACME")).json().company.name).toBe("Acme Fintech");
    expect((await careers(company["acme"]!)).statusCode).toBe(200);
    expect((await choose("acme", "acme-two")).json().problems).toEqual(["has_one"]);
    expect((await choose("beta", "acme")).json().problems).toEqual(["taken"]);
    expect((await careers("nobody-here")).statusCode).toBe(404);
    await asOwner(`UPDATE organisations SET suspended_at = now(), suspended_reason = 'x' WHERE id = 'acme'`);
    expect((await careers("acme")).statusCode).toBe(404);
  });

  it("refuses what is no address, and what is kept for Parikshaa", () => {
    expect(readAddress("Tarang-Systems2")).toEqual({ address: "tarang-systems2" });
    for (const bad of ["ab", "a".repeat(41), "2go", "-acme", "acme-", "ac--me", "ac_me", "ac me", "tarang.in", "aćme", "admin", "jobs", "parikshaa-hire", "pkc-7k2m9q"]) expect(readAddress(bad), bad).toHaveProperty("problem");
  });

  it("is picked by a person, never by an integration's key", async () => {
    await verify("acme");
    const key = (await call(staff["acme"]!, "POST", "/api-keys", { name: "ATS", role: "recruiter" })).json().secret as string;
    expect((await call(key, "POST", "/hire/settings/address", { address: "acme" })).statusCode).toBe(403);
    expect((await choose("acme", "acme")).statusCode).toBe(200);
  });

  it("passes for nobody else: not Parikshaa, not a page of ours, not another company, whatever its spelling", async () => {
    for (const like of ["my-parikshaa", "pari-kshaa", "par1kshaa", "parlkshaa", "pariksha", "parikshaaa", "the-parikshaa-team", "j0bs", "log1n", "pay-ment", "support-parikshaa"]) expect(readAddress(like), like).toHaveProperty("problem");
    for (const fine of ["pariksha-bhavan", "prakash-foods", "jobs-for-all", "payal-foods", "modern-mills"]) expect(readAddress(fine), fine).toEqual({ address: fine });
    await verify("acme");
    await verify("beta");
    // Acme Fintech has not picked one yet: its name is still not Beta's to take.
    for (const like of ["acme-fintech", "acmefintech", "acrne-fintech", "acme-f1ntech"]) expect((await choose("beta", like)).json().problems, like).toEqual(["taken"]);
    await choose("acme", "acme-pay");
    for (const like of ["acmepay", "acrne-pay", "ac-me-pay"]) expect((await choose("beta", like)).json().problems, like).toEqual(["taken"]);
    // Nor by Parikshaa's hand; and its own name in another spelling is its own.
    expect((await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["beta"]}/address`, { address: "acmepay", reason: "They asked for this one" })).statusCode).toBe(422);
    expect((await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["acme"]}/address`, { address: "acmepay", reason: "They asked for this one" })).statusCode).toBe(200);
    expect((await choose("beta", "beta-health")).json().address).toBe("beta-health");
  });

  it("closes, the old one too, with a company suspended or no longer verified, and opens again with it", async () => {
    await verify("acme");
    await choose("acme", "acme");
    await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["acme"]}/address`, { address: "acme-pay", reason: "They changed their name" });
    const open = async () => [(await careers("acme")).statusCode, (await careers("acme-pay")).statusCode];
    expect(await open()).toEqual([200, 200]);
    await asOwner(`UPDATE organisations SET suspended_at = now(), suspended_reason = 'x' WHERE id = 'acme'`);
    expect(await open()).toEqual([404, 404]);
    await asOwner(`UPDATE organisations SET suspended_at = NULL, suspended_reason = NULL, verified_at = NULL, verified_by = NULL WHERE id = 'acme'`);
    expect(await open()).toEqual([404, 404]);
    // Its page under its ID says that nobody has checked it.
    expect((await careers(company["acme"]!)).json().company.verified).toBe(false);
    expect((await choose("beta", "acme")).json().problems).toEqual(["not_verified"]);
    await verify("beta");
    expect((await choose("beta", "acme")).json().problems).toEqual(["taken"]);
    await verify("acme");
    expect(await open()).toEqual([200, 200]);
  });

  it("is changed by Parikshaa alone; the old one still opens the page and is never another company's", async () => {
    // The company's own rule holds here too: checked first.
    expect((await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["acme"]}/address`, { address: "acme", reason: "They asked for it by mail" })).statusCode).toBe(422);
    await verify("acme");
    await verify("beta");
    await choose("acme", "acme");
    await choose("beta", "beta");
    const change = (token: string, address: string, reason = "They changed their name") => call(token, "POST", `/operator/hire/companies/${company["acme"]}/address`, { address, reason });
    expect((await change(staff["acme"]!, "acme-pay")).statusCode).toBe(404);
    expect((await change(staff["ops"]!, "beta")).statusCode).toBe(422);
    expect((await change(staff["ops"]!, "acme-pay", "no")).statusCode).toBe(422);
    const mine = async () => (await call(staff["acme"]!, "GET", "/hire/settings/place")).json().address;
    expect(await mine()).toBe("acme");
    expect((await change(staff["ops"]!, "acme-pay")).json()).toEqual({ address: "acme-pay" });
    expect(await mine()).toBe("acme-pay");
    // As the operator's own page reads it.
    await asOwner(`UPDATE organisations SET kind = 'company' WHERE id = 'acme'`);
    const listed = (await call(staff["ops"]!, "GET", "/operator/hire/companies")).json().companies.find((c: { publicId: string }) => c.publicId === company["acme"]);
    expect(listed.place).toEqual({ city: "", people: null, address: "acme-pay", older: ["acme"] });
    for (const at of ["acme", "acme-pay"]) expect((await careers(at)).json().company.publicId, at).toBe(company["acme"]);
    // Back to the first, which was always theirs.
    expect((await change(staff["ops"]!, "acme")).json()).toEqual({ address: "acme" });
    expect(await mine()).toBe("acme");

    // The company goes; its address is still nobody else's, and the app cannot hand it over.
    await expect(sql.transaction((tx) => tx.query(`UPDATE hire_addresses SET org_id = 'beta' WHERE address = 'acme'`), { "parikshaa.org_id": "acme", "parikshaa.actor": "staff" })).rejects.toThrow(/permission denied/);
    const beta = await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["beta"]}/address`, { address: "acme-pay", reason: "They asked for this one" });
    expect(beta.statusCode).toBe(422);
  });

  it("is freed by Parikshaa alone, for a reason, never from under a company in good standing; then it opens nothing and is the right company's to pick", async () => {
    await verify("acme");
    await verify("beta");
    await choose("beta", "tarang");
    const free = (token: string, address: string, reason = "It is another company's name", of = "beta") => call(token, "POST", `/operator/hire/companies/${company[of]}/address/free`, { address, reason });
    expect((await free(staff["beta"]!, "tarang")).statusCode).toBe(404);
    expect((await free(staff["ops"]!, "tarang", "no")).statusCode).toBe(422);
    expect((await free(staff["ops"]!, "tarang", undefined, "acme")).statusCode).toBe(404);
    expect((await free(staff["ops"]!, "tarang")).json().message).toMatch(/^This is where their careers page is now/);
    expect((await careers("tarang")).statusCode).toBe(200);

    await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["beta"]}/address`, { address: "beta-health", reason: "It is another company's name" });
    const seen = async () => ((await call(staff["ops"]!, "GET", "/operator/hire/companies")).json().companies as { publicId: string; place: object }[]).find((c) => c.publicId === company["beta"])!.place;
    expect(await seen()).toMatchObject({ address: "beta-health", older: ["tarang"] });
    expect((await choose("acme", "tarang")).json().problems).toEqual(["taken"]);
    expect((await free(staff["ops"]!, " Tarang ")).json()).toEqual({ address: "tarang" });
    expect((await careers("tarang")).statusCode).toBe(404);
    expect((await careers("beta-health")).statusCode).toBe(200);
    expect(await seen()).toMatchObject({ older: [] });
    expect((await free(staff["ops"]!, "tarang")).statusCode).toBe(404);
    expect((await choose("acme", "tarang")).json().address).toBe("tarang");
    expect((await careers("tarang")).json().company.name).toBe("Acme Fintech");
    const said = await asOwner(`SELECT org_id, action, detail ->> 'address' AS address, detail ->> 'reason' AS reason FROM audit_log WHERE action LIKE '%address_freed' ORDER BY action`);
    expect(said).toEqual([
      { org_id: "beta", action: "hire.address_freed", address: "tarang", reason: "It is another company's name" },
      { org_id: "parikshaa", action: "operator.address_freed", address: "tarang", reason: "It is another company's name" },
    ]);
  });

  it("is freed at once from a company that is suspended or not verified, which cannot take it back", async () => {
    for (const [name, wrong] of [["suspended", "suspended_at = now(), suspended_reason = 'x'"], ["unverified", "verified_at = NULL, verified_by = NULL"]] as const) {
      await verify("beta");
      expect((await choose("beta", `tarang-${name}`)).statusCode, name).toBe(200);
      await asOwner(`UPDATE organisations SET ${wrong} WHERE id = 'beta'`);
      const freed = await call(staff["ops"]!, "POST", `/operator/hire/companies/${company["beta"]}/address/free`, { address: `tarang-${name}`, reason: "It is another company's name" });
      expect(freed.statusCode, name).toBe(200);
      expect((await choose("beta", `tarang-${name}`)).statusCode, name).toBeGreaterThanOrEqual(400);
      await asOwner(`UPDATE organisations SET suspended_at = NULL, suspended_reason = NULL WHERE id = 'beta'`);
    }
    await expect(sql.transaction((tx) => tx.query(`SELECT hire_free_address('tarang', 'beta')`), { "parikshaa.org_id": "beta", "parikshaa.actor": "staff" })).rejects.toThrow(/only Parikshaa/);
  });
});
