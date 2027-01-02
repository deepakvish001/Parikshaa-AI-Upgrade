import { describe, expect, it, vi } from "vitest";
import { someOfEach, addWhatFits, halfOfLastPart, interleave, intoLastPart, layOut, minutesFor, minutesToFinish, placeOf, sprintDays, stretched, stretchToFit, weekMinutes, weekOf } from "./learn-planner-days.js";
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

  it("says what a day would take to finish in time, and it does", () => {
    const ends = (list: readonly { minutes: number }[], from: string, w: typeof week, minutes: number) => layOut({ items: list, start: from, from, week: { ...w, dailyMinutes: minutes }, breaks: [] }).finishOn!;
    // Six study days to the 10th, two items of 40 a day: 14 of them need three a day, which is 120 of 150 minutes.
    expect(minutesToFinish(items(14), start, "2027-01-10", week, [])).toBe(150);
    expect(ends(items(14), start, week, 150) <= "2027-01-10").toBe(true);
    // One day less to study on: a break counts.
    expect(minutesToFinish(items(24), start, "2027-01-10", week, [{ from: "2027-01-07", to: "2027-01-07" }])).toBe(250);
    // Whole items: 30 of 50 minutes in 16 days are two a day, though their total would fit in less.
    const every = { offDays: [], dailyMinutes: 60, weekendMinutes: null } as unknown as typeof week;
    const fifty = items(30, 50);
    expect(ends(fifty, "2026-12-24", every, 120) > "2027-01-08").toBe(true);
    expect(minutesToFinish(fifty, "2026-12-24", "2027-01-08", every, [])).toBe(125);
    expect(ends(fifty, "2026-12-24", every, 125) <= "2027-01-08").toBe(true);
    // Weekends of their own are not kept: the answer is for every day.
    expect(minutesToFinish(fifty, "2026-12-24", "2027-01-08", { ...every, weekendMinutes: 15 }, [])).toBe(125);
  });

  it("says nothing when no day is long enough", () => {
    const every = { offDays: [], dailyMinutes: 120, weekendMinutes: null };
    expect(minutesToFinish(items(600, 60), "2026-12-24", "2027-01-23", every, [])).toBeNull();
    expect(minutesToFinish(items(12), "2027-01-06", "2027-01-06", week, [])).toBeNull();
  });
});

describe("problems for the last part", () => {
  const extra = (n: number, minutes = 40) => Array.from({ length: n }, (_, i) => ({ id: 100 + i, minutes }));
  const ends = (list: readonly { readonly minutes: number }[]) => layOut({ items: list, start, from: start, week: { ...week, offDays: [] }, breaks: [] }).finishOn;

  it("are spread over it, both in their own order, nothing lost", () => {
    const all = intoLastPart(items(20), extra(3));
    expect(all).toHaveLength(23);
    expect(all.slice(0, 14).map((i) => i.id)).toEqual(items(14).map((i) => i.id));
    expect(all.map((i) => i.id).filter((id) => id < 100)).toEqual(items(20).map((i) => i.id));
    expect(all.map((i) => i.id).slice(14)).toEqual([14, 100, 15, 16, 101, 17, 102, 18, 19]);
    // More of them than of the rest, or a plan of one item: all are still there.
    expect(intoLastPart(items(1), extra(4)).map((i) => i.id)).toEqual([0, 100, 101, 102, 103]);
  });

  it("are as many, from the first, as still end by the date; none when the plan is late without them", () => {
    // Ten items: five days of two. One more day holds two more.
    expect(ends(items(10))).toBe("2027-01-08");
    expect(addWhatFits(items(10), extra(5), ends, "2027-01-09").map((i) => i.id).filter((id) => id >= 100)).toEqual([100, 101]);
    expect(addWhatFits(items(10), extra(5), ends, "2027-01-08")).toHaveLength(10);
    expect(addWhatFits(items(10), extra(5), ends, "2027-01-07")).toHaveLength(10);
    expect(addWhatFits(items(10), extra(5), ends, "2027-02-01")).toHaveLength(15);
    expect(addWhatFits([], extra(5), ends, "2027-02-01")).toEqual([]);
  });

  it("take at most half of the last part of a plan cut at its date", () => {
    // 800 minutes: a last part of 240, half of it 120.
    expect(halfOfLastPart(items(20), extra(9))).toHaveLength(3);
    expect(halfOfLastPart(items(1), extra(9))).toEqual([]);
  });
});

