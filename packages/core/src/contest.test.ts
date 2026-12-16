import { describe, expect, it } from "vitest";
import {
  CONTEST_MOVES,
  CONTEST_QUESTION_ID,
  CONTEST_STATES,
  PHONE_EVENTS,
  PROCTOR_EVENT_KINDS,
  PROCTORING_PRESETS,
  SERVER_ONLY_EVENTS,
  URGENT_EVENTS,
  canMoveContest,
  countedExit,
  displayNameProblem,
  normalDisplayName,
  eligibilityOf,
  groupProblems,
  presetOf,
  proctoringProblems,
  sameProctoring,
  verdictChar,
  verdictOf,
  type ContestGroup,
} from "./contest.js";
import type { ProctoringPolicy } from "./domain.js";

/** A proctored contest's vocabulary (docs/learn/CONTEST.md §2.5, §4.2, §5.5, §6.1-§6.3). */

describe("a contest's life", () => {
  it("moves only as §2.5 has it: draft, scheduled, live, ended, reviewing, published; cancelled only before it starts", () => {
    expect(canMoveContest("draft", "scheduled")).toBe(true);
    expect(canMoveContest("scheduled", "draft")).toBe(true);
    expect(canMoveContest("scheduled", "live")).toBe(true);
    expect(canMoveContest("live", "ended")).toBe(true);
    expect(canMoveContest("ended", "reviewing")).toBe(true);
    expect(canMoveContest("reviewing", "published")).toBe(true);
    for (const from of ["draft", "scheduled"] as const) expect(canMoveContest(from, "cancelled"), from).toBe(true);
    for (const from of ["live", "ended", "reviewing", "published"] as const) expect(canMoveContest(from, "cancelled"), from).toBe(false);
    expect(canMoveContest("live", "scheduled")).toBe(false);
    expect(canMoveContest("ended", "published")).toBe(false);
    expect(CONTEST_MOVES.published).toEqual([]);
    expect(CONTEST_MOVES.cancelled).toEqual([]);
    // Every state named once, and every move to a state that exists.
    expect(Object.keys(CONTEST_MOVES).sort()).toEqual([...CONTEST_STATES].sort());
    for (const to of Object.values(CONTEST_MOVES).flat()) expect(CONTEST_STATES).toContain(to);
  });

  it("gives a problem a random id, never a slug", () => {
    expect(CONTEST_QUESTION_ID.test(`q_${"aZ0_-".repeat(4)}xy`)).toBe(true);
    expect(CONTEST_QUESTION_ID.test("two-sum")).toBe(false);
    expect(CONTEST_QUESTION_ID.test(`q_${"a".repeat(21)}`)).toBe(false);
    expect(CONTEST_QUESTION_ID.test(`q_${"a".repeat(21)}/`)).toBe(false);
  });
});

