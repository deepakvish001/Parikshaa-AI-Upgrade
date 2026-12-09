import { describe, expect, it } from "vitest";
import {
  CODE_LANGUAGES,
  groupProblems,
  PROCTORING_PRESETS,
  presetOf,
  proctoringProblems,
  SINGLE_REVIEW_APPEAL_WAIT_MS,
  type ProctoringPolicy,
} from "@parikshaa/core/browser";
import type { ContestGroup } from "../contest-api.ts";
import { ago, RULES } from "./ContestKit.tsx";
import { CONTEST_LANGUAGES } from "./ContestWizard.tsx";

/**
 * The console's copy of core's contest rules (ContestKit.tsx RULES says why it is a copy) is core's, field for field
 * and answer for answer: a change in core/src/contest.ts or integrity.ts fails here until the copy follows it.
 */

const strict = PROCTORING_PRESETS.strict;
const POLICIES: readonly ProctoringPolicy[] = [
  ...Object.values(PROCTORING_PRESETS),
  { ...strict, fullscreen: { enforce: true, autoSubmitAfter: 5 } },
  { ...strict, fullscreen: { enforce: false, autoSubmitAfter: 5 } },
  { ...strict, fullscreen: { enforce: true, autoSubmitAfter: 1 } },
  { ...strict, screenShare: false },
  { ...strict, screenSnapshotEverySeconds: 10 },
  { ...strict, snapshotEverySeconds: null },
  { ...strict, thirdEye: { everySeconds: 5 } },
  { ...strict, thirdEye: { everySeconds: 30 } },
  { ...PROCTORING_PRESETS.standard, singleScreen: "flag" },
  { identity: false, snapshotEverySeconds: null, browserEvents: true },
  { ...PROCTORING_PRESETS.standard, clipboard: undefined, blockKeys: undefined, devtools: undefined } as unknown as ProctoringPolicy,
];

const GROUPS: readonly (readonly [readonly ContestGroup[], number, number])[] = [
  [[], 10, 100],
  [
    [
      { label: "Small", points: 30, from: 1, to: 4 },
      { label: "Large", points: 70, from: 5, to: 10 },
    ],
    10,
    100,
  ],
  [
    [
      { label: "", points: 30, from: 1, to: 4 },
      { label: "Overlap", points: 60, from: 4, to: 12 },
    ],
    10,
    100,
  ],
  [[{ label: "Odd", points: -1, from: 0, to: 0 }], 3, 5],
  [Array.from({ length: 51 }, (_, i) => ({ label: `G${i}`, points: 1, from: i + 1, to: i + 1 })), 60, 51],
];

describe("the console's copy of core's contest rules", () => {
  it("has core's presets and single-review wait", () => {
    expect(RULES.presets).toEqual(PROCTORING_PRESETS);
    expect(RULES.singleReviewAppealWaitMs).toBe(SINGLE_REVIEW_APPEAL_WAIT_MS);
  });

  it("names a policy's preset and its problems as core does", () => {
    for (const policy of POLICIES) {
      expect(RULES.presetOf(policy)).toBe(presetOf(policy));
      expect(RULES.proctoringProblems(policy)).toEqual(proctoringProblems(policy));
    }
  });

  it("checks IOI groups as core does", () => {
    for (const [groups, tests, points] of GROUPS) expect(RULES.groupProblems(groups, tests, points)).toEqual(groupProblems(groups, tests, points));
  });

  it("offers only languages the judge has", () => {
    for (const language of CONTEST_LANGUAGES) expect(CODE_LANGUAGES as readonly string[]).toContain(language);
  });

  it("says how long ago, as the console's kit does", () => {
    const now = Date.parse("2027-01-10T05:00:00.000Z");
    expect(ago("2027-01-10T04:59:40.000Z", now)).toBe("just now");
    expect(ago("2027-01-10T04:57:00.000Z", now)).toBe("3 min ago");
    expect(ago("2027-01-10T02:00:00.000Z", now)).toBe("3 h ago");
    expect(ago("2027-01-07T05:00:00.000Z", now)).toBe("3 days ago");
  });
});
