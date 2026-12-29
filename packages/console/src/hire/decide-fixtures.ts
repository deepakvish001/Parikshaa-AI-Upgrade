import type { Compared, Integrity, JobReport } from "./hire-api.ts";

/** Made-up answers for the deciding screens' tests. */

export const compared = (id: string, name: string, patch: Partial<Compared> = {}): Compared => ({
  id,
  name,
  ref: id.toUpperCase(),
  status: "active",
  roundId: "r3",
  experienceYears: 2,
  overall: 85,
  rounds: [
    { id: "r2", title: "Online test", kind: "assessment", status: "passed", score: 91, rating: null, recommendation: null },
    { id: "r3", title: "AI interview", kind: "ai_interview", status: "invited", score: null, rating: null, recommendation: null },
    { id: "r6", title: "Offer", kind: "offer", status: null, score: null, rating: null, recommendation: null },
  ],
  sections: [{ title: "Coding", percent: 88 }],
  skills: [{ skill: "Node.js", level: "strong", quotes: ["Built the hostel mess API in Node"], unverified: false }],
  integrity: { level: "clear", verdict: null, signs: [], passed: ["identity"] },
  ...patch,
});
export const REPORT: JobReport = {
  applied: 65,
  byStatus: { active: 20, rejected: 44, hired: 1 },
  rounds: [
    { id: "r1", title: "Resume screening", kind: "screen", reached: 65, passed: 35, waiting: 5, rejected: 25, medianDays: 0.4 },
    { id: "r2", title: "Online test", kind: "assessment", reached: 35, passed: 14, waiting: 6, rejected: 15, medianDays: 3 },
    { id: "r4", title: "Live interview", kind: "interview", reached: 14, passed: 3, waiting: 7, rejected: 4, medianDays: 1 },
    { id: "r6", title: "Offer", kind: "offer", reached: 3, passed: 1, waiting: 1, rejected: 0, medianDays: null },
  ],
  sources: [
    { source: "careers", tag: null, applied: 16, offered: 0, hired: 0, far: 2 },
    { source: "link", tag: "linkedin", applied: 40, offered: 3, hired: 1, far: 9 },
  ],
  farRound: "Live interview",
  offers: { made: 3, waiting: 1, accepted: 1, declined: 1, expired: 0, declineReasons: { ctc: 1 } },
  hired: 1,
  joined: 0,
  didNotJoin: 0,
  medianDaysToHire: 9,
  medianDaysToLive: 6,
  signs: { cases: 6, decided: 2 },
  skills: [
    { roundId: "r2", title: "Hash maps", people: 26, percent: 76, need: 60 },
    { roundId: "r2", title: "Safe retries", people: 24, percent: 54, need: 65 },
  ],
  rejectReasons: { experience: 4, skills: 40 },
};
export const INTEGRITY: Integrity = {
  computedAt: "2026-12-28T05:00:00.000Z",
  level: "high",
  score: 40,
  reasons: [
    { code: "same_phone", severity: "high", source: "record", detail: "The same phone number is on the application of another applicant here, under another address", counts: true },
    { code: "pasted", severity: "warn", source: "pattern", detail: "Pasted 5 times", counts: true },
    { code: "ai_interview_concern", severity: "warn", source: "ai", detail: "Could not say why the lock is needed", counts: true },
    { code: "ai_interview_concern", severity: "warn", source: "ai", detail: "Answers read like a list", counts: true },
    { code: "same_network", severity: "info", source: "pattern", detail: "Took the test from the same network as 3 other applicants of this job, as in a hostel or an office", counts: false },
  ],
  coverage: { identity: "passed", browser: "flagged", duplicates: "flagged", face: "not_run" },
  verdict: null,
  reviewedBy: null,
  reviewedAt: null,
  note: null,
};
