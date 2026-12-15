import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { IdentityStore, LedgerStore, pgliteExecutor, PracticeStore, PrepCampusStore, PrepPlusStore, staffScope } from "@parikshaa/store";
import { confirmLearnerEmail } from "./learner-email.js";
import { PrepCampus } from "./prep-campus.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * Staff confirming a learner's email by hand (learner-email.ts, behind learner-email-cli.ts and the Staging admin
 * workflow's confirm-email): while staging sends no link, the contest still needs a confirmed address.
 * Runs as `parikshaa_app`.
 */

const A: OrgId = orgId("org-a");
const B: OrgId = orgId("org-b");

let db: PGlite;
let practice: PracticeStore;
let ledger: LedgerStore;
let claimed: string[];
let deps: Parameters<typeof confirmLearnerEmail>[0];

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const identity = new IdentityStore(sql);
  await identity.createOrganisation(A, "A");
  await identity.createOrganisation(B, "B");
  practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await practice.saveSite({ orgId: B, slug: "other", title: "Other", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  ledger = new LedgerStore(sql);
  claimed = [];
  const campus = new PrepCampus({ store: new PrepCampusStore(sql), plus: new PrepPlusStore(sql) });
  deps = {
    practice,
    ledger,
    onVerified: async (org, learner) => {
      claimed.push(`${org}:${learner.email}`);
      return campus.claim(org, learner);
    },
  };
});

afterEach(async () => {
  await db.close();
});

const audits = async (org: OrgId) => (await ledger.listAudit(staffScope(org))).filter((r) => r.action === "practice.learner_email_confirmed");

describe("confirmLearnerEmail", () => {
  it("confirms the learner's address, follows up as the link does, and writes an audit entry", async () => {
    const asha = await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash" });
    expect(asha.emailVerified).toBe(false);

    const done = await confirmLearnerEmail(deps, { site: "demo", email: "asha@example.com" });

    expect(done).toEqual({ kind: "confirmed", learnerId: asha.id, orgId: A });
    expect((await practice.learnerById(A, asha.id))?.emailVerified).toBe(true);
    expect(claimed).toEqual([`${A}:asha@example.com`]);
    const rows = await audits(A);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ actorKind: "system", target: asha.id, detail: { by: "staff", via: "learner-email-cli", site: "demo" } });
  });

  it("matches the address as sign-in does: any case, surrounding spaces", async () => {
    const asha = await practice.createLearner({ orgId: A, email: "Asha.Rao@Example.com", name: "Asha", passwordHash: "hash" });

    const done = await confirmLearnerEmail(deps, { site: "demo", email: "  asha.rao@EXAMPLE.COM " });

    expect(done.kind).toBe("confirmed");
    expect((await practice.learnerById(A, asha.id))?.emailVerified).toBe(true);
  });

  it("says so when no learner has that address, and changes nothing", async () => {
    await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash" });

    expect(await confirmLearnerEmail(deps, { site: "demo", email: "ravi@example.com" })).toEqual({ kind: "no_learner" });
    expect(await audits(A)).toHaveLength(0);
    expect(claimed).toEqual([]);
  });

  it("says so when the site does not exist", async () => {
    expect(await confirmLearnerEmail(deps, { site: "nowhere", email: "asha@example.com" })).toEqual({ kind: "no_site" });
  });

  it("leaves an address already confirmed as it is, with no second audit entry", async () => {
    const asha = await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash", verified: true });

    expect(await confirmLearnerEmail(deps, { site: "demo", email: "asha@example.com" })).toEqual({ kind: "already", learnerId: asha.id });
    expect(await audits(A)).toHaveLength(0);
    expect(claimed).toEqual([]);
  });

  it("touches only the named site's learner, not another site's with the same address", async () => {
    const mine = await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash" });
    const theirs = await practice.createLearner({ orgId: B, email: "asha@example.com", name: "Asha", passwordHash: "hash" });

    await confirmLearnerEmail(deps, { site: "demo", email: "asha@example.com" });

    expect((await practice.learnerById(A, mine.id))?.emailVerified).toBe(true);
    expect((await practice.learnerById(B, theirs.id))?.emailVerified).toBe(false);
    expect(await audits(B)).toHaveLength(0);
  });

  it("does not find an erased learner", async () => {
    const asha = await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash" });
    await practice.eraseLearner(A, asha.id);

    expect(await confirmLearnerEmail(deps, { site: "demo", email: "asha@example.com" })).toEqual({ kind: "no_learner" });
  });
});
