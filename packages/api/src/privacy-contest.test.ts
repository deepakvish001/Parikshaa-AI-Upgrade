import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core";
import type { PrivacySettings } from "@parikshaa/store";
import { AUTOMATIC_HEADING, contestNoticeOf, guardianNoticeOf, noticeOf } from "./privacy.js";

/**
 * A proctored contest's notice (docs/learn/CONTEST.md §7.3, §9.5 #20, §12.2; lane C1c): the lines come from the
 * contest's policy, in English and Hindi; the face check's line says a photo is kept; what happens by itself is said
 * apart; the hash changes with the policy, so a consent commits to what was shown; and a guardian's version, in
 * English, Hindi and Hinglish. Nowhere a promise that cheating is impossible.
 */

const SETTINGS: PrivacySettings = {
  controllerName: "Parikshaa Assessments",
  grievanceName: "Grievance Officer",
  grievanceEmail: "grievance@parikshaa.test",
  purpose: "To run proctored coding contests and decide their results.",
  retentionDays: 365,
  noticeVersion: 3,
  updatedAt: "2026-12-01T00:00:00.000Z",
};
const RATED = { rated: true, mediaKeepDays: 90 };

describe("contestNoticeOf", () => {
  it("says only what the policy turns on: Standard takes no photos and shows no screen", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, RATED);
    const text = notice.contest.lines.join("\n");
    expect(text).toContain("Which keys and menus were blocked");
    expect(text).toContain("Your network address and your browser's name");
    expect(text).toContain("How your code was typed");
    expect(text).toContain("public Parikshaa integrity record");
    expect(text).not.toMatch(/screen, shared|camera's picture|second camera|Photos and screen pictures/);
    expect(notice.contest.automatic).toEqual([]);
    expect(notice.contest.hi.lines).toHaveLength(notice.contest.lines.length);
    // The organisation's notice is all there, under a hash of its own.
    const base = noticeOf(SETTINGS);
    expect(notice).toMatchObject({ version: 3, controllerName: SETTINGS.controllerName, collected: base.collected, rights: base.rights });
    expect(notice.hash).not.toBe(base.hash);
  });

  it("says Strict shares the screen, checks the face and keeps a photo when it finds something, for the days the contest keeps them", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, RATED);
    const text = notice.contest.lines.join("\n");
    expect(text).toContain("Your whole screen, shared for the whole contest");
    expect(text).toContain("When it finds one, a camera photo is taken and kept for a reviewer");
    expect(text).toContain("deleted 90 days after the results are published");
    expect(text).not.toContain("second camera");
    expect(notice.contest.hi.lines.join("\n")).toContain("पूरी स्क्रीन साझा होगी");
    expect(notice.contest.automatic).toEqual([]);
  });

  it("says apart what happens by itself in Maximum: submitted after five exits, no start with a second screen", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, RATED);
    expect(notice.contest.lines.join("\n")).toContain("It takes a photo every half minute");
    expect(notice.contest.automatic).toEqual([
      "Automatic: if you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.",
      "Automatic: the contest does not start while a second screen or a virtual camera is connected.",
    ]);
    expect(notice.contest.hi.automatic).toHaveLength(2);
    expect(AUTOMATIC_HEADING.en).toBe("In this contest, these things happen by themselves:");
  });

  it("leaves the public record out of an unrated contest's", () => {
    expect(contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { rated: false, mediaKeepDays: 90 }).contest.lines.join("\n")).not.toContain("public Parikshaa");
  });

  it("changes its hash whenever what it says changes, and only then", () => {
    const strict = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, RATED);
    expect(contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict }, { ...RATED }).hash).toBe(strict.hash);
    const hashes = new Set([
      strict.hash,
      contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, faceCheck: false }, RATED).hash,
      contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, screenSnapshotEverySeconds: null }, RATED).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { rated: true, mediaKeepDays: 30 }).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { rated: false, mediaKeepDays: 90 }).hash,
      contestNoticeOf({ ...SETTINGS, noticeVersion: 4 }, PROCTORING_PRESETS.strict, RATED).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, RATED).hash,
    ]);
    expect(hashes.size).toBe(7);
  });
});

describe("guardianNoticeOf", () => {
  it("tells a guardian, in English, Hindi and Hinglish, what the contest records, how to withdraw, and that the record names a username only", () => {
    const notice = guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, RATED);
    expect(notice.version).toBe(1);
    expect(notice.hi).toHaveLength(notice.lines.length);
    expect(notice.hiLatn).toHaveLength(notice.lines.length);
    const text = notice.lines.join("\n");
    expect(text).toContain("under 18");
    expect(text).toContain("grievance@parikshaa.test");
    expect(text).toContain("under their username only, never their name");
    expect(text).toContain("takes a photo every 30 seconds");
    expect(notice.hiLatn.join("\n")).toContain("sahmati");
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, RATED).hash).toBe(notice.hash);
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, RATED).hash).not.toBe(notice.hash);
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, RATED).lines.join("\n")).not.toContain("camera");
  });

  it("never promises that cheating cannot happen", () => {
    for (const preset of ["standard", "strict", "maximum"] as const) {
      const all = [contestNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], RATED), guardianNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], RATED)].map((n) => JSON.stringify(n)).join("\n");
      expect(all).not.toMatch(/cheat|impossible/i);
    }
  });
});
