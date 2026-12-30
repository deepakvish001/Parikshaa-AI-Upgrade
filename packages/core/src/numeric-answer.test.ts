import { describe, expect, it } from "vitest";
import { acceptsNumber, readNumber, rightNumber, unitLine, unitOf } from "./numeric-answer.js";

describe("a number a learner types", () => {
  it("is read with its groups, its unit and its sign", () => {
    for (const text of ["1200", " 1200 ", "1,200", "1 200", "1200 QPS", "1,200 requests a second", "₹1,200", "Rs 1200", "Rs. 1,200", "~1200", "≈ 1,200", "1.2e3", "+1200", "1200."]) expect(readNumber(text), text).toBe(1200);
    expect([readNumber("12,00,000"), readNumber("1,200,000"), readNumber("1 200 000 users"), readNumber("1,234.5"), readNumber("-1,200"), readNumber("0.5%"), readNumber(".25")]).toEqual([1200000, 1200000, 1200000, 1234.5, -1200, 0.5, 0.25]);
    // Not groups: read as before, up to what is not a number.
    expect([readNumber("1,5"), readNumber("1,20"), readNumber("12 5"), readNumber("1.2 million"), readNumber("5 2000")]).toEqual([1, 1, 12, 1.2, 5]);
    expect([readNumber(""), readNumber("NaN"), readNumber("many"), readNumber("Infinity"), readNumber("₹")]).toEqual([null, null, null, null, null]);
  });

  it("is right within the tolerance, its two ends included", () => {
    const q = { expected: 1200, tolerance: 120 };
    expect(["1200", "1,080", "1320 QPS", "1079", "1,321", "", "1.2 thousand"].map((a) => acceptsNumber(q, a))).toEqual([true, true, true, false, false, false, false]);
    // The end that is said is accepted, whatever binary fractions make of it.
    expect(rightNumber({ expected: 1, tolerance: 0.1 })).toEqual({ value: 1, from: 0.9, to: 1.1 });
    expect(["0.9", "1.1", "1.11"].map((a) => acceptsNumber({ expected: 1, tolerance: 0.1 }, a))).toEqual([true, true, false]);
    expect(["42", "42.1"].map((a) => acceptsNumber({ expected: 42, tolerance: 0 }, a))).toEqual([true, false]);
  });

  it("has its unit in the statement's last line, in either language", () => {
    expect([unitLine("en", "GB a day"), unitLine("hi-Latn", "GB har din")]).toEqual(["Give the answer in GB a day.", "Jawab GB har din me do."]);
    expect([unitOf("How much?\n\nGive the answer in GB a day."), unitOf("Kitna?\n\nJawab GB har din me do."), unitOf("How much?"), unitOf("Give the answer in GB a day.\n\nHow much?"), unitOf("")]).toEqual(["GB a day", "GB har din", null, null, null]);
  });
});