describe("proctoring presets (§6.1)", () => {
  it("are the table's, field for field", () => {
    const { standard, strict, maximum } = PROCTORING_PRESETS;
    expect([standard.identity, strict.identity, maximum.identity]).toEqual([false, true, true]);
    expect([standard.snapshotEverySeconds, strict.snapshotEverySeconds, maximum.snapshotEverySeconds]).toEqual([null, 60, 30]);
    expect([standard.faceCheck, strict.faceCheck, maximum.faceCheck]).toEqual([false, true, true]);
    expect([standard.fullscreen, strict.fullscreen, maximum.fullscreen]).toEqual([
      { enforce: true, autoSubmitAfter: null },
      { enforce: true, autoSubmitAfter: null },
      { enforce: true, autoSubmitAfter: 5 },
    ]);
    expect([standard.clipboard, strict.clipboard, maximum.clipboard]).toEqual(["record", "block_outside", "block_outside"]);
    expect([standard.screenShare, strict.screenShare, maximum.screenShare]).toEqual([false, true, true]);
    expect([standard.screenSnapshotEverySeconds, strict.screenSnapshotEverySeconds, maximum.screenSnapshotEverySeconds]).toEqual([null, 120, 60]);
    expect([standard.singleScreen, strict.singleScreen, maximum.singleScreen]).toEqual([undefined, "flag", "require"]);
    expect([standard.audio, strict.audio, maximum.audio]).toEqual([false, true, true]);
    expect([standard.thirdEye, strict.thirdEye, maximum.thirdEye]).toEqual([null, null, { everySeconds: 30 }]);
    for (const p of [standard, strict, maximum]) {
      expect(p.browserEvents && p.blockKeys && p.devtools && p.singleDevice).toBe(true);
      expect(proctoringProblems(p)).toEqual([]);
    }
  });

  it("has a classroom level: no camera or microphone, a start PIN, tab switches and full-screen exits submit, shuffled", () => {
    const { classroom } = PROCTORING_PRESETS;
    expect(classroom.identity || classroom.snapshotEverySeconds !== null || classroom.audio || classroom.screenShare || classroom.faceCheck).toBe(false);
    expect(classroom).toMatchObject({ startPin: true, shuffle: true, singleDevice: true, tabSwitchAutoSubmitAfter: 3, fullscreen: { enforce: true, autoSubmitAfter: 3 }, clipboard: "block_outside" });
    expect(proctoringProblems(classroom)).toEqual([]);
    expect(presetOf(classroom)).toBe("classroom");
    expect(presetOf({ ...classroom, startPin: false })).toBe("custom");
    expect(presetOf({ ...PROCTORING_PRESETS.standard, shuffle: true })).toBe("custom");
    expect(proctoringProblems({ ...classroom, tabSwitchAutoSubmitAfter: 1 }).map((x) => x.path)).toEqual(["policy.proctoring.tabSwitchAutoSubmitAfter"]);
    expect(proctoringProblems({ ...classroom, browserEvents: false }).map((x) => x.path)).toEqual(["policy.proctoring.tabSwitchAutoSubmitAfter"]);
  });

  it("are told apart by what they ask, however it was written; any change makes it custom", () => {
    for (const name of ["standard", "strict", "maximum", "classroom"] as const) expect(presetOf(PROCTORING_PRESETS[name])).toBe(name);
    // The same policy with absent fields said as their defaults, and in another order.
    const standard: ProctoringPolicy = {
      thirdEye: null,
      singleDevice: true,
      devtools: true,
      blockKeys: true,
      fullscreen: { autoSubmitAfter: null, enforce: true },
      browserEvents: true,
      snapshotEverySeconds: null,
      identity: false,
    };
    expect(presetOf(standard)).toBe("standard");
    expect(presetOf({ ...PROCTORING_PRESETS.strict, audio: false })).toBe("custom");
    expect(presetOf({ ...PROCTORING_PRESETS.maximum, fullscreen: { enforce: true, autoSubmitAfter: 4 } })).toBe("custom");
    expect(presetOf({ ...PROCTORING_PRESETS.maximum, thirdEye: null })).toBe("custom");
    // A hiring exam's policy, from before contests, is none of them.
    expect(presetOf({ identity: true, snapshotEverySeconds: 60, browserEvents: true })).toBe("custom");
    expect(sameProctoring({ identity: false, snapshotEverySeconds: null, browserEvents: false }, { identity: false, snapshotEverySeconds: null, browserEvents: false, screenShare: false, thirdEye: null })).toBe(true);
  });

  it("say what does not fit together, by the wizard's path", () => {
    const base = PROCTORING_PRESETS.strict;
    const paths = (p: ProctoringPolicy) => proctoringProblems(p).map((x) => x.path);
    expect(paths({ ...base, screenShare: false })).toEqual(["policy.proctoring.screenSnapshotEverySeconds", "policy.proctoring.singleScreen"]);
    expect(paths({ ...base, screenSnapshotEverySeconds: 10 })).toEqual(["policy.proctoring.screenSnapshotEverySeconds"]);
    expect(paths({ ...base, snapshotEverySeconds: null })).toEqual(["policy.proctoring.faceCheck"]);
    expect(paths({ ...base, fullscreen: { enforce: false, autoSubmitAfter: 3 } })).toEqual(["policy.proctoring.fullscreen.autoSubmitAfter"]);
    expect(paths({ ...base, fullscreen: { enforce: true, autoSubmitAfter: 1 } })).toEqual(["policy.proctoring.fullscreen.autoSubmitAfter"]);
    expect(paths({ ...base, thirdEye: { everySeconds: 2.5 } })).toEqual(["policy.proctoring.thirdEye.everySeconds"]);
    expect(paths({ ...base, thirdEye: { everySeconds: 45 } })).toEqual([]);
  });
});

describe("exits from full screen (§6.3)", () => {
  it("count every one but those the page expected", () => {
    expect(countedExit({ kind: "fullscreen_exit" })).toBe(true);
    expect(countedExit({ kind: "fullscreen_exit", detail: null })).toBe(true);
    expect(countedExit({ kind: "fullscreen_exit", detail: { n: 2 } })).toBe(true);
    expect(countedExit({ kind: "fullscreen_exit", detail: { n: 2, expected: false } })).toBe(true);
    expect(countedExit({ kind: "fullscreen_exit", detail: { n: 2, expected: true } })).toBe(false);
    // Only a true true: a string sent as "true" is not the page's word that it expected the exit.
    expect(countedExit({ kind: "fullscreen_exit", detail: { expected: "true" } })).toBe(true);
    expect(countedExit({ kind: "fullscreen_return", detail: { awayMs: 3000 } })).toBe(false);
    expect(countedExit({ kind: "tab_hidden" })).toBe(false);
  });
});

