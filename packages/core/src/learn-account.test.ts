import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, deviceFamily, normalizePreferences, searchWords } from "./learn-account.js";

describe("deviceFamily", () => {
  it.each([
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36", "Chrome on Windows"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0", "Edge on Windows"],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1", "Safari on iPhone"],
    ["Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/27.0 Chrome/125.0.0.0 Mobile Safari/537.36", "Samsung Internet on Android"],
    ["Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0", "Firefox on Linux"],
    ["curl/8.5.0", "Unknown device"],
    [undefined, "Unknown device"],
  ])("%s", (ua, family) => {
    expect(deviceFamily(ua)).toBe(family);
  });
});

describe("normalizePreferences", () => {
  it("reads what it knows and takes the default for the rest", () => {
    expect(normalizePreferences(null)).toEqual(DEFAULT_PREFERENCES);
    expect(normalizePreferences({ theme: "neon", textLang: "hi-Latn", codeLang: "java", editor: { fontSize: 99, tabSize: 4 }, hideDifficulty: true, extra: 1 })).toEqual({
      ...DEFAULT_PREFERENCES,
      textLang: "hi-Latn",
      codeLang: "java",
      editor: { fontSize: 14, tabSize: 4, font: "learn", colours: "page" },
      hideDifficulty: true,
    });
  });
});

describe("searchWords", () => {
  it("keeps at most six words, lower case, once each, no signs", () => {
    expect(searchWords("  Time-limit  EXCEEDED, time % _ C++ a b c d")).toEqual(["time", "limit", "exceeded", "c++"]);
    expect(searchWords("one two three four five six seven")).toHaveLength(6);
  });
});
