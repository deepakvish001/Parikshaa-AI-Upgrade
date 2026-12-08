import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS } from "./contest.js";
import {
  INTEGRITY_KINDS,
  INTEGRITY_RULES,
  SINGLE_REVIEW_APPEAL_WAIT_MS,
  appealDeadline,
  counterUpdatesOf,
  evaluateRules,
  evidenceUntil,
  isSingleReview,
  nextCaseState,
  publicEligible,
  reviewRefusal,
  type CountedEvent,
  type EventCounts,
  type RuleContext,
} from "./integrity.js";

/** From signals to a person's decision (docs/learn/CONTEST.md §5.10, §12.1). */

const MIN = 60_000;
const strict: RuleContext = { policy: PROCTORING_PRESETS.strict };
const maximum: RuleContext = { policy: PROCTORING_PRESETS.maximum };

/** Counts as proctor_event_counts would hold them after these events, through counterUpdatesOf. */
function countsOf(events: readonly CountedEvent[]): EventCounts {
  const counts: Record<string, { n: number; awayMs: number }> = {};
  for (const e of events) {
    for (const u of counterUpdatesOf(e)) {
      const now = counts[u.key] ?? { n: 0, awayMs: 0 };
      counts[u.key] = { n: now.n + u.n, awayMs: now.awayMs + u.awayMs };
    }
  }
  return counts;
}
const times = <T>(k: number, make: (i: number) => T): T[] => Array.from({ length: k }, (_, i) => make(i));
const hits = (counts: EventCounts, context: RuleContext = strict) => evaluateRules(counts, context).map((h) => `${h.kind}:${h.severity}`);

describe("counting events", () => {
  it("adds one to the event's own kind, and the time a span lasted to the kind that began it", () => {
    expect(counterUpdatesOf({ kind: "tab_hidden" })).toEqual([{ key: "tab_hidden", n: 1, awayMs: 0 }]);
    expect(counterUpdatesOf({ kind: "tab_visible", detail: { awayMs: 4_200 } })).toEqual([
      { key: "tab_visible", n: 1, awayMs: 0 },
      { key: "tab_hidden", n: 0, awayMs: 4_200 },
    ]);
    expect(counterUpdatesOf({ kind: "face_back", detail: { awayMs: 30_000 } })).toContainEqual({ key: "no_face", n: 0, awayMs: 30_000 });
    expect(counterUpdatesOf({ kind: "face_back", detail: { awayMs: 30_000, from: "face_turned" } })).toContainEqual({ key: "face_turned", n: 0, awayMs: 30_000 });
    // A kind that ends no span keeps its own time.
    expect(counterUpdatesOf({ kind: "face_check_unavailable", source: "server", detail: { gapMs: 120_500 } })).toEqual([
      { key: "face_check_unavailable", n: 1, awayMs: 120_500 },
    ]);
  });

  it("counts an exit from full screen only when the page did not expect it", () => {
    expect(counterUpdatesOf({ kind: "fullscreen_exit", detail: { n: 1 } })).toContainEqual({ key: "fullscreen_exit.counted", n: 1, awayMs: 0 });
    expect(counterUpdatesOf({ kind: "fullscreen_exit", detail: { n: 1, expected: true } }).map((u) => u.key)).toEqual(["fullscreen_exit"]);
  });

  it("counts a window away only when it was away longer than 2 s", () => {
    expect(counterUpdatesOf({ kind: "focus", detail: { awayMs: 1_900 } }).map((u) => u.key)).toEqual(["focus", "blur"]);
    expect(counterUpdatesOf({ kind: "focus", detail: { awayMs: 2_100 } })).toContainEqual({ key: "blur.long", n: 1, awayMs: 0 });
  });

  it("keeps the server's offline time apart from the page's, which the page could make small", () => {
    expect(countsOf([{ kind: "offline", source: "server", detail: { gapMs: 90_000 } }])).toEqual({
      offline: { n: 1, awayMs: 90_000 },
      "offline.server": { n: 1, awayMs: 90_000 },
    });
    expect(countsOf([{ kind: "offline" }, { kind: "online", detail: { awayMs: 90_000 } }])).toEqual({
      offline: { n: 1, awayMs: 90_000 },
      online: { n: 1, awayMs: 0 },
    });
  });

  it("takes a time only when it is a sane number of milliseconds", () => {
    for (const detail of [{ awayMs: -5 }, { awayMs: "9000" }, { awayMs: Number.NaN }, { awayMs: Infinity }, null]) {
      expect(counterUpdatesOf({ kind: "tab_visible", detail }), JSON.stringify(detail)).toEqual([{ key: "tab_visible", n: 1, awayMs: 0 }]);
    }
    expect(counterUpdatesOf({ kind: "tab_visible", detail: { awayMs: 1e12 } })).toContainEqual({ key: "tab_hidden", n: 0, awayMs: 12 * 60 * MIN });
  });
});