describe("scoreboard names", () => {
  it("are 2-40 letters of any script, digits, spaces, '.', '-' and '_', with a letter or digit, nothing around them", () => {
    for (const ok of ["Al", "Coder One", "राहुल_K-99.x", "Ада Лавлейс", "مريم", "a".repeat(40), "नमस्ते"]) expect(displayNameProblem(ok), ok).toBeNull();
    for (const bad of ["A", "a".repeat(41), " Padded", "Padded ", "--", "._", "a/b", "a\\b", "x@y", "<b>", "Two‮owt", "Zero​width", "Bell\u0007", "Tab\there", "😀😀"]) {
      expect(displayNameProblem(bad), JSON.stringify(bad)).not.toBeNull();
    }
  });

  it("keep their accents on letters, whatever script, and at most three on one", () => {
    // In NFC a nukta stays apart (ढ़ is ढ + ़): ढ़ैं is a letter and three marks. Tamil, Kannada, Malayalam, Vietnamese.
    for (const ok of ["ढ़ैं Singh", "क्षितिज", "தமிழ்", "ಕನ್ನಡ", "മലയാളം", "Nguyễn Văn An", "José"]) expect(displayNameProblem(normalDisplayName(ok)), ok).toBeNull();
    // Forty code points of one letter under thirty-eight accents; an accent on nothing.
    expect(displayNameProblem(`x${"\u0301".repeat(38)}y`)).toMatch(/accents/);
    expect(displayNameProblem(`x${"\u0301\u0302\u0303"}y`)).toBeNull();
    expect(displayNameProblem("\u0301ab")).toMatch(/accents/);
    expect(displayNameProblem("a \u0301b")).toMatch(/accents/);
  });

  it("are composed, so two that look the same are the same text", () => {
    const decomposed = "Jose\u0301";
    expect(decomposed).not.toBe("José");
    expect(displayNameProblem(decomposed)).toMatch(/NFC/);
    expect(normalDisplayName(decomposed)).toBe("José");
    expect(displayNameProblem(normalDisplayName(decomposed))).toBeNull();
  });

  it("draw something: no filler letter, soft hyphen, direction mark or variation selector", () => {
    for (const bad of ["\u3164\u3164", "ab\u3164", "So\u00adft", "a\u061cb", "a\u180eb", "\u115f\u1160ab", "ab\uffa0", "a\ufe0fb", "Al\u034fi", "Non\u00a0break"]) {
      expect(displayNameProblem(bad), JSON.stringify(bad)).not.toBeNull();
    }
  });

  it("do not mix Latin with Cyrillic or Greek, which look alike", () => {
    expect(displayNameProblem("t\u043eurist")).toMatch(/Cyrillic/);
    expect(displayNameProblem("\u03a9mega")).toMatch(/Greek/);
    // One script alone, or Latin with an Indian script, is a name.
    expect(displayNameProblem("Ада Лавлейс")).toBeNull();
    expect(displayNameProblem("Rahul राहुल")).toBeNull();
  });
});

describe("eligibility", () => {
  const who = (email: string, classIds: readonly string[] = []) => ({ email, classIds });

  it("says why a learner may take it, as a registration keeps it, or null", () => {
    expect(eligibilityOf({ kind: "open" }, who("any@where.com"))).toBe("open");
    const domains = { kind: "domains", domains: ["@College.edu.in", "iit.ac.in "] } as const;
    expect(eligibilityOf(domains, who("Asha@COLLEGE.edu.in"))).toBe("domain:college.edu.in");
    expect(eligibilityOf(domains, who("ravi@iit.ac.in"))).toBe("domain:iit.ac.in");
    // A domain is the address's own: not a subdomain, not a look-alike.
    expect(eligibilityOf(domains, who("ravi@cse.iit.ac.in"))).toBeNull();
    expect(eligibilityOf(domains, who("ravi@notiit.ac.in"))).toBeNull();
    expect(eligibilityOf(domains, who("college.edu.in@gmail.com"))).toBeNull();
    const list = { kind: "list", emails: ["Asha@x.in", " ravi@y.in"] } as const;
    expect(eligibilityOf(list, who("asha@X.in"))).toBe("list");
    expect(eligibilityOf(list, who("ravi@y.in"))).toBe("list");
    expect(eligibilityOf(list, who("meera@y.in"))).toBeNull();
    expect(eligibilityOf({ kind: "class", classId: "cls-7" }, who("a@b.in", ["cls-1", "cls-7"]))).toBe("class:cls-7");
    expect(eligibilityOf({ kind: "class", classId: "cls-7" }, who("a@b.in", ["cls-1"]))).toBeNull();
  });
});

