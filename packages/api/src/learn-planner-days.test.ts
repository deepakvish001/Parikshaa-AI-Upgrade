import { describe, expect, it } from "vitest";
import { interleave, layOut, minutesToFinish, placeOf, sprintDays } from "./learn-planner-days.js";
import { addDays, daysBetween } from "./prep-plan.js";

const start = "2027-01-04"; // a Monday
const week = { offDays: [3], dailyMinutes: 100, weekendMinutes: null }; // no Wednesdays; 80 minutes of work a day
const items = (n: number, minutes = 40) => Array.from({ length: n }, (_, i) => ({ id: i, minutes }));

describe("sprints on the calendar", () => {
  it("are seven days each, a day off among them", () => {
    expect(placeOf(start, [], start)).toEqual({ sprint: 1, no: 1 });
    expect(placeOf(start, [], "2027-01-10")).toEqual({ sprint: 1, no: 7 });
    expect(placeOf(start, [], "2027-01-11")).toEqual({ sprint: 2, no: 1 });
    expect(sprintDays(start, [], 2)).toEqual(Array.from({ length: 7 }, (_, i) => addDays("2027-01-11", i)));
  });

  it("wait out a break: its days are nobody's number, and the sprint it falls in is that much longer", () => {
    const breaks = [{ from: "2027-01-06", to: "2027-01-08" }];
    expect(placeOf(start, breaks, "2027-01-05")).toEqual({ sprint: 1, no: 2 });
    expect(placeOf(start, breaks, "2027-01-09")).toEqual({ sprint: 1, no: 3 });
    expect(placeOf(start, breaks, "2027-01-13")).toEqual({ sprint: 1, no: 7 });
    expect(sprintDays(start, breaks, 1)).toHaveLength(10);
    expect(sprintDays(start, breaks, 2)[0]).toBe("2027-01-14");
  });

  it("agree, day by day, on where each day is", () => {
    for (const breaks of [[], [{ from: "2027-01-11", to: "2027-01-12" }], [{ from: "2027-01-04", to: "2027-01-05" }, { from: "2027-01-20", to: "2027-01-20" }]]) {
      const all = [1, 2, 3, 4].flatMap((n) => sprintDays(start, breaks, n).map((d) => [d, n] as const));
      expect(all.map(([d]) => d)).toEqual(Array.from({ length: daysBetween(start, all.at(-1)![0]) + 1 }, (_, i) => addDays(start, i)));
      for (const [d, n] of all) if (!breaks.some((b) => b.from <= d && d <= b.to)) expect(placeOf(start, breaks, d).sprint).toBe(n);
    }
  });
});

describe("laying work over days", () => {
  it("keeps the order, fills no day past its room, and leaves days off and breaks empty", () => {
    const breaks = [{ from: "2027-01-07", to: "2027-01-08" }];
    const { laid, finishOn } = layOut({ items: items(8), start, from: start, week, breaks });
    expect(laid.map((l) => l.item.id)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect([...new Set(laid.map((l) => l.day))]).toEqual(["2027-01-04", "2027-01-05", "2027-01-09", "2027-01-10"]);
    expect(finishOn).toBe("2027-01-10");
  });

  it("closes each sprint with one revision, unless it has one", () => {
    const { revisions } = layOut({ items: items(20), start, from: start, week, breaks: [] });
    expect(revisions.map((r) => r.sprint)).toEqual([1, 2]);
    expect(revisions[0]!.day).toBe("2027-01-10");
    expect(layOut({ items: items(20), start, from: start, week, breaks: [], revised: new Set([1]) }).revisions.map((r) => r.sprint)).toEqual([2]);
  });

  it("gives an item bigger than a day a day to itself, and goes round what stands there already", () => {
    const { laid } = layOut({ items: [{ minutes: 200 }, { minutes: 30 }], start, from: start, week, breaks: [], kept: [{ day: start, minutes: 60, position: 4 }] });
    expect(laid.map((l) => l.day)).toEqual(["2027-01-05", "2027-01-07"]);
    expect(layOut({ items: [{ minutes: 10 }], start, from: start, week, breaks: [], kept: [{ day: start, minutes: 60, position: 4 }] }).laid[0]).toMatchObject({ day: start, position: 5 });
  });
});

describe("several subjects", () => {
  it("move together, each in its own order", () => {
    const a = Array.from({ length: 6 }, (_, i) => ({ s: "a", i, minutes: 10 }));
    const b = Array.from({ length: 2 }, (_, i) => ({ s: "b", i, minutes: 30 }));
    const out = interleave([a, b]);
    expect(out).toHaveLength(8);
    expect(out.filter((x) => x.s === "a").map((x) => x.i)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(out.findIndex((x) => x.s === "b" && x.i === 1)).toBeGreaterThan(3);
    expect(out.slice(0, 4).some((x) => x.s === "b")).toBe(true);
  });

  it("says what a day would take to finish in time", () => {
    // 6 study days of 7 to the 10th: 480 minutes is 80 a day of work, 100 with the fifth kept free; the day is 100, so 5 more.
    expect(minutesToFinish(480, start, "2027-01-10", week, [])).toBe(105);
    expect(minutesToFinish(960, start, "2027-01-10", week, [])).toBe(200);
    expect(minutesToFinish(480, "2027-01-06", "2027-01-06", week, [])).toBeNull();
  });
});
