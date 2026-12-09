import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEVICE_HEADER } from "@parikshaa/core/browser";
import { deviceKey, tabDevice, type Channel } from "./device.ts";

/** §5.9: one random id per tab, kept for its reloads, and a duplicated tab (which copies it) makes its own. */

/** BroadcastChannels of one browser: a message posted on one reaches the others of the same name. */
function channels() {
  const open = new Map<string, Set<FakeChannel>>();
  class FakeChannel implements Channel {
    readonly #listeners = new Set<(e: MessageEvent) => void>();
    constructor(readonly name: string) {
      if (!open.has(name)) open.set(name, new Set());
      open.get(name)!.add(this);
    }
    postMessage(message: unknown) {
      for (const other of open.get(this.name) ?? []) {
        if (other !== this) queueMicrotask(() => other.#listeners.forEach((l) => l(new MessageEvent("message", { data: message }))));
      }
    }
    addEventListener(_: "message", l: (e: MessageEvent) => void) {
      this.#listeners.add(l);
    }
    removeEventListener(_: "message", l: (e: MessageEvent) => void) {
      this.#listeners.delete(l);
    }
    close() {
      open.get(this.name)?.delete(this);
    }
  }
  return (name: string) => new FakeChannel(name);
}

/** sessionStorage as one tab has it. */
function tabStorage(initial: Record<string, string> = {}): Storage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, v),
    removeItem: (k) => void data.delete(k),
    clear: () => data.clear(),
    key: (i) => [...data.keys()][i] ?? null,
    get length() {
      return data.size;
    },
  };
}

let n = 0;
const uuid = () => `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`;

beforeEach(() => {
  n = 0;
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

const settle = async <T>(promise: Promise<T>) => {
  await vi.advanceTimersByTimeAsync(200);
  return promise;
};

describe("a tab's device id", () => {
  it("is made once and kept for the tab's reloads, and sent as the device header", async () => {
    const storage = tabStorage();
    const first = await settle(tabDevice("weekly-1", { storage, channel: null, uuid }));
    expect(first.id).toMatch(/^[A-Za-z0-9_-]{8,64}$/);
    expect(storage.getItem(deviceKey("weekly-1"))).toBe(first.id);
    expect(first.headers()).toEqual({ [DEVICE_HEADER]: first.id });
    const reloaded = await settle(tabDevice("weekly-1", { storage, channel: null, uuid }));
    expect(reloaded.id).toBe(first.id);
  });

  it("is a new one in a duplicated tab, which copied the first tab's id", async () => {
    const channel = channels();
    const original = tabStorage();
    const a = await settle(tabDevice("weekly-1", { storage: original, channel, uuid }));
    // "Duplicate tab": the new tab starts with a copy of the first one's sessionStorage.
    const copy = tabStorage({ [deviceKey("weekly-1")]: a.id });
    const b = await settle(tabDevice("weekly-1", { storage: copy, channel, uuid }));
    expect(b.id).not.toBe(a.id);
    expect(copy.getItem(deviceKey("weekly-1"))).toBe(b.id);
    expect(original.getItem(deviceKey("weekly-1"))).toBe(a.id);
    a.close();
    b.close();
  });

  it("keeps its id beside another tab with an id of its own, and after the first tab has closed", async () => {
    const channel = channels();
    const a = await settle(tabDevice("weekly-1", { storage: tabStorage(), channel, uuid }));
    const b = await settle(tabDevice("weekly-1", { storage: tabStorage(), channel, uuid }));
    expect(b.id).not.toBe(a.id);
    a.close();
    const copy = tabStorage({ [deviceKey("weekly-1")]: a.id });
    const c = await settle(tabDevice("weekly-1", { storage: copy, channel, uuid }));
    expect(c.id).toBe(a.id);
    b.close();
    c.close();
  });

  it("replaces a stored id the server would refuse", async () => {
    const storage = tabStorage({ [deviceKey("weekly-1")]: "bad id!" });
    const device = await settle(tabDevice("weekly-1", { storage, channel: null, uuid }));
    expect(device.id).not.toBe("bad id!");
  });
});
