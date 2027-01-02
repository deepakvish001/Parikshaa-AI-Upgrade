import { describe, expect, it } from "vitest";
import { importCandidates } from "./candidate-import.js";
import { isBareEmailAddress, isEmailAddress, isHttpsLink, isPlainEmailAddress, nameForMail, newlinesAsSpaces, withoutTrailing, withoutTrailingSlashes } from "./linear-text.js";
import { slugOf } from "./practice.js";
import { cohortEmails } from "./prep-campus.js";
import { importStudents } from "./student-import.js";

/**
 * CodeQL js/polynomial-redos (PR #137): `/\/+$/` on a configured address, the sign-up address pattern and the slug's
 * `-+$` each took about a second on 50,000 characters made to backtrack. Their replacements take one pass, and give
 * what the patterns gave: the old patterns are the reference here, on short random text. The same held for the address
 * pattern on a staff CSV's cells (candidates, students, a cohort's addresses, staff), `_+$` on a student sheet's head
 * and the global `\s*\n\s*` on an upload's table cells and step captions, which CodeQL did not follow there (review of PR #137).
 */

/** A small seeded generator, so a failure can be run again. */
function random(seed: number): () => number {
  let x = seed >>> 0;
  return () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 2 ** 32;
  };
}

function randomTexts(parts: readonly string[], count: number, seed: number): string[] {
  const next = random(seed);
  const out: string[] = [];
  for (let n = 0; n < count; n++) {
    let s = "";
    for (let k = Math.floor(next() * 12); k > 0; k--) s += parts[Math.floor(next() * parts.length)];
    out.push(s);
  }
  return out;
}

/** Milliseconds `work` takes. */
function timed(work: () => void): number {
  const start = performance.now();
  work();
  return performance.now() - start;
}