describe("a week with its own time for each day", () => {
  it("is said by weekdays and weekends where they say it, else day by day beside the nearest to it", () => {
    for (const days of [[180, 60, 60, 60, 60, 60, 180], [0, 60, 60, 60, 60, 60, 60], [60, 0, 0, 0, 0, 0, 60], [0, 90, 0, 90, 0, 90, 0]]) {
      const said = weekOf(days);
      expect(said.dayMinutes, days.join()).toBeNull();
      expect(weekMinutes(said), days.join()).toEqual(days);
    }
    const own = weekOf([0, 30, 60, 60, 60, 60, 240]);
    expect(own).toEqual({ offDays: [0], dailyMinutes: 54, weekendMinutes: 240, dayMinutes: [0, 30, 60, 60, 60, 60, 240] });
    expect(weekMinutes(own)).toEqual([0, 30, 60, 60, 60, 60, 240]);
  });

  it("has days with a time of their own: none, less, or more, a day off too; the last that covers a day counts", () => {
    const own = { ...weekOf([0, 50, 50, 50, 50, 50, 50]), spans: [{ from: "2027-01-05", to: "2027-01-07", minutes: 0 }, { from: "2027-01-07", to: "2027-01-07", minutes: 50 }, { from: "2027-01-10", to: "2027-01-10", minutes: 100 }] };
    expect(minutesFor("2027-01-05", own)).toBe(0);
    expect(minutesFor("2027-01-07", own)).toBe(50);
    expect(minutesFor("2027-01-10", own)).toBe(100); // a Sunday
    const { laid } = layOut({ items: items(6), start, from: start, week: own, breaks: [] });
    expect(laid.map((l) => l.day)).toEqual(["2027-01-04", "2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10", "2027-01-10"]);
  });

  it("puts an item too big for a day of little time where the free time of a few adds up to it", () => {
    const exams = { ...weekOf([50, 50, 50, 50, 50, 50, 50]), spans: [{ from: "2027-01-05", to: "2027-01-10", minutes: 15 }] };
    const { laid } = layOut({ items: items(4), start, from: start, week: exams, breaks: [] });
    expect(laid.map((l) => l.day)).toEqual(["2027-01-04", "2027-01-07", "2027-01-10", "2027-01-11"]);
  });

  it("is stretched as little as the last day takes", () => {
    expect(stretched([0, 45, 60, 700, 60, 60, 60], 110)).toEqual([0, 50, 65, 720, 65, 65, 65]);
    const ends = (percent: number) => layOut({ items: items(10), start, from: start, week: weekOf(stretched([50, 50, 50, 50, 50, 50, 50], percent)), breaks: [] }).finishOn!;
    expect(ends(100)).toBe("2027-01-13");
    expect(stretchToFit(ends, "2027-01-13")).toBe(100);
    const percent = stretchToFit(ends, "2027-01-08")!;
    expect(ends(percent) <= "2027-01-08" && ends(percent - 5) > "2027-01-08").toBe(true);
    expect(stretchToFit(ends, "2027-01-04")).toBeNull();
  });
});