describe("the rules", () => {
  it("cover every kind but those a person opens, each with a warn rule or a high one", () => {
    const ruled = new Set(INTEGRITY_RULES.map((r) => r.kind));
    expect(INTEGRITY_KINDS.filter((k) => !ruled.has(k))).toEqual(["similarity", "manual"]);
    expect(new Set(INTEGRITY_RULES.map((r) => r.rule)).size).toBe(INTEGRITY_RULES.length);
    for (const r of INTEGRITY_RULES) expect(r.rule.length, r.rule).toBeLessThanOrEqual(60);
  });

  it("cross nothing for a quiet attempt", () => {
    expect(evaluateRules({}, maximum)).toEqual([]);
    expect(hits(countsOf([{ kind: "tab_hidden" }, { kind: "voice" }, { kind: "fullscreen_exit", detail: { expected: true } }]))).toEqual([]);
  });

  it("count tab switches and long blurs together: more than 5 a warning, more than 15 high, one case", () => {
    const switches = (k: number) => countsOf(times(k, (i) => (i % 2 === 0 ? { kind: "tab_hidden" } : { kind: "focus", detail: { awayMs: 5_000 } })));
    expect(hits(switches(5))).toEqual([]);
    expect(hits(switches(6))).toEqual(["tab_switches:warn"]);
    expect(hits(switches(16))).toEqual(["tab_switches:high"]);
    expect(evaluateRules(switches(16), strict)[0]).toMatchObject({ rule: "tab_switches>15", summary: "Left the tab or the window 16 times" });
    // Short blurs are not switches.
    expect(hits(countsOf(times(40, () => ({ kind: "focus", detail: { awayMs: 800 } }))))).toEqual([]);
  });

  it("count only the exits the page did not expect, and call reaching the auto-submit limit high", () => {
    const exits = (k: number, expected = false) => countsOf(times(k, () => ({ kind: "fullscreen_exit", detail: { expected } })));
    expect(hits(exits(3))).toEqual([]);
    expect(hits(exits(4))).toEqual(["fullscreen_exits:warn"]);
    expect(hits(exits(20, true))).toEqual([]);
    expect(hits(exits(5), maximum)).toEqual(["fullscreen_exits:high"]);
    // Without an auto-submit limit, many exits stay a warning for a person to look at.
    expect(hits(exits(30), strict)).toEqual(["fullscreen_exits:warn"]);
  });

  it("read pastes from outside by the clipboard mode", () => {
    expect(hits(countsOf(times(3, () => ({ kind: "paste_blocked" }))))).toEqual(["paste_outside:warn"]);
    expect(hits(countsOf([{ kind: "large_paste" }]), { policy: PROCTORING_PRESETS.standard })).toEqual(["paste_outside:warn"]);
    expect(hits(countsOf([{ kind: "large_paste" }]), strict)).toEqual([]);
  });

  it("time the face, the camera, the screen, the phone and the server's offline", () => {
    const span = (kind: string, ms: number, source?: "server") => countsOf([{ kind, ...(source ? { source } : {}), detail: { awayMs: ms } }]);
    expect(hits(span("face_back", MIN))).toEqual([]);
    expect(hits(span("face_back", MIN + 1))).toEqual(["no_face:warn"]);
    expect(hits(span("face_back", 5 * MIN + 1))).toEqual(["no_face:high"]);
    expect(hits(countsOf([{ kind: "face_back", detail: { awayMs: 3 * MIN + 1, from: "face_turned" } }]))).toEqual(["face_turned:warn"]);
    expect(hits(span("camera_on", 2 * MIN + 1))).toEqual(["camera:warn"]);
    expect(hits(countsOf([{ kind: "virtual_camera", detail: { label: "OBS Virtual Camera" } }]))).toEqual(["camera:high"]);
    expect(hits(countsOf([{ kind: "frozen_camera", source: "server" }, { kind: "camera_on", detail: { awayMs: 3 * MIN } }]))).toEqual(["camera:high"]);
    expect(hits(countsOf([{ kind: "screen_missing", source: "server" }]))).toEqual(["screen_share:warn"]);
    expect(hits(countsOf([{ kind: "screen_share_off" }, { kind: "screen_share_on", detail: { awayMs: 2 * MIN + 1 } }]))).toEqual(["screen_share:high"]);
    expect(hits(countsOf([{ kind: "third_eye_lost", source: "server" }, { kind: "third_eye_back", source: "server", detail: { gapMs: 3 * MIN + 1 } }]))).toEqual([
      "third_eye:warn",
    ]);
    expect(hits(span("offline", 5 * MIN + 1, "server"))).toEqual(["offline:warn"]);
    // The page's own offline time is not what the rule reads.
    expect(hits(countsOf([{ kind: "offline" }, { kind: "online", detail: { awayMs: 30 * MIN } }]))).toEqual([]);
    // The face check: only when the contest checks faces.
    const unavailable = countsOf([{ kind: "face_check_unavailable", source: "server", detail: { gapMs: 2 * MIN + 1 } }]);
    expect(hits(unavailable)).toEqual(["face_check:warn"]);
    expect(hits(unavailable, { policy: PROCTORING_PRESETS.standard })).toEqual([]);
  });

  it("call two faces, a second screen and a session used from two places high at once", () => {
    expect(hits(countsOf([{ kind: "many_faces", detail: { count: 2 } }]))).toEqual(["many_faces:high"]);
    expect(hits(countsOf([{ kind: "second_screen" }]))).toEqual(["second_screen:high"]);
    expect(hits(countsOf([{ kind: "device_cloned", source: "server" }]))).toEqual(["sessions:high"]);
    expect(hits(countsOf([{ kind: "session_takeover", source: "server" }]))).toEqual([]);
    expect(hits(countsOf([{ kind: "session_takeover", source: "server" }, { kind: "session_takeover", source: "server" }]))).toEqual(["sessions:warn"]);
    expect(hits(countsOf([{ kind: "device_changed", source: "server" }, { kind: "network_changed", source: "server" }]))).toEqual(["sessions:warn"]);
    // A network changing alone is common (a phone's hotspot): no case.
    expect(hits(countsOf(times(5, () => ({ kind: "network_changed", source: "server" as const }))))).toEqual([]);
  });

  it("weigh what only the service knows: identity, a late entry shared, a proxy", () => {
    expect(hits({}, { ...strict, identity: "rejected" })).toEqual(["identity:high"]);
    expect(hits({}, { ...strict, identity: "not_taken" })).toEqual(["identity:high"]);
    expect(hits({}, { policy: PROCTORING_PRESETS.standard, identity: "not_taken" })).toEqual([]);
    expect(hits({}, { ...strict, identity: "pending" })).toEqual([]);
    const late = countsOf([{ kind: "late_entry", source: "server" }]);
    expect(hits(late)).toEqual([]);
    expect(hits(late, { ...strict, lateEntryShared: true })).toEqual(["late_entry:warn"]);
    expect(hits({}, { ...strict, proxy: { samePhoto: false, sameOriginWithOtherSignal: true } })).toEqual(["proxy:warn"]);
    expect(hits({}, { ...strict, proxy: { samePhoto: true, sameOriginWithOtherSignal: true } })).toEqual(["proxy:high"]);
    expect(hits({}, { ...strict, proxy: { samePhoto: false, sameOriginWithOtherSignal: false } })).toEqual([]);
  });

  it("read devtools, typing bursts and voice by their counts", () => {
    expect(hits(countsOf([{ kind: "devtools", detail: { how: "size" } }]))).toEqual(["devtools:warn"]);
    expect(hits(countsOf(times(2, () => ({ kind: "devtools_key" }))))).toEqual([]);
    expect(hits(countsOf(times(3, () => ({ kind: "devtools_key" }))))).toEqual(["devtools:warn"]);
    expect(hits(countsOf(times(2, () => ({ kind: "typing_burst", source: "server" as const }))))).toEqual(["typing:warn"]);
    expect(hits(countsOf(times(3, () => ({ kind: "voice" }))))).toEqual(["voice:warn"]);
  });
});