describe("IOI groups", () => {
  const g = (label: string, points: number, from: number, to: number): ContestGroup => ({ label, points, from, to });

  it("are ranges of the tests in order, not sharing a test, worth the problem's points between them", () => {
    expect(groupProblems([], 10, 100)).toEqual([]);
    expect(groupProblems([g("Small n", 30, 1, 4), g("All", 70, 5, 10)], 10, 100)).toEqual([]);
    // Not every test need be in a group (the samples, often).
    expect(groupProblems([g("Small n", 30, 3, 4), g("All", 70, 6, 10)], 10, 100)).toEqual([]);
    const paths = (groups: readonly ContestGroup[], tests = 10, points = 100) => groupProblems(groups, tests, points).map((p) => p.path);
    expect(paths([g("A", 30, 1, 5), g("B", 70, 5, 10)])).toEqual(["groups.1.from"]);
    expect(paths([g("A", 30, 6, 10), g("B", 70, 1, 5)])).toEqual(["groups.1.from"]);
    expect(paths([g("A", 30, 1, 5), g("B", 70, 6, 11)])).toEqual(["groups.1.to"]);
    expect(paths([g("A", 30, 0, 5), g("B", 70, 6, 10)])).toEqual(["groups.0.to"]);
    expect(paths([g("", 30, 1, 5), g("B", 70.5, 6, 10)])).toEqual(["groups.0.label", "groups.1.points", "groups"]);
    expect(groupProblems([g("A", 30, 1, 5), g("B", 60, 6, 10)], 10, 100)).toEqual([{ path: "groups", message: "The groups' points add up to 90; the problem is worth 100." }]);
  });
});

describe("the judge's verdicts (§5.5)", () => {
  it("are one letter a test", () => {
    expect((["passed", "wrong_answer", "time_limit", "memory_limit", "runtime_error", "output_limit", "checker_error"] as const).map(verdictChar).join("")).toBe("AWTMRRE");
  });

  it("are accepted only when every test ran and passed", () => {
    const run = (statuses: Parameters<typeof verdictOf>[0]["statuses"], total = statuses.length, compiled = true) => ({ compiled, statuses, total });
    expect(verdictOf(run(["passed", "passed"]), false)).toBe("accepted");
    expect(verdictOf(run(["passed", "passed"]), true)).toBe("accepted");
    expect(verdictOf(run([], 0, false), false)).toBe("compile_error");
    expect(verdictOf(run(["passed"], 5, false), false)).toBe("compile_error");
    // ICPC stops at the first failure: that failure is the verdict.
    expect(verdictOf(run(["passed", "wrong_answer"], 100), false)).toBe("wrong_answer");
    expect(verdictOf(run(["time_limit"], 100), false)).toBe("time_limit");
    expect(verdictOf(run(["passed", "output_limit"], 100), false)).toBe("runtime_error");
    // Stopped with tests left and nothing failed: the submission's time ran out.
    expect(verdictOf(run(["passed", "passed"], 100), false)).toBe("time_limit");
    // IOI: some passed is partial; none, the failure.
    expect(verdictOf(run(["passed", "wrong_answer", "passed"], 3), true)).toBe("partial");
    expect(verdictOf(run(["passed", "passed"], 100), true)).toBe("partial");
    expect(verdictOf(run(["memory_limit", "wrong_answer"], 2), true)).toBe("memory_limit");
    // The problem's checker failing is never the candidate's fault.
    expect(verdictOf(run(["passed", "checker_error"], 2), true)).toBe("judge_error");
    expect(verdictOf(run([], 10), false)).toBe("judge_error");
  });
});

describe("proctoring event kinds", () => {
  it("are the ten of before and the contest's new ones, each once, as migration 0093 takes them", () => {
    // The ten every exam's page could report before contests come first, as the store's ProctorEventKind has them.
    expect(PROCTOR_EVENT_KINDS.slice(0, 10)).toEqual([
      "tab_hidden",
      "fullscreen_exit",
      "copy",
      "paste",
      "camera_off",
      "camera_on",
      "screen_share_off",
      "screen_share_on",
      "second_screen",
      "voice",
    ]);
    expect(PROCTOR_EVENT_KINDS).toHaveLength(48);
    expect(new Set(PROCTOR_EVENT_KINDS).size).toBe(PROCTOR_EVENT_KINDS.length);
    const all = new Set<string>(PROCTOR_EVENT_KINDS);
    for (const k of [...SERVER_ONLY_EVENTS, ...URGENT_EVENTS, ...Object.values(PHONE_EVENTS)]) expect(all.has(k), k).toBe(true);
    // What a page may send and what only the server observes do not overlap the page's own reports.
    for (const k of ["tab_hidden", "fullscreen_exit", "paste_blocked", "no_face", "offline", "warning_ack", "auto_submit"]) expect(SERVER_ONLY_EVENTS.has(k as never), k).toBe(false);
    expect(Object.values(PHONE_EVENTS).every((k) => !SERVER_ONLY_EVENTS.has(k))).toBe(true);
  });
});
