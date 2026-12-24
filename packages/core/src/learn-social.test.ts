import { describe, expect, it } from "vitest";
import { revisionCounts } from "./learn-revision.js";
import { boardNameKey, boardNameProblem, boardPoints, boardRange, boardStart, cleanPost, hasCodeBlock, postProblem, proseOf, threadNumbers, type BoardWork } from "./learn-social.js";

const work = (part: Partial<BoardWork>): BoardWork => ({ solves: [], lessons: [], potd: {}, ...part });
const solve = (problemId: string, difficulty: "easy" | "medium" | "hard", ...passedAt: string[]) => ({ problemId, difficulty, code: true, passedAt });
const D = "2026-12-21";
const on = (w: BoardWork, day = D) => boardPoints(w, "2026-12-01", "2026-12-31").get(day) ?? 0;

describe("the points of a day", () => {
  it("count each problem once, by how hard it is, however often it is sent", () => {
    expect(on(work({ solves: [solve("a", "easy", `${D}T05:00:00Z`)] }))).toBe(4);
    expect(on(work({ solves: [solve("a", "easy", `${D}T05:00:00Z`, `${D}T05:01:00Z`, `${D}T06:00:00Z`)] }))).toBe(4);
    expect(on(work({ solves: [solve("a", "easy", `${D}T05:00:00Z`), solve("b", "medium", `${D}T05:00:00Z`)] }))).toBe(11);
    // The next day's resend adds nothing there either.
    expect(on(work({ solves: [solve("a", "hard", `${D}T05:00:00Z`, "2026-12-22T05:00:00Z")] }), "2026-12-22")).toBe(0);
  });

  it("stop at twenty", () => {
    expect(on(work({ solves: [solve("a", "hard", `${D}T05:00:00Z`), solve("b", "hard", `${D}T05:00:00Z`), solve("c", "hard", `${D}T05:00:00Z`)] }))).toBe(20);
  });

  it("give the problem of the day three more, on its day only", () => {
    const solves = [solve("a", "easy", `${D}T05:00:00Z`)];
    expect(on(work({ solves, potd: { [D]: "a" } }))).toBe(7);
    expect(on(work({ solves, potd: { "2026-12-20": "a" } }))).toBe(4);
  });

  it("count two lessons, one quiz of five, two revisions after a week", () => {
    expect(on(work({ lessons: [1, 2, 3].map((h) => `${D}T0${h}:00:00Z`) }))).toBe(6);
    const quiz = (n: number) => Array.from({ length: n }, (_, i) => ({ problemId: `q${i}`, difficulty: "easy" as const, code: false, passedAt: [`${D}T05:00:00Z`] }));
    expect(on(work({ solves: quiz(4) }))).toBe(0);
    expect(on(work({ solves: quiz(12) }))).toBe(3);
    expect(on(work({ solves: ["a", "b", "c"].map((id) => solve(id, "easy", "2026-12-10T05:00:00Z", `${D}T05:00:00Z`)) }))).toBe(4);
    expect(on(work({ solves: [solve("a", "easy", "2026-12-16T05:00:00Z", `${D}T05:00:00Z`)] }))).toBe(0);
  });

  it("count a problem's revisions as learn-revision.ts does, however many answers there are, and at once", () => {
    // Gaps of 0 to 15 days, over two months: the same as asking `revisionCounts` for each answer.
    for (let seed = 1; seed <= 30; seed++) {
      let n = seed;
      const gap = () => ((n = (n * 1103515245 + 12345) % 2147483648) % 16) * 86_400_000 + (n % 3);
      const times: number[] = [Date.parse("2026-11-01T05:00:00Z")];
      while (times.length < 9) times.push(times.at(-1)! + gap());
      const passedAt = times.map((t) => new Date(t).toISOString());
      const counted = passedAt.filter((at, i) => i > 0 && revisionCounts(passedAt.slice(0, i), at)).length;
      const points = [...boardPoints(work({ solves: [solve("a", "easy", ...[...passedAt].reverse())] }), "2026-11-01", "2027-12-31").values()].reduce((a, b) => a + b, 0);
      expect(points, String(seed)).toBe(4 + 2 * counted);
    }
    // Ten thousand of one answer: with a pass over the rest for each, this took over ten seconds.
    const many = Array.from({ length: 10_000 }, (_, i) => new Date(Date.parse(`${D}T05:00:00Z`) + i * 1000).toISOString());
    const start = performance.now();
    expect(on(work({ solves: [solve("a", "easy", ...many)] }))).toBe(4);
    expect(performance.now() - start).toBeLessThan(2_000);
  });

  it("belong to the day in India", () => {
    const w = work({ solves: [solve("a", "easy", "2026-12-20T18:29:59Z"), solve("b", "medium", "2026-12-20T18:30:00Z")] });
    expect([on(w, "2026-12-20"), on(w, "2026-12-21")]).toEqual([4, 7]);
  });
});

