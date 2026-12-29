import { beforeEach, describe, expect, it } from "vitest";
import { closeTab, fileTab, frontOf, keepDock, newTab, onlyTab, paneOf, putTab, readDock, showTab, swapTab, type Dock } from "./dock.ts";

const DOCK: Dock = {
  stmt: { tabs: ["side:statement", "saved"], at: "side:statement" },
  code: { tabs: ["files", "file:app.js", "file:style.css"], at: "file:app.js" },
  view: { tabs: ["browser", "tests"], at: "browser" },
};

describe("the dock", () => {
  it("shows a tab where it stands, and opens one that stands nowhere", () => {
    expect(showTab(DOCK, "tests", "code").view).toEqual({ tabs: ["browser", "tests"], at: "tests" });
    expect(showTab(DOCK, "browser", "view")).toBe(DOCK);
    expect(showTab(DOCK, "console", "view").view).toEqual({ tabs: ["browser", "tests", "console"], at: "console" });
  });

  it("closes a tab, and the next one comes to the front", () => {
    expect(closeTab(DOCK, "file:app.js").code).toEqual({ tabs: ["files", "file:style.css"], at: "file:style.css" });
    expect(closeTab(showTab(DOCK, "tests", "view"), "tests").view).toEqual({ tabs: ["browser"], at: "browser" });
    expect(closeTab(DOCK, "files").code.at).toBe("file:app.js");
    expect(onlyTab(DOCK, "files").code).toEqual({ tabs: ["files"], at: "files" });
  });

  it("moves a tab to another pane or place, never into two", () => {
    const moved = putTab(DOCK, "tests", "stmt", "saved");
    expect(moved.stmt).toEqual({ tabs: ["side:statement", "tests", "saved"], at: "tests" });
    expect(moved.view.tabs).toEqual(["browser"]);
    expect(putTab(DOCK, "file:style.css", "code", "files").code.tabs).toEqual(["file:style.css", "files", "file:app.js"]);
    expect(putTab(DOCK, "files", "code", "files").code).toEqual({ ...DOCK.code, at: "files" });
  });

  it("turns a new tab into what was picked, taken from where it stood", () => {
    const open = putTab(DOCK, newTab("stmt"), "stmt");
    const picked = swapTab(open, newTab("stmt"), "tests");
    expect(picked.stmt).toEqual({ tabs: ["side:statement", "saved", "tests"], at: "tests" });
    expect(paneOf(picked, "tests")).toBe("stmt");
    expect(picked.view.tabs).toEqual(["browser"]);
    // A file's new name keeps its place, and stays behind if it was.
    expect(swapTab(DOCK, fileTab("style.css"), fileTab("main.css")).code).toEqual({ tabs: ["files", "file:app.js", "file:main.css"], at: "file:app.js" });
  });

  it("passes over a tab that is not there", () => {
    expect(frontOf(DOCK.code, (id) => id !== "file:app.js")).toBe("files");
    expect(frontOf(DOCK.code, () => false)).toBeNull();
  });

  describe("kept on the device", () => {
    beforeEach(() => localStorage.clear());
    it("comes back as it was, without empty tabs", () => {
      keepDock("k", putTab(DOCK, newTab("view"), "view"));
      expect(readDock("k")).toEqual({ ...DOCK, view: { tabs: ["browser", "tests"], at: null } });
    });
    it("is not taken from anything else", () => {
      for (const text of ["{", "[]", "{}", `{"stmt":{"tabs":1}}`, `{"stmt":{"tabs":[]},"code":{"tabs":[]},"view":{"tabs":[]}}`]) {
        localStorage.setItem("k", text);
        expect(readDock("k")).toBeNull();
      }
      localStorage.setItem("k", `{"stmt":{"tabs":["a",3,"a"]},"code":{"tabs":["a","b"],"at":"a"},"view":{"tabs":[]}}`);
      expect(readDock("k")).toEqual({ stmt: { tabs: ["a"], at: null }, code: { tabs: ["b"], at: null }, view: { tabs: [], at: null } });
    });
  });
});
