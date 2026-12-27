import { describe, expect, it } from "vitest";
import { keepView, keptView, viewKey } from "./learn-mode.ts";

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

  it("survives a store that refuses", () => {
    const refusing = { getItem: () => { throw new Error("no"); }, setItem: () => { throw new Error("no"); } };
    expect(keptView("demo", refusing)).toBeNull();
    expect(() => keepView("demo", "focus", refusing)).not.toThrow();
  });
});
