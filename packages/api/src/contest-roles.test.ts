import { describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import type { ApiKeyRole, StaffRole } from "@parikshaa/store";
import { can, permissionsOf, refusalOf, TWO_FACTOR_MESSAGE, waitingOnEmail, waitingOnTwoFactor, type Actor, type Permission } from "./staff-auth.js";

/**
 * Who may do what with a proctored contest (docs/learn/CONTEST.md §5.1, §2.3, §2.4): see it, download its records,
 * download its evidence, and decide its integrity cases and similarity pairs.
 */

const ORG: OrgId = orgId("acme");
const user = (role: StaffRole, extra: Partial<Extract<Actor, { kind: "user" }>> = {}): Actor => ({
  kind: "user",
  id: `u-${role}`,
  orgId: ORG,
  role,
  name: role,
  email: `${role}@acme.test`,
  totpEnabled: true,
  twoStep: true,
  ...extra,
});
const key = (role: ApiKeyRole): Actor => ({ kind: "api_key", id: `k-${role}`, orgId: ORG, role, name: "Integration" });

const CONTEST: readonly Permission[] = ["contest:read", "contest:export", "contest:export_evidence", "integrity:decide"];
const contestOf = (actor: Actor) => CONTEST.filter((p) => can(actor, p));

describe("a contest's permissions", () => {
  it("go to each person's role as §5.1 gives them, with two-step sign-in on", () => {
    const expected: Record<StaffRole, readonly Permission[]> = {
      owner: CONTEST,
      reviewer: CONTEST,
      content_reviewer: ["contest:read", "contest:export"],
      author: ["contest:read"],
      invigilator: ["contest:read"],
      viewer: ["contest:read"],
      content_editor: ["contest:read"],
      recruiter: [],
      hiring_manager: [],
      finance: [],
      moderator: [],
      support: [],
    };
    for (const [role, permissions] of Object.entries(expected)) expect(contestOf(user(role as StaffRole)), role).toEqual(permissions);
  });

  it("keep the evidence (photos, events, addresses, code) from content roles, who never see it in the console", () => {
    for (const role of ["content_reviewer", "content_editor", "author", "invigilator", "viewer"] as const) {
      expect(can(user(role), "contest:export_evidence"), role).toBe(false);
      expect(can(user(role), "integrity:decide"), role).toBe(false);
    }
  });

  it("let an invigilator watch, warn, pause and extend, but never void or decide (§2.3)", () => {
    const invigilator = user("invigilator");
    for (const p of ["contest:read", "attempt:read", "attempt:extend"] as const) expect(can(invigilator, p), p).toBe(true);
    for (const p of ["attempt:void", "attempt:review", "integrity:decide", "content:publish", "contest:export"] as const) expect(can(invigilator, p), p).toBe(false);
  });

  it("let a reviewer read the evidence, void, and decide (§2.4)", () => {
    for (const p of ["attempt:review", "attempt:void", "integrity:decide", "contest:export_evidence"] as const) expect(can(user("reviewer"), p), p).toBe(true);
  });

  it("never let a key download a contest's records or evidence or decide a case, whatever its role", () => {
    for (const role of ["content_editor", "author", "reviewer", "viewer", "invigilator", "recruiter"] as const) {
      for (const p of ["contest:export", "contest:export_evidence", "integrity:decide"] as const) expect(can(key(role), p), `${role} ${p}`).toBe(false);
    }
    // A content_editor key uploads bundles and nothing else (D31).
    expect(permissionsOf(key("content_editor"))).toEqual(["content:edit"]);
    expect(can(key("viewer"), "contest:read")).toBe(true);
    expect(can(key("recruiter"), "contest:read")).toBe(false);
  });

  it("refuse downloads and decisions without two-step sign-in, saying so; seeing a contest needs none", () => {
    const owner = user("owner", { totpEnabled: false, twoStep: false });
    expect(contestOf(owner)).toEqual(["contest:read"]);
    for (const p of ["contest:export", "contest:export_evidence", "integrity:decide"] as const) {
      expect(refusalOf(owner, p), p).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
      expect(waitingOnTwoFactor(owner), p).toContain(p);
    }
    expect(waitingOnTwoFactor(user("content_reviewer", { totpEnabled: false, twoStep: false })).filter((p) => p.startsWith("contest:"))).toEqual(["contest:export"]);
  });

  it("wait, for downloads, until an owner's address is confirmed; deciding waits on the second factor only", () => {
    const unconfirmed = user("owner", { emailUnverified: true });
    expect(contestOf(unconfirmed)).toEqual(["contest:read", "integrity:decide"]);
    expect(waitingOnEmail(unconfirmed).filter((p) => CONTEST.includes(p))).toEqual(["contest:export", "contest:export_evidence"]);
  });
});
