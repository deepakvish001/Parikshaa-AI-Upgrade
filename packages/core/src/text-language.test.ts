import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import * as server from "./index.js";
import { isTextLanguage, TEXT_LANGUAGES, type Bi, type TextLanguage } from "./text-language.js";

/** The content's language codes (plan D12): one list, from the server entry and the browser one alike. */
describe("text languages", () => {
  it("are simple English and Hinglish, and nothing else", () => {
    expect(TEXT_LANGUAGES).toEqual(["en", "hi-Latn"]);
    for (const code of ["en", "hi-Latn"]) expect(isTextLanguage(code), code).toBe(true);
    for (const code of ["hi", "hg", "EN", "", 1, null, undefined]) expect(isTextLanguage(code), String(code)).toBe(false);
    const both: Bi = { en: "Total of a list", "hi-Latn": "List ka total" };
    const first: TextLanguage = TEXT_LANGUAGES[0];
    expect(both[first]).toBe("Total of a list");
  });

  it("come from index.ts and browser.ts alike, so the web and the console can read them", () => {
    expect(server.TEXT_LANGUAGES).toBe(TEXT_LANGUAGES);
    expect(browser.TEXT_LANGUAGES).toBe(TEXT_LANGUAGES);
    expect(browser.isTextLanguage).toBe(isTextLanguage);
  });
});
