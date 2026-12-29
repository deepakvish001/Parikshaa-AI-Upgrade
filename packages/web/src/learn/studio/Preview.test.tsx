import { describe, expect, it } from "vitest";
import type { WebSetup } from "@parikshaa/core/web";
import { pageAt } from "./Preview.tsx";
import { SETUP } from "./fixture.ts";
import { stackOf } from "./stack.ts";
import { usualDock } from "./Studio.tsx";

describe("an address of the project", () => {
  const files = { "index.html": "", "about.html": "", "pages/two.html": "", "app.js": "" };
  const at = (address: string) => {
    const to = pageAt(address, "index.html", files);
    return to === null ? null : `${to.path}${to.arrive!.at}`;
  };
  it("is one of its pages, with the end of the address", () => {
    expect(["/", "", "about.html", "/about.html?x=1#a", " /pages/two.html ", "/?q=1"].map(at)).toEqual(["index.html", "index.html", "about.html", "about.html?x=1#a", "pages/two.html", "index.html?q=1"]);
  });
  it("is nothing else", () => {
    expect(["/gone.html", "/app.js", "https://x.example/", "//about.html"].map(at)).toEqual([null, null, null, null]);
  });
});

describe("what a project is written in", () => {
  const of = (paths: readonly string[], more: Partial<WebSetup> = {}) => stackOf({ entry: paths[0]!, allowNew: false, files: paths.map((path) => ({ path, content: "" })), ...more });
  it("goes by its files and packages", () => {
    expect(of(["index.html", "main.tsx", "a.ts"])).toBe("React and TypeScript");
    expect(of(["index.html", "main.jsx"])).toBe("React");
    expect(of(["index.html", "main.ts"])).toBe("TypeScript");
    expect(of(["index.html", "app.js"])).toBe("HTML, CSS and JavaScript");
    expect(of(["index.html", "style.css"])).toBe("HTML and CSS");
    expect(of(["server.js"], { runs: "server", packages: ["express", "mongodb"] })).toBe("Express and MongoDB");
    expect(of(["main.js"], { runs: "program" })).toBe("Node.js");
    expect(of(["app/page.tsx"], { runs: "next" })).toBe("Next.js");
  });
});

describe("the layout a problem opens with", () => {
  it("has the files to change first, and few to read", () => {
    const read = ["a.css", "b.css", "c.css", "d.css"].map((path) => ({ path, content: "", readOnly: true }));
    expect(usualDock({ ...SETUP, files: [...read, { path: "app.js", content: "" }] }).code).toEqual({ tabs: ["files", "file:app.js", "file:a.css", "file:b.css", "file:c.css"], at: "file:app.js" });
  });
  it("has no browser for what is no page", () => {
    expect(usualDock({ ...SETUP, runs: "server" }).view.tabs).toEqual(["requests", "tests"]);
    expect(usualDock({ ...SETUP, runs: "next" }).view.tabs).toEqual(["site", "tests"]);
  });
});
