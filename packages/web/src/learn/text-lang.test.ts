import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { chooseTextLang, langOf, readingOn, servedIn, setReadingOn, shownIn, TEXT_KEY, textChoice, useReadingOn, useTextLang } from "./text-lang.ts";

/**
 * The reading language (tracker row 142q, H5 + H6; F1 §3.8): English until the learner picks, the pick kept on the
 * device (or for the page where storage is blocked), one value every reader on the page follows.
 */

beforeEach(() => localStorage.clear());
afterEach(() => {
  vi.restoreAllMocks();
  // Back to a working storage holding nothing.
  chooseTextLang("en");
  localStorage.clear();
});

describe("the reading language", () => {
  it("is English, not chosen, until the learner picks", () => {
    const { result } = renderHook(() => useTextLang());
    expect(result.current).toMatchObject({ textLang: "en", chosen: false });
    expect(textChoice()).toBeNull();
  });

  it("keeps a pick on the device, and every reader on the page follows it", () => {
    const first = renderHook(() => useTextLang());
    const second = renderHook(() => useTextLang());
    act(() => first.result.current.setTextLang("hi-Latn"));
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    expect(first.result.current).toMatchObject({ textLang: "hi-Latn", chosen: true });
    expect(second.result.current).toMatchObject({ textLang: "hi-Latn", chosen: true });
    // Picking English is a choice too (the "English only" line goes with it).
    act(() => second.result.current.setTextLang("en"));
    expect(first.result.current).toMatchObject({ textLang: "en", chosen: true });
  });

  it("starts from the device's kept pick after a reload, and ignores a value it does not know", () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    expect(renderHook(() => useTextLang()).result.current).toMatchObject({ textLang: "hi-Latn", chosen: true });
    localStorage.setItem(TEXT_KEY, "hi");
    expect(renderHook(() => useTextLang()).result.current).toMatchObject({ textLang: "en", chosen: false });
  });

  it("follows a pick made in another tab", () => {
    const { result } = renderHook(() => useTextLang());
    act(() => {
      localStorage.setItem(TEXT_KEY, "hi-Latn");
      window.dispatchEvent(new StorageEvent("storage", { key: TEXT_KEY, newValue: "hi-Latn" }));
    });
    expect(result.current.textLang).toBe("hi-Latn");
  });

  it("lasts for the page when storage refuses, and never throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    const { result } = renderHook(() => useTextLang());
    expect(result.current.textLang).toBe("en");
    act(() => result.current.setTextLang("hi-Latn"));
    expect(result.current).toMatchObject({ textLang: "hi-Latn", chosen: true });
    expect(renderHook(() => useTextLang()).result.current.textLang).toBe("hi-Latn");
  });

  it("marks content en-IN in Hinglish and en otherwise, and a list's title by the languages it has", () => {
    expect(langOf("hi-Latn")).toBe("en-IN");
    expect(langOf("en")).toBe("en");
    expect(langOf(undefined)).toBe("en");
    expect(servedIn("hi-Latn", ["en", "hi-Latn"])).toBe("hi-Latn");
    expect(servedIn("hi-Latn", ["en"])).toBe("en");
    expect(servedIn("hi-Latn", undefined)).toBe("en");
    expect(servedIn("en", ["en", "hi-Latn"])).toBe("en");
  });

  it("names the language a copy on show was read in: the one asked for, or the one a waiting switch came from", () => {
    expect(shownIn("hi-Latn", false)).toBe("hi-Latn");
    expect(shownIn("hi-Latn", true)).toBe("en");
    expect(shownIn("en", false)).toBe("en");
    expect(shownIn("en", true)).toBe("hi-Latn");
  });
});

describe("the site's Hinglish switch (learn-config reading.hinglish, TP1 L3)", () => {
  afterEach(() => setReadingOn(true));

  it("reads the setting", () => {
    expect(readingOn(DEFAULT_LEARN_CONFIG)).toBe(true);
    expect(readingOn({ reading: { hinglish: false } })).toBe(false);
  });

  it("off, reads content in English whatever was chosen, and every reader follows; on again, the choice comes back", () => {
    const { result } = renderHook(() => ({ lang: useTextLang(), on: useReadingOn() }));
    act(() => chooseTextLang("hi-Latn"));
    expect(result.current.lang.textLang).toBe("hi-Latn");
    act(() => setReadingOn(false));
    expect(result.current).toMatchObject({ lang: { textLang: "en", chosen: false }, on: false });
    expect(textChoice()).toBeNull();
    // The learner's choice is kept on the device.
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    act(() => setReadingOn(true));
    expect(result.current).toMatchObject({ lang: { textLang: "hi-Latn", chosen: true }, on: true });
  });
});
