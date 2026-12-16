import { describe, expect, it } from "vitest";
import { codeLangOf, courseIdValid, trackOf, useCourseDef } from "./catalog.ts";
import { COURSES } from "./courses.ts";
import { COURSE_IDS, LAUNCH_TRACK } from "./launch.ts";

/** TP1 S0c: the catalog facade, backed by the built-in launch catalog until lane L2a backs it with the API. */
describe("the catalog facade", () => {
  it("knows every launch course by its slug, and nothing else", () => {
    for (const course of COURSES) {
      expect(useCourseDef(course.id)).toBe(course);
      expect(courseIdValid(course.id)).toBe(true);
    }
    expect(COURSE_IDS.every((id) => courseIdValid(id))).toBe(true);
    for (const id of [null, "", "rust", "track-cpp-2", "TRACK-CPP"]) {
      expect(useCourseDef(id), String(id)).toBeUndefined();
      expect(courseIdValid(id), String(id)).toBe(false);
    }
  });

  it("gives a course's code language from the catalog, else from its slug", () => {
    expect(COURSES.map((c) => codeLangOf(c.id))).toEqual(COURSES.map((c) => c.lang));
    expect(codeLangOf("graphs-java")).toBe("java");
    expect(codeLangOf("cpp")).toBe("cpp");
    expect(codeLangOf("graphs")).toBeNull();
    expect(codeLangOf(null)).toBeNull();
  });

  it("gives the track a course is a view of, the launch track without one", () => {
    expect(trackOf(COURSES[0])).toBe(COURSES[0]!.track);
    expect(trackOf({ track: "sql" })).toBe("sql");
    expect(trackOf(null)).toBe(LAUNCH_TRACK);
    expect(trackOf(undefined)).toBe(LAUNCH_TRACK);
  });
});
