import { test } from "@playwright/test";
import { holds } from "./score.js";

/**
 * Lighthouse, as a phone on a slow connection sees Parikshaa: its default
 * mobile run, simulating a mid-range phone (4× slower CPU) on slow 4G. A
 * candidate in a small town opens the link on exactly that.
 *
 * The pages a candidate and a recruiter open first, before signing in. Each
 * category must hold its floor; a change that drops one fails the build.
 * Learn's own pages are learn.perf.ts's.
 */

const FLOORS = { performance: 0.85, accessibility: 1, "best-practices": 0.95 } as const;

const PAGES = [
  ["the candidate's access page", "/"],
  ["the console's sign-in", "/console/"],
] as const;

test.describe.configure({ mode: "serial" });

for (const [name, path] of PAGES) test(`${name} scores its floors on a slow phone`, () => holds(name, path, FLOORS));