describe("text checks in one pass", () => {
  it("drop trailing slashes as /\\/+$/ did, in time linear in the text", () => {
    for (const s of randomTexts(["/", "//", "a", "https://x.io", " ", "\\", "?"], 20_000, 20261204)) {
      expect(withoutTrailingSlashes(s), JSON.stringify(s)).toBe(s.replace(/\/+$/, ""));
    }
    const slashes = "/".repeat(50_000);
    expect(timed(() => expect(withoutTrailingSlashes(`${slashes}x`)).toBe(`${slashes}x`))).toBeLessThan(250);
    expect(withoutTrailingSlashes(`https://idp.example${slashes}`)).toBe("https://idp.example");
  });

  it("tell an email address as /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/ did, in time linear in the text", () => {
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    for (const s of randomTexts(["a", "b", "@", ".", "..", "!", " ", "\t", " ", "\n", "x.y", "@@"], 50_000, 20261205)) {
      expect(isEmailAddress(s), JSON.stringify(s)).toBe(EMAIL.test(s));
    }
    for (const yes of ["a@b.co", "ananya.iyer@college.test", "x@y..z", "a+b@sub.domain.in"]) expect(isEmailAddress(yes), yes).toBe(true);
    for (const no of ["", "a@b", "@b.co", "a@.co", "a@b.", "a b@c.d", "a@b@c.d", "a@b.c\n"]) expect(isEmailAddress(no), no).toBe(false);
    // The text CodeQL named: '!@!.' then many '!.', ending where the address cannot.
    const attack = `!@${"!.".repeat(25_000)} `;
    expect(timed(() => expect(isEmailAddress(attack)).toBe(false))).toBeLessThan(250);
  });

  it("tell an https link as /^https:\\/\\/[^\\s/]+\\.[^\\s]+$/ did, in time linear in the text", () => {
    const LINK = /^https:\/\/[^\s/]+\.[^\s]+$/;
    for (const s of randomTexts(["a", ".", "..", "/", "x.y", "?", " ", "\n", "@", "!."], 50_000, 20261229)) {
      for (const link of [`https://${s}`, s]) expect(isHttpsLink(link), JSON.stringify(link)).toBe(LINK.test(link));
    }
    const attack = `https://${"!.".repeat(25_000)} `;
    expect(timed(() => expect(isHttpsLink(attack)).toBe(false))).toBeLessThan(250);
  });

  it("drop any trailing character as /<char>+$/ did: a student sheet's `_` too", () => {
    for (const s of randomTexts(["_", "__", "a", "roll_no", " ", "-", "."], 20_000, 20261207)) {
      expect(withoutTrailing(s, "_"), JSON.stringify(s)).toBe(s.replace(/_+$/, ""));
    }
    const underscores = "_".repeat(50_000);
    expect(timed(() => expect(withoutTrailing(`a${underscores}x`, "_")).toBe(`a${underscores}x`))).toBeLessThan(250);
  });

  it("tell a bare address as /^[^\s@,;\"<>]+@[^\s@,;\"<>]+\.[^\s@,;\"<>]+$/ did, in time linear in the text", () => {
    const BARE = /^[^\s@,;"<>]+@[^\s@,;"<>]+\.[^\s@,;"<>]+$/;
    // Whole addresses among the pieces, so that some texts are one: 696 of these 50,000.
    for (const s of randomTexts(["a", "b", "@", ".", "..", "x.y", "a@b.c", ",", ";", '"', "<", ">", " ", "\t", "\u00a0", "!", "@@"], 50_000, 20261208)) {
      expect(isBareEmailAddress(s), JSON.stringify(s)).toBe(BARE.test(s));
    }
    for (const yes of ["a@b.co", "ananya.iyer@college.test", "a+b@sub.domain.in"]) expect(isBareEmailAddress(yes), yes).toBe(true);
    for (const no of ["a@b.co,c@d.co", "a@b.co;", '"a"@b.co', "Ana <a@b.co>", "a@b", " a@b.co"]) expect(isBareEmailAddress(no), no).toBe(false);
    const attack = `!@${"!.".repeat(25_000)} `;
    expect(timed(() => expect(isBareEmailAddress(attack)).toBe(false))).toBeLessThan(250);
  });

  it("put text on one line as .replace(/\\s*\\n\\s*/g, \" \") did, in time linear in the text", () => {
    const parts = [" ", "  ", "\t", "\n", "\r\n", "\r", "\u00a0", "\u2028", "\u3000", "\v", "a", "b c", "|", "x\ny"];
    for (const s of randomTexts(parts, 50_000, 20261209)) {
      expect(newlinesAsSpaces(s), JSON.stringify(s)).toBe(s.replace(/\s*\n\s*/g, " "));
    }
    expect(newlinesAsSpaces("two\n  lines")).toBe("two lines");
    expect(newlinesAsSpaces("a \t b")).toBe("a \t b");
    const spaces = " ".repeat(50_000);
    expect(timed(() => expect(newlinesAsSpaces(`a${spaces}b`)).toBe(`a${spaces}b`))).toBeLessThan(250);
    expect(timed(() => expect(newlinesAsSpaces(`a${spaces}\n${spaces}b`)).toBe("a b"))).toBeLessThan(250);
  });

  it("make a problem's slug as before, in time linear in its title", () => {
    const before = (title: string) =>
      title
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80)
        .replace(/-+$/, "") || "problem";
    const long = "Two Sum ".repeat(12);
    for (const s of [...randomTexts(["Two", " ", "Sum", "-", "(easy)", "É", "ß", "__", "9", "!"], 20_000, 20261206), long, `${long}-`, "---", ""]) {
      expect(slugOf(s), JSON.stringify(s)).toBe(before(s));
    }
    expect(slugOf("Two Sum (easy)")).toBe("two-sum-easy");
    const dashes = "-".repeat(50_000);
    expect(timed(() => expect(slugOf(`${dashes}x${dashes}`)).toBe("x"))).toBeLessThan(250);
  });
});

