/// <reference types="node" />
// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS, type ProctoringPolicy } from "@parikshaa/core/browser";
import { AUTOMATIC_HEADING, noticeLines } from "./ContestWizard.tsx";

/**
 * The wizard's preview of a contest's notice (CONTEST.md §2.2 step 4, §7.3) is the API's: every line the console can
 * show is one of the lines `contestLines` writes (api/src/privacy.ts), word for word, and every line the API can write
 * is one the console shows for some policy. A change of wording on either side fails here until the other follows.
 *
 * Read from the API's source, not imported: the API's module brings the server's store with it. Until `contestLines`
 * is in that file (lane C1c), there is nothing to hold the copy to, and the check waits.
 */

const source = readFileSync(new URL("../../../api/src/privacy.ts", import.meta.url), "utf8");
const at = source.indexOf("export function contestLines(");
const body = at < 0 ? null : source.slice(at, source.indexOf("\n}\n", at));

/** A string or template literal, as the source writes it (group 1). */
const LITERAL = String.raw`(\`(?:[^\`\\]|\\.)*\`|"(?:[^"\\]|\\.)*")`;
const textOf = (quoted: string) => (quoted.startsWith('"') ? (JSON.parse(quoted) as string) : quoted.slice(1, -1));
const used = (name: string) => body !== null && new RegExp(`\\b${name}\\b`).test(body);

/**
 * Every English line `contestLines` can write: what it pushes itself, the `Lines` constants it pushes (AUDIO, ERASURE)
 * and what the functions it calls return (recordLine). A fragment it puts inside a line (the third eye's "every half
 * minute") is none of these, and is read as part of its line's pattern.
 */
const english: readonly string[] =
  body === null
    ? []
    : [
        ...[...body.matchAll(new RegExp(String.raw`\.push\(\{\s*en:\s*${LITERAL}`, "g"))].map((m) => m[1]!),
        ...[...source.matchAll(new RegExp(String.raw`const (\w+): Lines = \{\s*en:\s*${LITERAL}`, "g"))].filter((m) => used(m[1]!)).map((m) => m[2]!),
        ...[...source.matchAll(/function (\w+)\([^)]*\): Lines \{/g)]
          .filter((m) => used(m[1]!))
          .flatMap((m) => {
            const fn = source.slice(m.index, source.indexOf("\n}\n", m.index));
            return [...fn.matchAll(new RegExp(String.raw`return \{\s*en:\s*${LITERAL}`, "g"))].map((r) => r[1]!);
          }),
      ].map(textOf);

/** Each English line the API writes, as a pattern: what it puts in `${…}` may be anything. */
const templates: readonly { readonly text: string; readonly pattern: RegExp }[] = english.map((text) => {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return { text, pattern: new RegExp(`^${text.split(/\$\{[^}]*\}/).map(escape).join(".+?")}$`) };
});

const strict = PROCTORING_PRESETS.strict;
const POLICIES: readonly ProctoringPolicy[] = [
  ...Object.values(PROCTORING_PRESETS),
  { ...PROCTORING_PRESETS.maximum, thirdEye: { everySeconds: 20 } },
  { ...strict, screenSnapshotEverySeconds: null },
  { ...strict, faceCheck: false, clipboard: "record", blockKeys: false, devtools: false },
  { identity: false, snapshotEverySeconds: null, browserEvents: true },
];
const CONTESTS = [
  { rated: true, mediaKeepDays: 90 },
  { rated: true, mediaKeepDays: 60, minReviewers: 1 },
  { rated: true, mediaKeepDays: 45, minReviewers: 2 },
  { rated: true, mediaKeepDays: 30, minReviewers: 3 },
  { rated: false, mediaKeepDays: 30 },
];
const shown = POLICIES.flatMap((p) => CONTESTS.flatMap((c) => Object.values(noticeLines(p, c)).flat()));

describe("the notice the wizard previews", () => {
  it.skipIf(body === null)("shows only lines the API writes, word for word", () => {
    expect(templates.length).toBeGreaterThanOrEqual(10);
    for (const line of shown) expect(templates.filter((t) => t.pattern.test(line)).map((t) => t.text), line).toHaveLength(1);
  });

  it.skipIf(body === null)("shows every line the API can write, for some policy", () => {
    for (const t of templates) expect(shown.some((line) => t.pattern.test(line)), t.text).toBe(true);
  });

  it.skipIf(body === null)("heads the automatic lines as the lobby does", () => {
    expect(source).toContain(`AUTOMATIC_HEADING = { en: ${JSON.stringify(AUTOMATIC_HEADING)}`);
  });
});
