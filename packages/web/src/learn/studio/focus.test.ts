import { describe, expect, it } from "vitest";
import { takesFocusMarks, withFocus } from "./focus.ts";

/** The stand-in itself runs in a real browser that refuses the focus (packages/e2e/tests/web-studio.spec.ts). */
describe("takesFocusMarks", () => {
  const css = (text: string) => takesFocusMarks({ "a.css": text })["a.css"];

  it("lets each kind of focus be a mark too, no stronger than it was", () => {
    expect(css("a:focus { }")).toBe("a:is(:focus,:where([data-parikshaa-focus])) { }");
    expect(css("a:focus-visible,b:FOCUS-WITHIN{}")).toBe("a:is(:focus-visible,:where([data-parikshaa-focus=ring])),b:is(:FOCUS-WITHIN,:where([data-parikshaa-within])){}");
  });
  it("leaves what only begins alike", () => {
    expect(css(".focus, a:focus-ring, a:focused {}")).toBe(".focus, a:focus-ring, a:focused {}");
  });
  it("in a page changes its sheets alone, and no other file", () => {
    // An end tag may hold more than its name.
    const script = `<script>const s = "<style>a:focus{}</style>"; q(":focus")</script\t\n x>`;
    const files = { "index.html": `<!-- <style>a:focus{}</style> --><style>a:focus{}</style>${script}<style>b:focus{}</style><p>:focus</p>`, "a.js": 'q(":focus")' };
    expect(takesFocusMarks(files)).toEqual({ "index.html": `<!-- <style>a:focus{}</style> --><style>a:is(:focus,:where([data-parikshaa-focus])){}</style>${script}<style>b:is(:focus,:where([data-parikshaa-focus])){}</style><p>:focus</p>`, "a.js": 'q(":focus")' });
  });
});

describe("withFocus", () => {
  it("is one expression that gives the probe, and ends no script it stands in", () => {
    const text = withFocus("(() => 7)");
    expect(text).not.toMatch(/<\/script|<!--/i);
    expect(() => new Function(`return ${text}`)).not.toThrow();
  });
});