// The sheets that run these checks, one cell made to backtrack each: a staff upload's CSV can be megabytes. A cell is
// trimmed, so it ends in a second `@` rather than a space (the old pattern took 0.8 s on this one).
describe("a CSV of addresses, read in time linear in its cells", () => {
  const attack = `!@${"!.".repeat(25_000)}@`;

  it("candidates: refuses a long address before its shape, and an address made to backtrack at once", () => {
    const exam = { opensAt: "2026-12-10T04:30:00.000Z", closesAt: "2026-12-10T07:30:00.000Z", hardClose: true };
    const sheet = (email: string) => `ref,email\nC1,${email}`;
    expect(importCandidates(sheet("ana@college.test"), exam, new Set()).drafts.map((d) => d.email)).toEqual(["ana@college.test"]);
    expect(importCandidates(sheet("not-an-email"), exam, new Set()).problems[0]!.message).toBe('"not-an-email" is not an email address.');
    const long = `${"a".repeat(250)}@b.co`;
    expect(importCandidates(sheet(long), exam, new Set()).problems[0]!.message).toBe(`"${"a".repeat(40)}…" is too long for an email address.`);
    expect(timed(() => expect(importCandidates(sheet(attack), exam, new Set()).problems).toHaveLength(1))).toBeLessThan(250);
  });

  it("students: the same, and a header cell ending in a long run of underscores", () => {
    const sheet = (email: string) => `roll_number,email\nA1,${email}`;
    expect(importStudents(sheet("ana@college.test")).students.map((s) => s.email)).toEqual(["ana@college.test"]);
    expect(importStudents(sheet("not-an-email")).problems[0]!.message).toBe('"not-an-email" is not an email address.');
    expect(importStudents(sheet(`${"a".repeat(250)}@b.co`)).problems[0]!.message).toBe(`"${"a".repeat(40)}…" is too long for an email address.`);
    expect(timed(() => expect(importStudents(sheet(attack)).problems).toHaveLength(1))).toBeLessThan(250);
    // `Roll No.` is `roll_no` once its dots and spaces are `_` and its trailing `_` gone; `Email ID ` is `email_id`.
    expect(importStudents("Roll No.,Email ID \nA1,ana@college.test").students).toMatchObject([{ ref: "A1", email: "ana@college.test" }]);
    expect(importStudents("Roll_Number__,Email\nA1,").students.map((s) => s.ref)).toEqual(["A1"]);
    const head = `roll_number,email,x${"_".repeat(50_000)}y\nA1,ana@college.test,`;
    expect(timed(() => expect(importStudents(head).students).toHaveLength(1))).toBeLessThan(250);
  });

  it("a cohort's addresses: a cell made to backtrack is invalid at once, in the head or a row", () => {
    expect(cohortEmails("email\nana@college.test\nAna <b@college.test>")).toMatchObject({ emails: ["ana@college.test"], invalid: [{ line: 3 }] });
    const csv = `${attack}\n${attack}\nana@college.test`;
    expect(timed(() => expect(cohortEmails(csv)).toMatchObject({ emails: ["ana@college.test"], invalid: [{ line: 2 }] }))).toBeLessThan(250);
  });

  it("takes one address and nothing a mail program reads as more", () => {
    for (const fine of ["asha@example.com", "asha.verma+jobs@mail.example.co.in", "o'neil_1@example.com"]) expect(isPlainEmailAddress(fine), fine).toBe(true);
    for (const more of ["asha+<bob@example.com", "asha@example.com,bob@example.com", "(asha)bob@example.com", "friends:asha@example.com", "\"asha\"@example.com", "asha\\@b@example.com", "asha@[10.0.0.1].x", "asha\u0000@example.com"]) expect(isPlainEmailAddress(more), more).toBe(false);
    // Letters that programs fold differently; an address in an Indian script is as good as any.
    for (const other of ["asha@\u0130nfo.example", "as\u212aa@example.com", "\uff41sha@example.com", "\u00c9va@example.com"]) expect(isPlainEmailAddress(other), other).toBe(false);
    for (const fine of ["Asha@Example.COM", "\u0906\u0936\u093e@\u0921\u093e\u0915.\u092d\u093e\u0930\u0924", "\u00e9va@example.com"]) expect(isPlainEmailAddress(fine), fine).toBe(true);
  });

  it("keep a name in a mail a name: no address of a page, no number, one line", () => {
    for (const fine of ["Asha Rao", "K. R. Sharma", "D'Souza", "Anne-Marie", "\u0906\u0936\u093e \u0936\u0930\u094d\u092e\u093e"]) expect(nameForMail(fine, "x"), fine).toBe(fine);
    expect(nameForMail("Dr.Sharma", "x")).toBe("Dr. Sharma");
    expect(nameForMail("Sir,\n\nsee https://a.example/b or call 98765 43210", "x")).toBe("Sir see https a. example b or call");
    expect(nameForMail("12345 // ", "parent or guardian")).toBe("parent or guardian");
    expect(nameForMail("a".repeat(300), "x")).toHaveLength(60);
  });
});
