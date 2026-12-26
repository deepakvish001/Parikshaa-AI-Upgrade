import { describe, expect, it } from "vitest";
import { askCache, bfs, bucketOf, bucketsOf, collisions, GRID, PROJECTS, QUERIES, type Cache } from "./project-demos.ts";

/** What the Projects page's demos compute, checked without the page. */
describe("the demos", () => {
  it("finds a shortest way round the walls, each step to a neighbour, and none through a closed wall", () => {
    const open = bfs(new Set());
    expect(open.way).toHaveLength(GRID.goal - GRID.start + 1);
    const { way, far } = bfs(new Set<number>(GRID.walls));
    expect([way[0], way.at(-1)]).toEqual([GRID.goal, GRID.start]);
    expect(way.length - 1).toBe(far.get(GRID.goal));
    for (const [i, at] of way.entries()) {
      expect(GRID.walls).not.toContain(at);
      if (i > 0) expect([1, GRID.cols]).toContain(Math.abs(way[i - 1]! - at));
    }
    const shut = bfs(new Set(Array.from({ length: GRID.rows }, (_, r) => r * GRID.cols + 6)));
    expect(shut.way).toEqual([]);
  });

  it("puts every word in the bucket its hash says, and counts the ones that share", () => {
    const words = ["chai", "samosa", "idli", "vada", "dosa", "poha"];
    const buckets = bucketsOf(words, 8);
    expect(buckets.flat().sort()).toEqual([...words].sort());
    buckets.forEach((bucket, i) => bucket.forEach((word) => expect(bucketOf(word, 8)).toBe(i)));
    expect(collisions(buckets)).toBe(words.length - buckets.filter((b) => b.length > 0).length);
  });

  it("keeps four keys, and the one unused for longest leaves", () => {
    let cache: Cache = { keys: ["C", "B", "A"], hits: 0, misses: 3, said: "" };
    cache = askCache(cache, "A");
    expect(cache).toMatchObject({ keys: ["A", "C", "B"], hits: 1, misses: 3, said: "A was there" });
    cache = askCache(askCache(cache, "D"), "E");
    expect(cache).toMatchObject({ keys: ["E", "D", "A", "C"], misses: 5, said: "E came in, B left" });
  });

  it("gives each query's rows", () => {
    expect(QUERIES.map((q) => q.run())).toEqual([
      [["Asha", 412], ["Meher", 351], ["Tara", 275]],
      [["Asha", "Pune"], ["Kabir", "Kochi"], ["Meher", "Pune"]],
      [["Pune", 3], ["Kochi", 2], ["Jaipur", 1]],
    ]);
  });

  it("has six steps in every project, as the page says", () => {
    expect(PROJECTS.map((p) => p.steps.length)).toEqual([6, 6, 6, 6, 6, 6]);
  });
});
