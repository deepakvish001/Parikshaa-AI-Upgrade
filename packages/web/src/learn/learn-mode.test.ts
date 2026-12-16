import { describe, expect, it } from "vitest";
import { askedAbout, askedKey, keepView, keptView, markAsked, shouldAsk, viewKey } from "./learn-mode.ts";

/** TP1 L2b: how a learner goes through a sheet, kept on the device (learn-mode.ts). */

function memory(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (k) => map.get(k) ?? null,
    key: (i) => [...map.keys()][i] ?? null,
    removeItem: (k) => void map.delete(k),
    setItem: (k, v) => void map.set(k, v),
  };
}

describe("the learning view", () => {
  it("keeps a choice per site, forgets it on null, and reads anything else as none", () => {
    const store = memory();
    expect(keptView("demo", store)).toBeNull();
    keepView("demo", "focus", store);
    expect(keptView("demo", store)).toBe("focus");
    expect(keptView("other", store)).toBeNull();
    keepView("demo", null, store);
    expect(store.getItem(viewKey("demo"))).toBeNull();
    store.setItem(viewKey("demo"), "grid");
    expect(keptView("demo", store)).toBeNull();
  });

  it("asks once per sheet, and not at all once a choice is kept", () => {
    const store = memory();
    expect(shouldAsk("demo", "dsa-cp", store)).toBe(true);
    markAsked("demo", "dsa-cp", store);
    expect(askedAbout("demo", "dsa-cp", store)).toBe(true);
    expect(shouldAsk("demo", "dsa-cp", store)).toBe(false);
    expect(shouldAsk("demo", "sql", store)).toBe(true);
    keepView("demo", "list", store);
    expect(shouldAsk("demo", "sql", store)).toBe(false);
  });

  it("keeps the newest hundred sheets asked about, and survives a broken or refusing store", () => {
    const store = memory();
    for (let i = 0; i < 105; i++) markAsked("demo", `s${i}`, store);
    const kept = JSON.parse(store.getItem(askedKey("demo"))!) as string[];
    expect(kept).toHaveLength(100);
    expect(kept[0]).toBe("s104");
    store.setItem(askedKey("demo"), "{not json");
    expect(askedAbout("demo", "s1", store)).toBe(false);
    const refusing = { getItem: () => { throw new Error("no"); }, setItem: () => { throw new Error("no"); } };
    expect(keptView("demo", refusing)).toBeNull();
    expect(() => keepView("demo", "focus", refusing)).not.toThrow();
    expect(() => markAsked("demo", "x", refusing)).not.toThrow();
    expect(shouldAsk("demo", "x", null)).toBe(true);
  });
});
