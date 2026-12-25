import { describe, expect, it } from "vitest";
import { tagWords } from "./tag-words.ts";

describe("tagWords", () => {
  it("says a tag in words, short names by their letters and languages as they are spelt", () => {
    expect(["time-and-work", "hcf-and-lcm", "cpp-output-objects", "js-find-the-bug", "c-output-basics", "nosql-and-scaling", "dns-and-http", "Already in words"].map(tagWords)).toEqual([
      "Time and work", "HCF and LCM", "C++ output objects", "JavaScript find the bug", "C output basics", "NoSQL and scaling", "DNS and HTTP", "Already in words",
    ]);
  });
});