describe("the periods", () => {
  it("run from Monday to Sunday, and over a month", () => {
    expect(boardRange("week", "2026-12-23")).toEqual({ from: "2026-12-21", to: "2026-12-27" });
    expect(boardRange("week", "2026-12-27")).toEqual({ from: "2026-12-21", to: "2026-12-27" });
    expect(boardRange("week", "2026-12-28").from).toBe("2026-12-28");
    expect(boardRange("last-week", "2026-12-23")).toEqual({ from: "2026-12-14", to: "2026-12-20" });
    expect(boardRange("month", "2026-12-23")).toEqual({ from: "2026-12-01", to: "2026-12-31" });
    expect(boardRange("month", "2028-02-10").to).toBe("2028-02-29");
    expect(boardStart("2026-12-02")).toBe("2026-11-23");
    expect(boardStart("2026-12-23")).toBe("2026-12-01");
  });
});

describe("a name on the board", () => {
  const about = { email: "asha.rao99@example.com", siteTitle: "NIT Practice" };
  it("is one a person typed for it", () => {
    for (const name of ["Night Owl", "Badminton Fan", "रात का उल्लू", "Teamwork"]) expect(boardNameProblem(name, about), name).toBeNull();
    for (const name of ["Admin", "The Moderator", "Parikshaa Help", "NIT practice", "asharao99", "Asha.Rao99", "a", "x".repeat(41), " owl", "o\u202ewl", "tоurist"]) expect(boardNameProblem(name, about), name).not.toBeNull();
  });
  it("is not a phone number, in any digits or spacing, and not a letter that stands for a phrase", () => {
    for (const name of ["9876543210", "Call 98765 43210", "98-76.54_32 10", "९८७६५४३२१०", "Owl ９８７６５４３２１０", "\ufdfa".repeat(20)]) expect(boardNameProblem(name, about), name).not.toBeNull();
    for (const name of ["Owl 2026", "Batch 2022-2026", "123456789"]) expect(boardNameProblem(name, about), name).toBeNull();
  });
  it("is the same name in any case or spacing", () => {
    expect(boardNameKey("Night  Owl")).toBe(boardNameKey("night_owl"));
  });
});

describe("a post", () => {
  const may = (body: string, links = true) => postProblem(cleanPost(body), { links })?.code ?? null;
  it("has no phone number or email address outside its code", () => {
    for (const body of ["Call 9876543210", "+91 98765 43210 please", "0987-654-3210", "whatsapp: 98765-43210", "mail asha@example.com", "mail Asha+x@mail.example.co.in now"]) expect(may(body), body).toBe("personal_details");
    for (const body of ["Take it mod 1000000007", "INT_MAX is 2147483647", "mod 998244353 1 time", "9 8 7 6 5 4 3 2 1 0", "n is 98765432101", "`9876543210` overflows", "```\n9876543210 a@b.co\n```", "use @lru_cache here"]) expect(may(body), body).toBeNull();
  });
  it("has few links, and none on an account's first day", () => {
    expect(may("https://a.example")).toBeNull();
    expect(may("https://a.example", false)).toBe("invalid");
    expect(may("https://a https://b https://c www.d.example")).toBe("invalid");
    expect(may("`https://a` in code", false)).toBeNull();
  });
  it("is two to four thousand characters, once what draws nothing is gone", () => {
    expect(cleanPost("  a\u202eb\u200b\u0007\r\nc  ")).toBe("ab\nc");
    expect(cleanPost("क्\u200dष")).toBe("क्\u200dष");
    expect(may("\u200b\u200bx")).toBe("invalid");
    expect(may("x".repeat(4000))).toBeNull();
    expect(may("x".repeat(4001))).toBe("invalid");
  });
  it("knows its code from its words", () => {
    expect(proseOf("a\n```py\nb\n```\nc `d` e\n~~~\nf")).toBe("a\nc   e");
    expect(hasCodeBlock("see\n```\nx\n```")).toBe(true);
    expect(hasCodeBlock("see `x`")).toBe(false);
  });
  it("numbers a thread's people in the order they came", () => {
    expect([...threadNumbers(["b", "a", "b", "c"])]).toEqual([["b", 1], ["a", 2], ["c", 3]]);
  });
});
