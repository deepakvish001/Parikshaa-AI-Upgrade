import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS, orgId } from "@parikshaa/core";
import type { ProxyStore } from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import type { ProctorService } from "./proctoring.js";
import { ProxyService, contestShaped } from "./proxy.js";
import type { ResultsService } from "./results.js";
import type { ExamService } from "./service.js";
import type { Actor } from "./staff-auth.js";

/**
 * A proctored contest's photos never go to the model (docs/learn/CONTEST.md §7.3, §9.3; lane C1c): its notice tells
 * candidates so, and a person reviews identities. The AI photo comparison refuses a contest's exam, one attempt or all.
 */

const OWNER: Actor = { kind: "user", id: "u-1", orgId: orgId("org-a"), role: "owner", name: "Owner", email: "o@a.test", twoStep: true };

const PLAIN = { identity: true, snapshotEverySeconds: 60, browserEvents: true };

function proxy(asked: string[], wired = true) {
  const view = async (_: Actor, attemptId: string) => ({
    examId: attemptId.startsWith("contest") ? "contest-exam" : "plain-exam",
    policy: attemptId.startsWith("contest") ? PROCTORING_PRESETS.strict : PLAIN,
    identity: { selfie: { id: "m-1" }, id: null },
    snapshots: [],
  });
  return new ProxyService({
    store: { checks: async () => [] } as unknown as ProxyStore,
    proctor: { view, photo: async () => ({ image: Buffer.alloc(4), type: "image/jpeg" }) } as unknown as ProctorService,
    results: { results: async () => ({ rows: [{ attemptId: "contest-att", ref: "R1" }] }) } as unknown as ResultsService,
    exams: {
      authoring: async () => {
        asked.push("model");
        throw new Error("the model was asked");
      },
    } as unknown as ExamService,
    secret: "s".repeat(40),
    ...(wired ? { contestExam: async (_: unknown, examId: string) => examId === "contest-exam" } : {}),
  });
}

describe("the AI photo comparison, for a contest", () => {
  it("refuses a contest's attempt, and a contest's exam, before anything reaches the model", async () => {
    const asked: string[] = [];
    const service = proxy(asked);
    await expect(service.check(OWNER, "contest-att")).rejects.toMatchObject({ status: 409, code: "not_for_contests" });
    await expect(service.checkAll(OWNER, "contest-exam", 10)).rejects.toBeInstanceOf(ContestError);
    expect(asked).toEqual([]);
  });

  it("fails closed: refuses a contest's attempt even when nobody told it which exams are contests", async () => {
    const asked: string[] = [];
    const unwired = proxy(asked, false);
    await expect(unwired.check(OWNER, "contest-att")).rejects.toMatchObject({ status: 409, code: "not_for_contests" });
    await expect(unwired.checkAll(OWNER, "contest-exam", 10)).rejects.toMatchObject({ code: "not_for_contests" });
    expect(asked).toEqual([]);
    for (const preset of ["standard", "strict", "maximum"] as const) expect(contestShaped(PROCTORING_PRESETS[preset]), preset).toBe(true);
    expect(contestShaped(PLAIN)).toBe(false);
    expect(contestShaped({ ...PLAIN, screenShare: true, audio: true })).toBe(false);
  });

  it("goes on as before for any other exam", async () => {
    const asked: string[] = [];
    await expect(proxy(asked).check(OWNER, "plain-att")).rejects.toThrow("the model was asked");
    expect(asked).toEqual(["model"]);
  });
});
