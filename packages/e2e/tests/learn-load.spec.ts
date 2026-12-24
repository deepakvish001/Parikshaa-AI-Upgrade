import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";
import { percentile, refusalFor, report } from "../src/learn-load.js";

/** The load run's own rules (src/learn-load.ts): where it will not go, and how it counts. No server is asked. */
test.skip(({ browserName }) => browserName !== "chromium", "No browser in it; once is enough.");

test("loads this machine, and another host only when that host is named", async () => {
  for (const mine of ["http://localhost:4173", "http://127.0.0.1:4220/", "http://[::1]:80"]) expect(refusalFor(mine, undefined), mine).toBeNull();
  expect(refusalFor("https://learn.example.org", undefined)).toBe("learn.example.org is not this machine. Name it to load it all the same: --host learn.example.org");
  expect(refusalFor("https://learn.example.org", "learn.example.org")).toBeNull();
  // The name of one host opens no other, however alike.
  for (const [target, host] of [["https://learn.example.org.evil.test", "learn.example.org"], ["https://example.org", "learn.example.org"], ["https://localhost.example.org", undefined], ["https://user@learn.example.org", "user"]] as const) expect(refusalFor(target, host), target).toContain("is not this machine");
  for (const wrong of ["learn.example.org", "file:///etc/hosts", ""]) expect(refusalFor(wrong, undefined), wrong).toContain("not a");

  // As it is run: refused before anything is asked, and a named host still needs its site and sessions.
  const run = promisify(execFile);
  const cli = fileURLToPath(new URL("../dist/learn-load.js", import.meta.url));
  for (const [args, said] of [[["--target", "https://learn.example.org"], "is not this machine"], [["--target", "https://learn.example.org", "--host", "learn.example.org"], "--target needs --site, and LEARN_LOAD_TOKENS"]] as const) {
    const stopped = await run(process.execPath, [cli, ...args]).catch((e: unknown) => e as { code: number; stderr: string });
    expect(stopped).toMatchObject({ code: 1, stderr: expect.stringContaining(said) });
  }
});

test("counts p50, p95 and errors for each action", () => {
  const twenty = Array.from({ length: 20 }, (_, i) => i + 1);
  expect([percentile(twenty, 50), percentile(twenty, 95), percentile(twenty, 100), percentile([], 50)]).toEqual([10, 19, 20, 0]);
  const text = report([...twenty.map((ms) => ({ action: "Lesson", ms, errors: [] })), { action: "Quiz", ms: 5, errors: ["503 POST /lessons/…/quiz", "503 POST /lessons/…/quiz"] }]);
  expect(text.split("\n").map((l) => l.trim().split(/\s{2,}/))).toEqual([
    ["action", "times", "p50 ms", "p95 ms", "max ms", "errors"],
    ["Lesson", "20", "10", "19", "20", "0"],
    ["Quiz", "1", "5", "5", "5", "1"],
    ["2 × 503 POST /lessons/…/quiz"],
  ]);
});
