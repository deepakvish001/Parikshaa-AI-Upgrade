import { describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import type { ProxyStore } from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import type { ProctorService } from "./proctoring.js";
import { ProxyService } from "./proxy.js";
import type { ResultsService } from "./results.js";
import type { ExamService } from "./service.js";
import type { Actor } from "./staff-auth.js";

/**
 * A proctored contest's photos never go to the model (docs/learn/CONTEST.md §7.3, §9.3; lane C1c): its notice tells
 * candidates so, and a person reviews identities. The AI photo comparison refuses a contest's exam, one attempt or all.
 */

const OWNER: Actor = { kind: "user", id: "u-1", orgId: orgId("org-a"), role: "owner", name: "Owner", email: "o@a.test", twoStep: true };

function proxy(asked: string[]) {
  const view = async (_: Actor, attemptId: string) => ({
    examId: attemptId.startsWith("contest") ? "contest-exam" : "plain-exam",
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
    contestExam: async (_, examId) => examId === "contest-exam",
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

  it("goes on as before for any other exam", async () => {
    const asked: string[] = [];
    await expect(proxy(asked).check(OWNER, "plain-att")).rejects.toThrow("the model was asked");
    expect(asked).toEqual(["model"]);
  });
});
