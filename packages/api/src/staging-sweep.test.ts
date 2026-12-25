import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Staging's catalogue sweep (scripts/staging-sweep.mjs, T1 of docs/learn/launch/STAGING-ACCEPTANCE.md) against a
 * course of two items and an API faked as it answers before and after lane 1B (reading languages: `textLanguage` and
 * `textLanguages` only when ?textLang= is asked) and lane 3A (a lesson's visuals). What staging cannot show yet is
 * held here: a check waits while its lane is not there, and is strict once it is.
 */

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));

interface Got {
  status: number;
  ms: number;
  body: unknown;
}
interface Check {
  name: string;
  state: "pass" | "fail" | "waiting";
  detail: string;
  failures: string[];
  numbers: Record<string, number | string>;
}
interface Sweep {
  sweep(options: { get: (path: string) => Promise<Got>; root: string; expectHinglish?: boolean; expectVisuals?: boolean }): Promise<{ checks: Check[] }>;
}

const { sweep } = (await import(pathToFileURL(join(ROOT, "scripts/staging-sweep.mjs")).href)) as Sweep;

/** content/launch/S0 with one lesson (a dry run and a table in its sections, one quiz question) and one problem. */
function course(): string {
  const root = mkdtempSync(join(tmpdir(), "staging-sweep-"));
  const write = (path: string, value: unknown) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), JSON.stringify(value));
  };
  write("content/launch/S0/manifest.json", { manifest: { tracks: [{ slug: "dsa-cp", modules: ["First steps"] }] } });
  write("content/launch/S0/first/lesson/item.json", {
    slug: "hello",
    quiz: [{ q: 1 }],
    sections: [{ kind: "concept", visual: { id: "a", kind: "dry-run" } }, { kind: "summary", visual: { id: "b", kind: "table" } }, { kind: "why" }],
  });
  write("content/launch/S0/first/problems/sum/item.json", { slug: "sum", visuals: [{ id: "trace", kind: "dry-run" }] });
  // Kept for a stage test: not on the course, so its absence is no fault.
  write("content/launch/S0/checkpoints/problems/kept/item.json", { slug: "kept", reserved: true });
  return root;
}

interface Api {
  /** Answers ?textLang= as lane 1B does; false: an API from before it, which ignores the parameter. */
  readonly textLang: boolean;
  /** Its Hinglish text is the English one (a translation that never arrived). */
  readonly sameText?: boolean;
  /** The lesson's visuals it serves (lane 3A); absent: none, the field left out. */
  readonly lessonVisuals?: number;
}

function api(options: Api): (path: string) => Promise<Got> {
  return async (path) => {
    const [route, query = ""] = path.split("?");
    const lang = new URLSearchParams(query).get("textLang");
    const ok = (body: unknown): Got => ({ status: 200, ms: 5, body });
    const served = options.textLang && lang !== null ? { textLanguage: lang, textLanguages: ["en", "hi-Latn"] } : {};
    const hg = options.textLang && lang === "hi-Latn" && options.sameText !== true;
    switch (route) {
      case "/api/practice/demo/tracks":
        return ok({ tracks: [{ slug: "dsa-cp" }] });
      case "/api/practice/demo/tracks/dsa-cp":
        return ok({ modules: [{ items: [{ slug: "hello", kind: "lesson" }, { slug: "sum", kind: "problem" }] }] });
      case "/api/practice/demo/lessons/hello":
        return ok({
          body: hg ? "## Namaste\n\nPehla program." : "## Hello\n\nThe first program.",
          quiz: [{ q: 1 }],
          ...(options.lessonVisuals === undefined ? {} : { visuals: Array.from({ length: options.lessonVisuals }, (_, i) => ({ id: String(i) })) }),
          ...served,
        });
      case "/api/practice/demo/problems/sum":
        return ok({ question: { stem: hg ? "Do number jodo." : "Add two numbers." }, editorial: null, editorialLocked: true, ...served });
      default:
        return { status: 404, ms: 5, body: null };
    }
  };
}

const checkOf = async (options: Api, flags: { expectHinglish?: boolean; expectVisuals?: boolean } = {}) => {
  const report = await sweep({ get: api(options), root: course(), ...flags });
  return (name: string) => report.checks.find((c) => c.name === name)!;
};

describe("staging sweep: the course against the repository", () => {
  it("passes a course served as the repository has it", async () => {
    const check = await checkOf({ textLang: false });
    for (const name of ["track", "repo-live", "items", "lessons", "problems", "viz"]) expect(check(name).state, name).toBe("pass");
  });
});

describe("staging sweep: Hinglish, asked for on every item (?textLang=hi-Latn)", () => {
  it("waits while the API does not answer ?textLang= (before lane 1B): a plain answer never names its languages", async () => {
    const check = await checkOf({ textLang: false });
    expect(check("hinglish")).toMatchObject({ state: "waiting", failures: [] });
  });

  it("fails then when Hinglish is required (STAGING_EXPECT_HINGLISH=1)", async () => {
    const check = await checkOf({ textLang: false }, { expectHinglish: true });
    expect(check("hinglish").state).toBe("fail");
    expect(check("hinglish").failures.join("\n")).toContain("predates lane 1B");
  });

  it("passes once each item is served in Hinglish, its text not the English one, and ?textLang=en is the plain text", async () => {
    const check = await checkOf({ textLang: true });
    expect(check("hinglish")).toMatchObject({ state: "pass", failures: [], numbers: { hinglish: 2 } });
  });

  it("fails an item whose Hinglish text is its English one", async () => {
    const check = await checkOf({ textLang: true, sameText: true });
    expect(check("hinglish").state).toBe("fail");
    expect(check("hinglish").failures).toEqual(["hello: the Hinglish text is the English one", "sum: the Hinglish text is the English one"]);
  });
});

describe("staging sweep: dry-run documents (112 lessons' and one a problem's in the launch course)", () => {
  it("counts the repository's: a lesson's section dry runs (a table stays a table, with no document), and a problem's with its editorial", async () => {
    const check = await checkOf({ textLang: false });
    expect(check("visuals").numbers).toMatchObject({ repoLessonVisuals: 1, repoProblemVisuals: 1, repoVisuals: 2 });
  });

  it("waits while no lesson serves visuals (before lane 3A), and fails then when they are required", async () => {
    expect((await checkOf({ textLang: false }))("visuals").state).toBe("waiting");
    expect((await checkOf({ textLang: false }, { expectVisuals: true }))("visuals").state).toBe("fail");
  });

  it("waits too while every lesson serves an empty visuals[] (lane 2C's views before 3A fills them), and fails then when required", async () => {
    expect((await checkOf({ textLang: false, lessonVisuals: 0 }))("visuals")).toMatchObject({ state: "waiting", failures: [] });
    const required = (await checkOf({ textLang: false, lessonVisuals: 0 }, { expectVisuals: true }))("visuals");
    expect(required.state).toBe("fail");
    expect(required.failures).toEqual(["hello: 0 visuals served, the repository has 1"]);
  });

  it("passes a lesson serving as many as its sections have dry runs, and fails one serving another count (its table as one too)", async () => {
    expect((await checkOf({ textLang: false, lessonVisuals: 1 }))("visuals").state).toBe("pass");
    const extra = (await checkOf({ textLang: false, lessonVisuals: 2 }))("visuals");
    expect(extra.state).toBe("fail");
    expect(extra.failures).toEqual(["hello: 2 visuals served, the repository has 1"]);
  });
});