describe("a case's journey", () => {
  const facts = (state: Parameters<typeof nextCaseState>[0]["state"], countersigned = false, notified = false) => ({ state, countersigned, notified });

  it("goes open → confirmed → countersigned → told → appealed → upheld or overturned", () => {
    expect(nextCaseState(facts("open"), "confirm")).toBe("confirmed");
    expect(nextCaseState(facts("open"), "clear")).toBe("cleared");
    expect(nextCaseState(facts("open"), "expire")).toBe("cleared");
    expect(nextCaseState(facts("confirmed"), "countersign")).toBe("confirmed");
    expect(nextCaseState(facts("confirmed"), "dispute")).toBe("open");
    expect(nextCaseState(facts("confirmed", true, true), "appeal")).toBe("appealed");
    expect(nextCaseState(facts("appealed", true, true), "uphold")).toBe("upheld");
    expect(nextCaseState(facts("appealed", true, true), "overturn")).toBe("overturned");
  });

  it("refuses every step out of turn", () => {
    expect(nextCaseState(facts("confirmed"), "appeal")).toBeNull();
    expect(nextCaseState(facts("confirmed", true), "appeal")).toBeNull();
    expect(nextCaseState(facts("confirmed", true), "countersign")).toBeNull();
    expect(nextCaseState(facts("confirmed", true), "dispute")).toBeNull();
    expect(nextCaseState(facts("confirmed", true), "clear")).toBeNull();
    expect(nextCaseState(facts("cleared"), "confirm")).toBeNull();
    expect(nextCaseState(facts("cleared"), "appeal")).toBeNull();
    expect(nextCaseState(facts("open"), "countersign")).toBeNull();
    expect(nextCaseState(facts("open"), "uphold")).toBeNull();
    for (const done of ["upheld", "overturned"] as const) {
      for (const a of ["clear", "confirm", "countersign", "dispute", "appeal", "uphold", "overturn", "expire"] as const) expect(nextCaseState(facts(done, true, true), a), `${done} ${a}`).toBeNull();
    }
  });

  it("asks different people by the organisation's number of reviewers (§12.1)", () => {
    const decided = { decidedBy: "u-1", countersignedBy: null };
    const signed = { decidedBy: "u-1", countersignedBy: "u-2" };
    expect(reviewRefusal("countersign", "u-1", decided, 3)).toBe("same_person");
    expect(reviewRefusal("countersign", "u-1", decided, 2)).toBe("same_person");
    expect(reviewRefusal("countersign", "u-1", decided, 1)).toBeNull();
    expect(reviewRefusal("countersign", "u-2", decided, 3)).toBeNull();
    expect(reviewRefusal("appeal", "u-2", signed, 3)).toBe("same_person");
    expect(reviewRefusal("appeal", "u-1", signed, 3)).toBe("same_person");
    expect(reviewRefusal("appeal", "u-3", signed, 3)).toBeNull();
    expect(reviewRefusal("appeal", "u-2", signed, 2)).toBeNull();
    expect(reviewRefusal("appeal", "u-1", signed, 2)).toBe("same_person");
  });

  it("lets one reviewer do every step, but not decide an appeal within a day of it", () => {
    const alone = { decidedBy: "owner", countersignedBy: "owner" };
    const filedAt = Date.UTC(2026, 11, 20);
    expect(isSingleReview(alone)).toBe(true);
    expect(isSingleReview({ decidedBy: "u-1", countersignedBy: "u-2" })).toBe(false);
    expect(isSingleReview({ decidedBy: null, countersignedBy: null })).toBe(false);
    expect(reviewRefusal("appeal", "owner", alone, 1, { filedAt, now: filedAt + SINGLE_REVIEW_APPEAL_WAIT_MS - 1 })).toBe("too_soon");
    expect(reviewRefusal("appeal", "owner", alone, 1, { filedAt, now: filedAt + SINGLE_REVIEW_APPEAL_WAIT_MS })).toBeNull();
  });

  it("counts the appeal days from when the learner was told, and keeps evidence 180 days after the contest", () => {
    const told = Date.UTC(2026, 11, 22, 9);
    expect(new Date(appealDeadline(told, 7)).toISOString()).toBe("2026-12-29T09:00:00.000Z");
    expect(new Date(evidenceUntil(Date.UTC(2026, 11, 20, 12))).toISOString()).toBe("2027-06-18T12:00:00.000Z");
  });

  it("is public only when confirmed or upheld, countersigned, told, final, and of a rated contest", () => {
    const now = Date.UTC(2027, 0, 10);
    const done = { state: "confirmed" as const, countersignedAt: now - 9, notifiedAt: now - 8, finalAt: now - 1, rated: true };
    expect(publicEligible(done, now)).toBe(true);
    expect(publicEligible({ ...done, state: "upheld" }, now)).toBe(true);
    expect(publicEligible({ ...done, state: "overturned" }, now)).toBe(false);
    expect(publicEligible({ ...done, state: "cleared" }, now)).toBe(false);
    expect(publicEligible({ ...done, state: "appealed" }, now)).toBe(false);
    expect(publicEligible({ ...done, rated: false }, now)).toBe(false);
    expect(publicEligible({ ...done, notifiedAt: null }, now)).toBe(false);
    expect(publicEligible({ ...done, countersignedAt: null }, now)).toBe(false);
    expect(publicEligible({ ...done, finalAt: null }, now)).toBe(false);
    expect(publicEligible({ ...done, finalAt: now + 1 }, now)).toBe(false);
  });
});