describe("more work than there is time for", () => {
  const work = (module: string, n: number, kind = "problem", difficulty: string | null = "easy", minutes = 20) => Array.from({ length: n }, (_, i) => ({ id: `${module}:${kind}:${difficulty}:${i}`, module, kind, difficulty, minutes }));
  const dsa = ["arrays", "trees", "graphs", "dp"].flatMap((m) => [...work(m, 4, "lesson", null, 30), ...work(m, 40), ...work(m, 40, "problem", "medium", 40), ...work(m, 10, "problem", "hard", 60)]);
  const sql = ["select", "joins"].flatMap((m) => work(m, 4));
  const ends = (list: readonly { readonly minutes: number }[]) => layOut({ items: list, start, from: start, week: { offDays: [0], dailyMinutes: 120, weekendMinutes: null }, breaks: [] }).finishOn;
  const byModule = (list: typeof dsa) => {
    const parts = new Map<string, typeof dsa>();
    for (const i of list) parts.set(i.module, [...(parts.get(i.module) ?? []), i]);
    return parts;
  };

  it("plans some of every part, the first of each among it, in order and in time", () => {
    const some = someOfEach([dsa, sql], ends, "2027-02-28");
    expect(ends(some)! <= "2027-02-28").toBe(true);
    const parts = byModule([...some]);
    expect([...parts.keys()].sort()).toEqual(["arrays", "dp", "graphs", "joins", "select", "trees"]);
    for (const m of ["arrays", "trees", "graphs", "dp"]) expect(parts.get(m)!.map((i) => i.id)).toEqual(expect.arrayContaining([`${m}:lesson:null:0`, `${m}:problem:easy:0`]));
    expect(some.filter((i) => i.module !== "select" && i.module !== "joins")).toEqual(dsa.filter((i) => some.includes(i)));
    // The small subject keeps more of itself than the big one.
    expect(some.filter((i) => sql.includes(i)).length / sql.length).toBeGreaterThan(some.filter((i) => dsa.includes(i)).length / dsa.length);
    // Most of the time is used.
    expect(ends(some)! >= "2027-02-20").toBe(true);
  });

  it("takes more with more time, and all of it when there is time for all", () => {
    const sizes = ["2027-01-20", "2027-02-28", "2027-04-30", "2030-01-01"].map((d) => someOfEach([dsa, sql], ends, d).length);
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
    expect(sizes.at(-1)).toBe(dsa.length + sql.length);
  });

  it("plans what comes first when there is no time even for one of each", () => {
    const some = someOfEach([dsa, sql], ends, "2027-01-05");
    expect(some.length).toBeGreaterThan(0);
    expect(ends(some)! <= "2027-01-05").toBe(true);
    expect(someOfEach([dsa], () => "2031-01-01", "2027-01-05")).toEqual([]);
  });
});

describe("a plan that runs for many years", () => {
  /** Dates read while `run` ran: the part of the work that grows with the days walked over. */
  const datesRead = (run: () => void): number => {
    const parse = vi.spyOn(Date, "parse");
    run();
    const n = parse.mock.calls.length;
    parse.mockRestore();
    return n;
  };
  const little = { offDays: [1, 2, 3, 4, 5, 6], dailyMinutes: 15, weekendMinutes: null }; // Sundays alone

  it("reads a date for each piece of work, not for each day between", () => {
    let last: string | null = null;
    const work = items(2_000);
    expect(datesRead(() => void (last = layOut({ items: work, start, from: start, week: little, breaks: [] }).finishOn))).toBeLessThan(10 * work.length);
    expect(last).toBe(addDays("2027-01-10", 7 * 1_999));
  });

  it("finds a late sprint's days without walking up to it, breaks and all", () => {
    const breaks = [{ from: "2027-01-11", to: "2027-01-13" }, { from: "2027-02-01", to: "2027-02-07" }];
    let days: readonly string[] = [];
    expect(datesRead(() => void (days = sprintDays(start, breaks, 260)))).toBeLessThan(100);
    expect(days).toEqual(Array.from({ length: 7 }, (_, i) => addDays(start, 259 * 7 + 10 + i)));
  });
});
