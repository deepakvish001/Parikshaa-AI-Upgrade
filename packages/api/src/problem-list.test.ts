import { brotliDecompressSync } from "node:zlib";
import type { ProblemStats } from "@parikshaa/store";
import type { OrgId } from "@parikshaa/core";
import { describe, expect, it, vi } from "vitest";
import { KeptStats, WrittenLists, type Standing } from "./problem-list.js";

/** The problem set written once for everyone, with each learner's own standing put in (problem-list.ts). */

const item = (slug: string, title = slug, more = {}) => ({ slug, title, status: null, no: 1, ...more });
const three = [item("two-sum"), item("quotes", 'say "status":null, twice: "status":null'), item("हिंदी", "दो का जोड़ 🙂")];
const write = vi.fn(() => ({ problems: three.map((p) => [`id-${p.slug}`, JSON.stringify(p)] as const), rest: ',"course":{"total":3}' }));
const settled = async (lists: WrittenLists, key: string) => {
  await vi.waitFor(() => expect(lists.of(key, new Map(), write).compressed).not.toBeNull());
  return lists.of(key, new Map(), write);
};

describe("the list as it goes out", () => {
  it("is written once for a key; each learner's differs by their own words alone, titles that say the same left as they are", () => {
    write.mockClear();
    const lists = new WrittenLists();
    const everyone = lists.of("a", new Map(), write);
    expect(JSON.parse(everyone.text())).toEqual({ problems: three, course: { total: 3 } });

    const asha = lists.of("a", new Map<string, Standing>([["id-हिंदी", "solved"], ["id-quotes", "attempted"], ["id-of-another-page", "solved"]]), write);
    expect(JSON.parse(asha.text())).toEqual({ problems: [three[0], { ...three[1], status: "attempted" }, { ...three[2], status: "solved" }], course: { total: 3 } });
    // Hers is nobody else's: another tag, never the copy kept for all, which stays as it was.
    expect(asha.compressed).toBeNull();
    const ravi = lists.of("a", new Map<string, Standing>([["id-quotes", "solved"]]), write);
    expect(new Set([everyone.hash, asha.hash, ravi.hash]).size).toBe(3);
    expect(lists.of("a", new Map<string, Standing>([["id-quotes", "attempted"], ["id-हिंदी", "solved"]]), write).hash).toBe(asha.hash);
    expect(lists.of("a", new Map(), write).text()).toBe(everyone.text());
    expect(write).toHaveBeenCalledTimes(1);

    lists.of("b", new Map(), write);
    expect(write).toHaveBeenCalledTimes(2);
  });

  it("is compressed once, to the same words", async () => {
    const lists = new WrittenLists();
    const list = await settled(lists, "a");
    expect(brotliDecompressSync(list.compressed!).toString("utf8")).toBe(list.text());
  });

  it("keeps so many letters in all, the one used longest ago going first", () => {
    write.mockClear();
    const size = new WrittenLists().of("a", new Map(), write).text().length;
    write.mockClear();
    const lists = new WrittenLists(12 * size);
    for (let i = 0; i < 12; i += 1) lists.of(`k${i}`, new Map(), write);
    lists.of("k0", new Map(), write);
    lists.of("new", new Map(), write);
    expect(write).toHaveBeenCalledTimes(13);
    lists.of("k0", new Map(), write);
    expect(write).toHaveBeenCalledTimes(13);
    lists.of("k1", new Map(), write);
    expect(write).toHaveBeenCalledTimes(14);
    // One longer than all of it is answered all the same.
    const small = new WrittenLists(1);
    expect(small.of("a", new Map(), write).text()).toHaveLength(size);
  });
});

describe("the counts", () => {
  const org = "nit" as OrgId;
  const stats = (solvedBy: number): readonly ProblemStats[] => [{ problemId: "p", submissions: 4, accepted: 2, solvedBy }];

  it("are counted once in a while however many ask, each site apart, and named by what they say", async () => {
    let now = 0;
    const read = vi.fn(async (_org: OrgId) => stats(2));
    const kept = new KeptStats(read, 30_000, () => now);
    const [one] = await Promise.all(Array.from({ length: 40 }, () => kept.of(org)));
    expect(read).toHaveBeenCalledTimes(1);
    await kept.of("other" as OrgId);
    expect(read).toHaveBeenCalledTimes(2);
    now = 30_000;
    // Counted again and the same: the same name, so the list is not written again.
    expect((await kept.of(org)).key).toBe(one!.key);
    expect(read).toHaveBeenCalledTimes(3);
    now = 60_000;
    read.mockResolvedValueOnce(stats(3));
    expect((await kept.of(org)).key).not.toBe(one!.key);
  });

  it("a count that failed is asked for again", async () => {
    const read = vi.fn(async () => stats(1));
    read.mockRejectedValueOnce(new Error("away"));
    const kept = new KeptStats(read, 30_000, () => 0);
    await expect(kept.of(org)).rejects.toThrow("away");
    expect((await kept.of(org)).byId.get("p")?.solvedBy).toBe(1);
  });
});
