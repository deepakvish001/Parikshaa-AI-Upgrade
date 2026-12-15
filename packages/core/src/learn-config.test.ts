import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import { DEFAULT_COINS, DEFAULT_LEARN_CONFIG, LEARN_SCREEN_IDS, learnConfigProblems, normalizeLearnConfig, socialProof } from "./learn-config.js";

describe("Learn's settings (0097)", () => {
  it("defaults to what Learn did before the setting: launch mode, Aaj + Courses + Contests on, 2 freezes, today's coins", () => {
    expect(DEFAULT_LEARN_CONFIG.launch).toBe(true);
    expect(DEFAULT_LEARN_CONFIG.screens.map((s) => s.id)).toEqual([...LEARN_SCREEN_IDS]);
    expect(DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "on").map((s) => s.id)).toEqual(["aaj", "courses", "contests"]);
    expect(DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "soon")).toEqual([]);
    expect(DEFAULT_LEARN_CONFIG.screens.some((s) => s.signIn)).toBe(false);
    expect(DEFAULT_LEARN_CONFIG.freezesPerMonth).toBe(2);
    expect(DEFAULT_COINS).toEqual({ checkin: 1, solveEasy: 10, solveMedium: 15, solveHard: 20, potd: 5, lesson: 5, quiz: 20, module: 100, track: 1000, dailyCap: 300 });
    expect(learnConfigProblems(DEFAULT_LEARN_CONFIG)).toEqual([]);
    expect(browser.DEFAULT_LEARN_CONFIG).toBe(DEFAULT_LEARN_CONFIG);
  });

  it("reads anything as a whole setting: nothing, an older shape, a screen Learn no longer has, a new screen", () => {
    expect(normalizeLearnConfig(null)).toBe(DEFAULT_LEARN_CONFIG);
    expect(normalizeLearnConfig("x")).toBe(DEFAULT_LEARN_CONFIG);
    expect(normalizeLearnConfig({})).toEqual(DEFAULT_LEARN_CONFIG);
    const read = normalizeLearnConfig({
      launch: false,
      screens: [{ id: "plan", state: "on", signIn: true }, { id: "gone", state: "on" }, { id: "plan", state: "off" }, { id: "sql", state: "loud" }],
      freezesPerMonth: 4,
      coins: { potd: 9, checkin: -1 },
      socialProofFloor: 2.5,
    });
    expect(read.launch).toBe(false);
    expect(read.screens[0]).toEqual({ id: "plan", state: "on", signIn: true });
    expect(read.screens[1]).toEqual({ id: "sql", state: "off", signIn: false });
    expect(read.screens.map((s) => s.id).sort()).toEqual([...LEARN_SCREEN_IDS].sort());
    expect(read.freezesPerMonth).toBe(4);
    expect(read.coins).toEqual({ ...DEFAULT_COINS, potd: 9 });
    expect(read.socialProofFloor).toBe(DEFAULT_LEARN_CONFIG.socialProofFloor);
    // Nothing on would leave Learn empty.
    expect(normalizeLearnConfig({ screens: LEARN_SCREEN_IDS.map((id) => ({ id, state: "off", signIn: false })) }).screens).toEqual(DEFAULT_LEARN_CONFIG.screens);
  });

  it("holds a saved setting to every screen once, whole numbers in bounds, and one screen on", () => {
    expect(learnConfigProblems(null)).toEqual(["The setting is not an object"]);
    const bad = learnConfigProblems({
      launch: "yes",
      screens: [{ id: "aaj", state: "off", signIn: false }, { id: "aaj", state: "maybe", signIn: 1 }, { id: "nope" }],
      freezesPerMonth: 40,
      coins: { ...DEFAULT_COINS, track: 1.5 },
      socialProofFloor: -1,
    });
    expect(bad).toEqual(
      expect.arrayContaining([
        "launch: on or off",
        "screens: aaj is listed twice",
        "screens: aaj is on, soon or off",
        "screens: aaj needs sign-in or not",
        "screens[2]: not a screen of Learn",
        "screens: at least one screen is on",
        "freezesPerMonth: a whole number from 0 to 31",
        "coins.track: a whole number from 0 to 100000",
        "socialProofFloor: a whole number from 0 to 1000000",
      ]),
    );
    expect(bad.some((p) => p.startsWith("screens: plan, "))).toBe(true);
  });

  it("shows a public count only at or above the floor", () => {
    expect(socialProof(49, { socialProofFloor: 50 })).toBeNull();
    expect(socialProof(50, { socialProofFloor: 50 })).toBe(50);
    expect(socialProof(0, { socialProofFloor: 0 })).toBeNull();
  });
});
