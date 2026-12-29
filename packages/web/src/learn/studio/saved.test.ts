import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { startFiles } from "@parikshaa/core/web";
import { SETUP, SOLVED } from "./fixture.ts";
import { readSaved, SAVED_MOST, useSavedCode, withSaved, type SavedCode } from "./saved.ts";

const one = (id: string, name: string): SavedCode => ({ id, name, at: 1, files: SOLVED });

describe("saved code", () => {
  beforeEach(() => localStorage.clear());

  it("keeps versions by name, newest first, and drops one", () => {
    const { result } = renderHook(() => useSavedCode("k", SETUP));
    act(() => void result.current.keep("grid done", SOLVED));
    act(() => void result.current.keep("again", startFiles(SETUP)));
    expect(readSaved("k").map((s) => s.name)).toEqual(["again", "grid done"]);
    expect(readSaved("k")[1]!.files).toEqual(SOLVED);
    act(() => result.current.drop(result.current.list[0]!.id));
    expect(result.current.list.map((s) => s.name)).toEqual(["grid done"]);
  });

  it("keeps what is about to be replaced, unless it is the starter or kept already", () => {
    const { result } = renderHook(() => useSavedCode("k", SETUP));
    act(() => void result.current.keep("", startFiles(SETUP)));
    expect(result.current.list).toEqual([]);
    act(() => void result.current.keep("", SOLVED));
    act(() => void result.current.keep("", SOLVED));
    expect(result.current.list).toHaveLength(1);
  });

  it("makes room by its own oldest copy, never by one with a name", () => {
    const named = Array.from({ length: SAVED_MOST - 1 }, (_, i) => one(`n${i}`, `v${i}`));
    const next = withSaved([...named, one("auto", "")], one("new", "last"))!;
    expect(next).toHaveLength(SAVED_MOST);
    expect(next.map((s) => s.id)).not.toContain("auto");
    expect(withSaved(next, one("more", "x"))).toBeNull();
  });

  it("says so when the device takes no more, and reads nothing that is not one", () => {
    const { result } = renderHook(() => useSavedCode("k", SETUP));
    const full = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("full", "QuotaExceededError");
    });
    expect(result.current.keep("a", SOLVED)).toBe("refused");
    full.mockRestore();
    localStorage.setItem("k", `[null, {"id":"a"}, {"id":"b","name":"x","at":1,"source":"{}"}]`);
    expect(readSaved("k")).toEqual([]);
  });
});
