import { Unzip, UnzipInflate, zipSync } from "fflate";
import { expect, it } from "vitest";
import { ANSWER_LIMITS, refuseEndlessAnswers } from "./service.js";
import { pushInSteps } from "./unzip-steps.js";

function read(bytes: Uint8Array, limit: number) {
  let total = 0;
  let largest = 0;
  const reader = new Unzip((file) => {
    file.ondata = (_error, chunk) => {
      total += chunk.length;
      largest = Math.max(largest, chunk.length);
    };
    file.start();
  });
  reader.register(UnzipInflate);
  pushInSteps(reader, bytes, () => total > limit);
  return { total, largest };
}

it("an archive is inflated a little at a time, and no further once it is over the limit", () => {
  const bomb = zipSync({ "a.json": new Uint8Array(200 * 1024 * 1024) }, { level: 9 });
  const { total, largest } = read(bomb, 10 * 1024 * 1024);
  expect(largest).toBeLessThan(6 * 1024 * 1024);
  expect(total).toBeLessThan(20 * 1024 * 1024);
});

it("an archive under the limit is read whole", () => {
  const files = { "a.txt": new Uint8Array(100_000).map((_, i) => (i * 7919) % 251), "b/c.txt": new Uint8Array(3) };
  expect(read(zipSync(files), Infinity).total).toBe(100_003);
});

it("an attempt's answers may be changed many times, not without end", () => {
  const given = (times: number, answer: string) => Array.from({ length: times }, () => ({ event: { type: "answer_submitted", response: { answer } } }) as never);
  expect(() => refuseEndlessAnswers(given(200, "x".repeat(2_000)), "y")).not.toThrow();
  expect(() => refuseEndlessAnswers(given(ANSWER_LIMITS.times, "x"), "y")).toThrow(/too many times/);
  expect(() => refuseEndlessAnswers(given(16, "x".repeat(ANSWER_LIMITS.characters / 16)), "y")).toThrow(/draft is kept/);
});
