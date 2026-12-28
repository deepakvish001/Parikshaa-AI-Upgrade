import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { encodeWebFiles } from "@parikshaa/core/web";
import { newerFromAccount, readDevice, useWebFiles, webDraftKey, withOwnFiles, writeDevice, type WebDraftCalls } from "./draft.ts";
import { nameProblem, mayChange } from "./FileList.tsx";
import { SETUP } from "./fixture.ts";
import { SW } from "./words.ts";

const KEY = webDraftKey("demo", "mess-plate-counter");
const start = Object.fromEntries(SETUP.files.map((f) => [f.path, f.content]));

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

describe("file rules", () => {
  it("names a file as the judge takes one, once, and no more than fit", () => {
    expect(nameProblem("about.html", start)).toBeNull();
    expect(nameProblem("css/extra.css", start)).toBeNull();
    for (const bad of ["", "About.html", "a b.css", "../x.js", "/x.js", "a/b/c.js", "x.php", "x"]) expect(nameProblem(bad, start), bad).toBe(SW.badName);
    expect(nameProblem("app.js", start)).toBe(SW.taken);
    expect(nameProblem("app.js", start, "app.js")).toBeNull();
    const full = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`f${i}.css`, ""]));
    expect(nameProblem("one-more.css", full)).toBe(SW.tooMany);
    expect(nameProblem("renamed.css", full, "f1.css")).toBeNull();
  });
  it("never lets the entry or a read-only file go, nor any where the problem allows no new ones", () => {
    expect(mayChange(SETUP, "index.html")).toBe(false);
    expect(mayChange(SETUP, "base.css")).toBe(false);
    expect(mayChange(SETUP, "app.js")).toBe(true);
    expect(mayChange({ ...SETUP, allowNew: false }, "app.js")).toBe(false);
  });
  it("puts the problem's read-only files back, in the problem's order", () => {
    const files = withOwnFiles(SETUP, { "extra.css": "x", "app.js": "mine", "base.css": "changed" });
    expect(Object.keys(files)).toEqual(["index.html", "base.css", "app.js", "extra.css"]);
    expect(files["base.css"]).toBe(start["base.css"]);
    expect(files["app.js"]).toBe("mine");
  });
});

describe("drafts", () => {
  const account = (at: string, files = { "index.html": "account" }) => ({ source: encodeWebFiles(files), updatedAt: at });

  it("opens the account's only when it was saved later, and nothing that is not files", () => {
    const device = { files: start, at: Date.parse("2026-12-28T10:00:00Z"), ahead: true };
    expect(newerFromAccount(device, account("2026-12-28T09:59:00Z"))).toBeNull();
    expect(newerFromAccount(device, account("2026-12-28T10:01:00Z"))).toEqual({ "index.html": "account" });
    expect(newerFromAccount(null, account("2020-01-01T00:00:00Z"))).not.toBeNull();
    expect(newerFromAccount(null, { source: "{", updatedAt: "2026-12-28T10:01:00Z" })).toBeNull();
    expect(newerFromAccount(null, { source: null, updatedAt: null })).toBeNull();
    localStorage.setItem(KEY, "not json");
    expect(readDevice(KEY)).toBeNull();
  });

  const calls = (loaded: { source: string | null; updatedAt: string | null } = { source: null, updatedAt: null }) => ({ load: vi.fn(async () => loaded), save: vi.fn<WebDraftCalls["save"]>(async () => ({ updatedAt: new Date().toISOString() })) });

  it("keeps a change on the device at once, and in the account a little after the last one", async () => {
    vi.useFakeTimers();
    const to = calls();
    const { result } = renderHook(() => useWebFiles(KEY, SETUP, to, () => undefined));
    await act(async () => undefined);
    act(() => result.current.change({ ...start, "app.js": "1" }));
    act(() => result.current.change({ ...start, "app.js": "2" }));
    expect(readDevice(KEY)).toMatchObject({ files: { "app.js": "2" }, ahead: true });
    expect(result.current.saved).toBe("device");
    expect(to.save).not.toHaveBeenCalled();
    await act(async () => void (await vi.advanceTimersByTimeAsync(3100)));
    expect(to.save).toHaveBeenCalledOnce();
    expect(JSON.parse(to.save.mock.calls[0]![0]).files["app.js"]).toBe("2");
    expect(result.current.saved).toBe("account");
    expect(readDevice(KEY)!.ahead).toBe(false);
  });

  it("stays on the device when the account cannot be reached, and says so", async () => {
    vi.useFakeTimers();
    const to = calls();
    to.save.mockRejectedValue(new TypeError("offline"));
    const { result } = renderHook(() => useWebFiles(KEY, SETUP, to, () => undefined));
    await act(async () => undefined);
    act(() => result.current.change({ ...start, "app.js": "1" }));
    await act(async () => void (await vi.advanceTimersByTimeAsync(3100)));
    expect(result.current.saved).toBe("device");
    expect(readDevice(KEY)!.ahead).toBe(true);
  });

  it("opens what another device saved later and tells the learner, but never over what they have typed since", async () => {
    writeDevice(KEY, { files: start, at: Date.now() - 60_000, ahead: false });
    const told = vi.fn();
    const later = calls(account(new Date().toISOString(), { "index.html": "from the laptop" }));
    const first = renderHook(() => useWebFiles(KEY, SETUP, later, told));
    await waitFor(() => expect(first.result.current.files["index.html"]).toBe("from the laptop"));
    expect(told).toHaveBeenCalledOnce();
    first.unmount();

    let answer: (d: { source: string; updatedAt: string }) => void = () => undefined;
    const slow = { ...calls(), load: () => new Promise<{ source: string; updatedAt: string }>((r) => (answer = r)) };
    const second = renderHook(() => useWebFiles(KEY, SETUP, slow, told));
    act(() => second.result.current.change({ ...start, "index.html": "typed" }));
    await act(async () => answer(account(new Date(Date.now() + 5000).toISOString())));
    expect(second.result.current.files["index.html"]).toBe("typed");
  });

  it("sends what is unsaved when the page is left", async () => {
    const to = calls();
    const { result, unmount } = renderHook(() => useWebFiles(KEY, SETUP, to, () => undefined));
    await act(async () => undefined);
    act(() => result.current.change({ ...start, "app.js": "last words" }));
    unmount();
    expect(to.save).toHaveBeenCalledWith(expect.stringContaining("last words"), true);
  });
});
