import { describe, expect, it } from "vitest";
import { PHONE_EVENTS, PROCTORING_PRESETS } from "./contest.js";
import {
  INTEGRITY_KINDS,
  INTEGRITY_RULES,
  NO_COUNT,
  SINGLE_REVIEW_APPEAL_WAIT_MS,
  appealDeadline,
  applyCounterUpdate,
  counterKeyOf,
  counterUpdatesOf,
  evaluateRules,
  evidenceUntil,
  isSingleReview,
  nextCaseState,
  publicEligible,
  reviewRefusal,
  type CountedEvent,
  type EventCount,
  type EventCounts,
  type RuleContext,
} from "./integrity.js";

/** From signals to a person's decision (docs/learn/CONTEST.md §5.10, §12.1). */

const MIN = 60_000;
const strict: RuleContext = { policy: PROCTORING_PRESETS.strict };
const maximum: RuleContext = { policy: PROCTORING_PRESETS.maximum };

/** An event and when it reached the server (ms from the attempt's start; 0 when it does not matter). */
type Arrived = CountedEvent & { readonly at?: number };

/** Counts as proctor_event_counts would hold them after these events, through counterUpdatesOf and applyCounterUpdate. */
function countsOf(events: readonly Arrived[]): EventCounts {
  const counts: Record<string, EventCount> = {};
  for (const e of events) {
    for (const u of counterUpdatesOf(e)) counts[u.key] = applyCounterUpdate(counts[u.key], u, e.at ?? 0);
  }
  return counts;
}
const times = <T>(k: number, make: (i: number) => T): T[] => Array.from({ length: k }, (_, i) => make(i));
const hits = (counts: EventCounts, context: RuleContext = strict, now = 0) => evaluateRules(counts, context, now).map((h) => `${h.kind}:${h.severity}`);

