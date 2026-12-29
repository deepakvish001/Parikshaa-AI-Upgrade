import { afterEach, describe, expect, it } from "vitest";
import { leaveDevice } from "../ide-desk.ts";
import { draftKey, firstCells, readDraft, writeDraft, type Cell } from "./draft.ts";
import { NOTEBOOKS, notebookById } from "./notebooks.ts";

const mandi = notebookById("mandi")!;
const key = draftKey("demo", "lrn_1", "mandi");
afterEach(() => localStorage.clear());

describe("a notebook's cells on this device", () => {
  it("come back as they were left, an added one after its own", () => {
    const own = firstCells(mandi);
    const cells: Cell[] = own.flatMap((c) => (c.id === "head" ? [{ ...c, source: "df.tail()" }, { id: "c-1", source: "1 + 1", after: "head" }] : [c]));
    expect(writeDraft(key, cells)).toBe(true);
    expect(readDraft(key, mandi)).toEqual(cells);
    expect(readDraft(draftKey("demo", "lrn_2", "mandi"), mandi)).toBeNull();
  });

  it("are laid over the notebook as it is now: a new cell of ours is there, one of theirs whose place is gone comes last", () => {
    localStorage.setItem(key, JSON.stringify({ cells: [{ id: "head", source: "df.tail()" }, { id: "gone", source: "old" }, { id: "c-1", source: "mine", after: "gone" }] }));
    const read = readDraft(key, mandi)!;
    expect(read.slice(0, -1).map((c) => c.id)).toEqual(firstCells(mandi).map((c) => c.id));
    expect(read.find((c) => c.id === "head")?.source).toBe("df.tail()");
    expect(read.at(-1)).toEqual({ id: "c-1", source: "mine", after: "own" });
  });

  it("are none when what is kept cannot be read, and leave with the learner", () => {
    for (const bad of ["{", "null", "[]", '{"cells":3}']) {
      localStorage.setItem(key, bad);
      expect(readDraft(key, mandi), bad).toBeNull();
    }
    writeDraft(key, firstCells(mandi));
    writeDraft(draftKey("other", "lrn_1", "mandi"), firstCells(mandi));
    leaveDevice("demo", "lrn_1");
    expect(Object.keys(localStorage)).toEqual([draftKey("other", "lrn_1", "mandi")]);
  });

  it("have names of their own in every notebook", () => {
    for (const n of NOTEBOOKS) {
      const ids = firstCells(n).map((c) => c.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.some((id) => id.startsWith("c-"))).toBe(false);
    }
  });
});
