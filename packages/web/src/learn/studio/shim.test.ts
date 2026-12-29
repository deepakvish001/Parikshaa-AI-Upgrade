// @ts-expect-error jsdom brings no types, and this is all that is used of it.
import { JSDOM as Dom } from "jsdom";
import { afterEach, describe, expect, it } from "vitest";
import { shimSource, USED, type ShimSetup } from "./shim.ts";

const JSDOM = Dom as new (html: string, options: object) => { readonly window: Window };

/**
 * A form in the preview's page where the browser makes the `submit` event itself, as Safari does in a sandbox without
 * forms and jsdom does anywhere. (Chromium refuses the form first: packages/e2e/tests/web-studio.spec.ts.)
 */
describe("a form the browser itself sends", () => {
  let dom: InstanceType<typeof JSDOM> | undefined;
  afterEach(() => dom?.window.close());
  const open = (form: string) => {
    const setup: ShimSetup = { id: "a", to: "*", entry: "index.html", check: true, arrive: null, paths: ["index.html"], guard: "turn", used: USED, kit: [] };
    dom = new JSDOM(`<!doctype html><head><script>${shimSource()}(${JSON.stringify(setup)},null,{})</script></head><body>${form}<script>window.sent = []; document.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); sent.push(e.isTrusted); });</script></body>`, {
      runScripts: "dangerously",
      pretendToBeVisual: true,
      beforeParse: (window: object) => void Object.assign(window, { MessageChannel }),
    });
    return dom.window as unknown as Window & { readonly sent: boolean[] };
  };
  const press = async (window: Window) => {
    window.document.querySelector("button")!.click();
    await new Promise((resolve) => setTimeout(resolve, 20));
  };

  it("is heard once", async () => {
    const window = open(`<form><input value="abcd" minlength="4"><button>Go</button></form>`);
    await press(window);
    expect(window.sent).toEqual([true]);
  });
  it("does not go with a field a script has filled too short", async () => {
    const window = open(`<form><input minlength="4"><button>Go</button></form>`);
    const input = window.document.querySelector("input")!;
    input.value = "ab";
    await press(window);
    expect(window.sent).toEqual([]);
    input.value = "abcd";
    await press(window);
    expect(window.sent).toEqual([true]);
  });
  it("goes when it asks for no check", async () => {
    const window = open(`<form novalidate><input value="ab" minlength="4"><button>Go</button></form>`);
    await press(window);
    expect(window.sent).toEqual([true]);
  });
});