describe("counting events", () => {
  it("adds one to the event's own kind, opens the span a kind begins, and closes it on the kind that began it", () => {
    expect(counterUpdatesOf({ kind: "voice" })).toEqual([{ key: "voice", n: 1, awayMs: 0 }]);
    expect(counterUpdatesOf({ kind: "tab_hidden" })).toEqual([{ key: "tab_hidden", n: 1, awayMs: 0, span: { opens: true, lastedMs: 0 } }]);
    expect(counterUpdatesOf({ kind: "tab_visible", detail: { awayMs: 4_200 } })).toEqual([
      { key: "tab_visible", n: 1, awayMs: 0 },
      { key: "tab_hidden", n: 0, awayMs: 0, span: { opens: false, reportedMs: 4_200 } },
    ]);
    expect(counterUpdatesOf({ kind: "face_back", detail: { awayMs: 30_000 } })).toContainEqual({ key: "no_face", n: 0, awayMs: 0, span: { opens: false, reportedMs: 30_000 } });
    expect(counterUpdatesOf({ kind: "face_back", detail: { awayMs: 30_000, from: "face_turned" } }).map((u) => u.key)).toEqual(["face_back", "face_turned"]);
    // A covered lens has an end: the camera_on that says so.
    expect(counterUpdatesOf({ kind: "camera_on", detail: { awayMs: 9_000, from: "camera_blocked" } }).map((u) => u.key)).toEqual(["camera_on", "camera_blocked"]);
    // A `from` that is not one of the kinds the event ends is not taken.
    expect(counterUpdatesOf({ kind: "camera_on", detail: { awayMs: 9_000, from: "tab_hidden" } }).map((u) => u.key)).toEqual(["camera_on", "camera_off"]);
    // A kind that ends no span and begins none keeps its own time.
    expect(counterUpdatesOf({ kind: "face_check_unavailable", source: "server", detail: { gapMs: 120_500 } })).toEqual([
      { key: "face_check_unavailable.server", n: 1, awayMs: 120_500 },
    ]);
  });

  it("keeps a span open until its end comes, from when it was first opened, and takes the time the end reports", () => {
    const opens = counterUpdatesOf({ kind: "camera_off" })[0]!;
    const closes = (ms: number) => counterUpdatesOf({ kind: "camera_on", detail: ms > 0 ? { awayMs: ms } : null })[1]!;
    let c = applyCounterUpdate(undefined, opens, 1_000);
    expect(c).toEqual({ n: 1, awayMs: 0, openSince: 1_000 });
    c = applyCounterUpdate(c, opens, 5_000);
    expect(c).toEqual({ n: 2, awayMs: 0, openSince: 1_000 });
    c = applyCounterUpdate(c, closes(20_000), 9_000);
    expect(c).toEqual({ n: 2, awayMs: 20_000, openSince: null });
    // An end that reports no time: the server's own measure, from when the span opened.
    c = applyCounterUpdate(applyCounterUpdate(c, opens, 30_000), closes(0), 42_000);
    expect(c).toEqual({ n: 3, awayMs: 32_000, openSince: null });
    // An end whose beginning never came adds what it reports; a second end adds nothing it does not report.
    expect(applyCounterUpdate(NO_COUNT, closes(7_000), 1)).toEqual({ n: 0, awayMs: 7_000, openSince: null });
    expect(applyCounterUpdate(NO_COUNT, closes(0), 1)).toEqual(NO_COUNT);
  });

  it("opens the server's span as long ago as the server says it began", () => {
    const [u] = counterUpdatesOf({ kind: "offline", source: "server", detail: { gapMs: 50_000 } });
    expect(u).toEqual({ key: "offline.server", n: 1, awayMs: 0, span: { opens: true, lastedMs: 50_000 } });
    expect(applyCounterUpdate(undefined, u!, 100_000)).toEqual({ n: 1, awayMs: 0, openSince: 50_000 });
  });

  it("counts an exit from full screen only when the page did not expect it", () => {
    expect(counterUpdatesOf({ kind: "fullscreen_exit", detail: { n: 1 } })).toContainEqual({ key: "fullscreen_exit.counted", n: 1, awayMs: 0 });
    expect(counterUpdatesOf({ kind: "fullscreen_exit", detail: { n: 1, expected: true } }).map((u) => u.key)).toEqual(["fullscreen_exit"]);
  });

  it("counts a window away only when it was away longer than 2 s, and the tab was not hidden meanwhile", () => {
    expect(counterUpdatesOf({ kind: "focus", detail: { awayMs: 1_900 } }).map((u) => u.key)).toEqual(["focus", "blur"]);
    expect(counterUpdatesOf({ kind: "focus", detail: { awayMs: 2_100 } })).toContainEqual({ key: "blur.long", n: 1, awayMs: 0 });
    expect(counterUpdatesOf({ kind: "focus", detail: { awayMs: 2_100, hidden: true } }).map((u) => u.key)).toEqual(["focus", "blur"]);
  });

  it("keeps the phone's and the server's apart from the page's, by key", () => {
    expect(counterKeyOf("tab_hidden", "page")).toBe("tab_hidden");
    expect(counterKeyOf("tab_hidden", undefined)).toBe("tab_hidden");
    expect(counterKeyOf(PHONE_EVENTS.phone_backgrounded, "phone")).toBe("tab_hidden.phone");
    expect(counterKeyOf("camera_off", "server")).toBe("camera_off.server");
    // What only the server observes keeps its name.
    expect(counterKeyOf("third_eye_lost", "server")).toBe("third_eye_lost");
    expect(counterKeyOf("device_cloned", "server")).toBe("device_cloned");
    // The phone's count only: it has no derived keys and opens no span (its silence is the server's third_eye_lost).
    expect(counterUpdatesOf({ kind: PHONE_EVENTS.phone_backgrounded, source: "phone" })).toEqual([{ key: "tab_hidden.phone", n: 1, awayMs: 0 }]);
    expect(counterUpdatesOf({ kind: "camera_on", source: "phone", detail: { awayMs: 9_000 } })).toEqual([
      { key: "camera_on.phone", n: 1, awayMs: 0 },
      { key: "camera_off.phone", n: 0, awayMs: 9_000 },
    ]);
    // The server's offline and the page's are two counts; the page's online never ends the server's.
    expect(countsOf([{ kind: "offline", source: "server", detail: { gapMs: 90_000 }, at: 90_000 }, { kind: "online", detail: { awayMs: 1_000 }, at: 95_000 }])).toEqual({
      "offline.server": { n: 1, awayMs: 0, openSince: 0 },
      online: { n: 1, awayMs: 0, openSince: null },
      offline: { n: 0, awayMs: 1_000, openSince: null },
    });
    expect(countsOf([{ kind: "offline", source: "server", detail: { gapMs: 90_000 }, at: 90_000 }, { kind: "online", source: "server", detail: { gapMs: 200_000 }, at: 200_000 }])).toEqual({
      "offline.server": { n: 1, awayMs: 200_000, openSince: null },
      "online.server": { n: 1, awayMs: 0, openSince: null },
    });
  });

  it("knows no kind by an object's own property names", () => {
    expect(counterUpdatesOf({ kind: "constructor", detail: { awayMs: 5 } })).toEqual([{ key: "constructor", n: 1, awayMs: 5 }]);
  });

  it("takes a time only when it is a sane number of milliseconds", () => {
    for (const detail of [{ awayMs: -5 }, { awayMs: "9000" }, { awayMs: Number.NaN }, { awayMs: Infinity }, null]) {
      expect(countsOf([{ kind: "tab_visible", detail }]), JSON.stringify(detail)).toEqual({ tab_visible: { n: 1, awayMs: 0, openSince: null }, tab_hidden: NO_COUNT });
    }
    expect(countsOf([{ kind: "tab_visible", detail: { awayMs: 1e12 } }])["tab_hidden"]).toEqual({ n: 0, awayMs: 12 * 60 * MIN, openSince: null });
    // Nor does an open span count for more than a contest can last.
    expect(evaluateRules(countsOf([{ kind: "no_face", at: 0 }]), strict, 1e12)[0]).toMatchObject({ summary: "No face on camera for 720 min" });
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
    expect(evaluateRules({}, maximum, 0)).toEqual([]);
    expect(hits(countsOf([{ kind: "tab_hidden" }, { kind: "voice" }, { kind: "fullscreen_exit", detail: { expected: true } }]))).toEqual([]);
  });

  it("count tab switches and long blurs together: more than 5 a warning, more than 15 high, one case", () => {
    const switches = (k: number) => countsOf(times(k, (i) => (i % 2 === 0 ? { kind: "tab_hidden" } : { kind: "focus", detail: { awayMs: 5_000 } })));
    expect(hits(switches(5))).toEqual([]);
    expect(hits(switches(6))).toEqual(["tab_switches:warn"]);
    expect(hits(switches(16))).toEqual(["tab_switches:high"]);
    expect(evaluateRules(switches(16), strict, 0)[0]).toMatchObject({ rule: "tab_switches>15", summary: "Left the tab or the window 16 times" });
    // Short blurs are not switches.
    expect(hits(countsOf(times(40, () => ({ kind: "focus", detail: { awayMs: 800 } }))))).toEqual([]);
  });

  it("count one tab switch once, as a browser reports it: blur, hidden, focus, visible", () => {
    // Headful Chromium, one switch of about 2.5 s: blur at 569 ms, hidden at 571, focus and visible at 3124.
    const switchAt = (t: number): Arrived[] => [
      { kind: "blur", at: t + 569 },
      { kind: "tab_hidden", at: t + 571 },
      { kind: "focus", detail: { awayMs: 2_555, hidden: true }, at: t + 3_124 },
      { kind: "tab_visible", detail: { awayMs: 2_553 }, at: t + 3_124 },
    ];
    const switches = (k: number) => countsOf(times(k, (i) => switchAt(i * 10_000)).flat());
    expect(hits(switches(3), strict, 60_000)).toEqual([]);
    expect(hits(switches(5), strict, 60_000)).toEqual([]);
    expect(evaluateRules(switches(6), strict, 60_000)).toEqual([
      { kind: "tab_switches", severity: "warn", rule: "tab_switches>5", summary: "Left the tab or the window 6 times" },
    ]);
    expect(evaluateRules(switches(16), strict, 200_000)[0]).toMatchObject({ severity: "high", summary: "Left the tab or the window 16 times" });
    // Another window over this one, the tab still showing: a blur and a focus, one switch.
    expect(countsOf([{ kind: "blur", at: 0 }, { kind: "focus", detail: { awayMs: 5_000 }, at: 5_000 }])["blur.long"]).toEqual({ n: 1, awayMs: 0, openSince: null });
  });

  it("do not take the phone for the laptop: its going to the background is not a tab switch, its camera not the webcam", () => {
    const phone = (kind: string, detail: Record<string, unknown> | null = null): Arrived => ({ kind, source: "phone", detail });
    expect(hits(countsOf(times(16, () => phone(PHONE_EVENTS.phone_backgrounded))), maximum, 60 * MIN)).toEqual([]);
    expect(hits(countsOf([phone(PHONE_EVENTS.phone_camera_off), phone(PHONE_EVENTS.phone_camera_on, { awayMs: 3 * MIN })]), maximum, 60 * MIN)).toEqual([]);
    // The phone's silence is the server's to see: third_eye_lost, never back.
    expect(hits(countsOf([{ kind: "third_eye_lost", source: "server", detail: { gapMs: 60_000 }, at: 10 * MIN }]), maximum, 13 * MIN)).toEqual(["third_eye:warn"]);
    expect(hits(countsOf([{ kind: "third_eye_lost", source: "server", detail: { gapMs: 60_000 }, at: 10 * MIN }]), maximum, 11 * MIN)).toEqual([]);
  });

  it("count a span still open when they run, up to then: a camera covered or stopped until the end", () => {
    // The lens taped at minute 3 and left so: the page says camera_blocked, then no_face, and nothing more.
    const taped = countsOf([
      { kind: "camera_blocked", at: 3 * MIN },
      { kind: "no_face", at: 3 * MIN + 10_000 },
    ]);
    expect(hits(taped, strict, 4 * MIN)).toEqual([]);
    expect(hits(taped, strict, 120 * MIN)).toEqual(["no_face:high", "camera:warn"]);
    expect(evaluateRules(taped, strict, 120 * MIN).find((h) => h.kind === "camera")?.summary).toBe("Camera off or covered for 117 min");
    // The camera's track stopped at minute 3 until the end.
    const stopped = countsOf([
      { kind: "camera_off", at: 3 * MIN },
      { kind: "no_face", at: 3 * MIN },
    ]);
    expect(hits(stopped, strict, 120 * MIN)).toEqual(["no_face:high", "camera:warn"]);
    // Uncovered again after 9 s: no case.
    expect(hits(countsOf([{ kind: "camera_blocked", at: 0 }, { kind: "camera_on", detail: { awayMs: 9_000, from: "camera_blocked" }, at: 9_000 }]), strict, 120 * MIN)).toEqual([]);
    // The server's offline, the beat never back.
    expect(hits(countsOf([{ kind: "offline", source: "server", detail: { gapMs: 45_000 }, at: 10 * MIN }]), strict, 20 * MIN)).toEqual(["offline:warn"]);
  });

  it("take the longer of the page's and the server's camera time, never both", () => {
    // The page reports 70 s off; the server, missing three photos, saw the same 70 s.
    const both = countsOf([
      { kind: "camera_off", at: 0 },
      { kind: "camera_off", source: "server", detail: { gapMs: 30_000 }, at: 30_000 },
      { kind: "camera_on", detail: { awayMs: 70_000 }, at: 70_000 },
      { kind: "camera_on", source: "server", detail: { gapMs: 70_000 }, at: 70_000 },
    ]);
    expect(hits(both, strict, 60 * MIN)).toEqual([]);
    // The page silent, the server's own camera_off open for 3 min.
    expect(hits(countsOf([{ kind: "camera_off", source: "server", detail: { gapMs: 180_000 }, at: 3 * MIN }]), strict, 3 * MIN)).toEqual(["camera:warn"]);
  });

  it("call reaching a classroom's tab-switch limit high, the count the server submits at", () => {
    const classroom: RuleContext = { policy: PROCTORING_PRESETS.classroom };
    const hidden = (k: number) => countsOf(times(k, () => ({ kind: "tab_hidden" })));
    expect(hits(hidden(2), classroom)).toEqual([]);
    expect(hits(hidden(3), classroom)).toEqual(["tab_switches:high"]);
    expect(evaluateRules(hidden(3), classroom, 0)[0]).toMatchObject({ rule: "tab_switches>=auto_submit", summary: "Left the tab 3 times, up to the contest's limit" });
    // Without a limit, 3 switches open nothing.
    expect(hits(hidden(3), strict)).toEqual([]);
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
    const decided = { decidedBy: "u-1", countersignedBy: null, history: [] };
    const signed = { decidedBy: "u-1", countersignedBy: "u-2", history: [] };
    expect(reviewRefusal("decide", "u-1", { decidedBy: null, countersignedBy: null, history: [] }, 3)).toBeNull();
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

  it("sends a disputed case to someone else: a third reviewer of three, the other of two", () => {
    // u-1 confirmed, u-2 disagreed: open again, both in its history.
    const disputed = { decidedBy: null, countersignedBy: null, history: [{ decidedBy: "u-1", disputedBy: "u-2" }] };
    expect(reviewRefusal("decide", "u-1", disputed, 3)).toBe("same_person");
    expect(reviewRefusal("decide", "u-2", disputed, 3)).toBe("same_person");
    expect(reviewRefusal("decide", "u-3", disputed, 3)).toBeNull();
    // u-3 confirms: anyone but u-3 countersigns, the one who disagreed included, should they now agree.
    const again = { decidedBy: "u-3", countersignedBy: null, history: disputed.history };
    expect(reviewRefusal("countersign", "u-3", again, 3)).toBe("same_person");
    expect(reviewRefusal("countersign", "u-2", again, 3)).toBeNull();
    // Disputed twice: everyone who has decided or disputed it stands aside.
    const twice = { decidedBy: null, countersignedBy: null, history: [...disputed.history, { decidedBy: "u-3", disputedBy: "u-4" }] };
    for (const who of ["u-1", "u-2", "u-3", "u-4"]) expect(reviewRefusal("decide", who, twice, 3), who).toBe("same_person");
    expect(reviewRefusal("decide", "u-5", twice, 3)).toBeNull();
    // Two reviewers: the one whose decision was disputed does not simply decide again; the other does.
    expect(reviewRefusal("decide", "u-1", disputed, 2)).toBe("same_person");
    expect(reviewRefusal("decide", "u-2", disputed, 2)).toBeNull();
    // One: the owner alone may, and it shows as a single review.
    expect(reviewRefusal("decide", "u-1", disputed, 1)).toBeNull();
  });

  it("lets one reviewer do every step, but not decide an appeal within a day of it", () => {
    const alone = { decidedBy: "owner", countersignedBy: "owner", history: [] };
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
