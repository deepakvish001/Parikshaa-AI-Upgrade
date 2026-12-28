import { describe, expect, it } from "vitest";
import { buildPage, projectPath } from "./build.ts";

const at = { id: "load1", to: "https://learn.example", entry: "index.html" };
const page = (files: Record<string, string>) => {
  const made = buildPage(files, at);
  const names = Object.keys(files);
  /** The page and an asset as they read once a token is its file's name again. */
  const named = (text: string) => names.reduce((t, n, i) => t.split(`parikshaa-load1-${i}-`).join(`[${n}]`), text);
  const own = /^[\s\S]*?document\.currentScript\.remove\(\);<\/script>/;
  return { ...made, raw: made.html, page: named(made.html.replace(/<script type="importmap">[\s\S]*?document\.currentScript\.remove\(\);<\/script>/, "")), own, asset: (n: string) => named(made.assets.find((a) => a.token === `parikshaa-load1-${names.indexOf(n)}-`)?.text ?? "") };
};

describe("projectPath", () => {
  const files = { "index.html": "", "css/a.css": "", "pics/x.svg": "", "a.js": "" };
  it.each([
    ["index.html", "a.js", "a.js"],
    ["index.html", "./css/a.css?v=2#x", "css/a.css"],
    ["css/a.css", "../pics/x.svg", "pics/x.svg"],
    ["css/a.css", "/a.js", "a.js"],
    ["index.html", "missing.js", null],
    ["index.html", "https://cdn.example/a.js", null],
    ["index.html", "//cdn.example/a.js", null],
    ["index.html", "data:text/css,a", null],
    ["index.html", "#top", null],
    ["index.html", "constructor", null],
  ])("from %s, %s is %s", (from, ref, to) => expect(projectPath(from, ref, files)).toBe(to));
});

describe("buildPage", () => {
  it("puts each file in its reference's place and keeps the rest of the tag", () => {
    const made = page({
      "index.html": `<!doctype html><html><head><link href='css/a.css' rel=stylesheet><script defer src="a.js" async></script><script type=module src=m.js></script></head><body><img alt="x" src=p.svg><img src="https://x.example/p.png"><!-- <img src="p.svg"> --><a href="a.js">a</a></body></html>`,
      "css/a.css": `@import "b.css"; h1 { background: url(../p.svg) } h2 { background: url("data:x") }`,
      "css/b.css": "p { color: red }",
      "a.js": "let n = 1;",
      "m.js": `import { two } from "./a.js";`,
      "p.svg": "<svg/>",
    });
    expect(made.page).toContain(`<link href="[css/a.css]" rel=stylesheet><script defer src="[a.js]" async></script><script type=module src="[m.js]"></script>`);
    expect(made.page).toContain(`<img alt="x" src="[p.svg]"><img src="https://x.example/p.png"><!-- <img src="p.svg"> --><a href="a.js">a</a>`);
    expect(made.asset("css/a.css")).toContain(`@import "[css/b.css]"; h1 { background: url("[p.svg]") } h2 { background: url("data:x") }`);
    expect(made.asset("m.js")).toBe(`import { two } from "#project/a.js";\n//# sourceURL=m.js`);
    expect(made.raw).toContain(`"#project/a.js":"parikshaa-load1-3-"`);
    // A sheet comes after the one it imports: its blob holds that one's address.
    const order = made.assets.map((a) => a.token);
    expect(order.indexOf("parikshaa-load1-2-")).toBeLessThan(order.indexOf("parikshaa-load1-1-"));
    expect(made.assets.map((a) => a.type)).not.toContain("text/html");
  });

  it("puts each picture of a srcset in its place, with its width or density as written", () => {
    const of = (set: string) => /srcset="([^"]*)"/.exec(page({ "index.html": `<!doctype html><picture><source media="(min-width: 600px)" srcset="${set}"><img src="a.svg" alt="x"></picture>`, "a.svg": "<svg/>", "pics/b.svg": "<svg/>" }).page)![1];
    expect(of("a.svg")).toBe("[a.svg]");
    expect(of("a.svg 480w, pics/b.svg 960w")).toBe("[a.svg] 480w, [pics/b.svg] 960w");
    expect(of("a.svg 1x,pics/b.svg 2x")).toBe("[a.svg] 1x,[pics/b.svg] 2x");
    expect(of("a.svg, ./pics/b.svg?v=1 2x, https://x.example/c.png 3x, gone.svg 4x")).toBe("[a.svg], [pics/b.svg] 2x, https://x.example/c.png 3x, gone.svg 4x");
    expect(of("data:image/svg+xml,a.svg 1x")).toBe("data:image/svg+xml,a.svg 1x");
    const img = page({ "index.html": `<img srcset='a.svg 2x' src="a.svg" alt="">`, "a.svg": "<svg/>" });
    expect(img.page).toContain(`<img srcset="[a.svg] 2x" src="[a.svg]" alt="">`);
  });

  it("lets a sheet's :user-invalid and :user-valid see the shim's mark, no stronger than they were written", () => {
    const made = page({ "index.html": `<!doctype html><style>input:user-valid{color:green}</style>`, "s.css": "input:user-invalid::before, :not(:user-invalid) {} .user-invalid {} :user-invalid-x {}" });
    expect(made.page).toContain("input:is(:user-valid,:where([data-parikshaa-used]):valid){color:green}");
    expect(made.asset("s.css")).toContain("input:is(:user-invalid,:where([data-parikshaa-used]):invalid)::before, :not(:is(:user-invalid,:where([data-parikshaa-used]):invalid)) {} .user-invalid {} :user-invalid-x {}");
  });

  it("guards scripts in the page, names the line they start on, and leaves data as it is", () => {
    const made = page({ "index.html": `<!doctype html>\n<body>\n<script>\nwhile (x) {}\n</script>\n<script type="application/json">{"while": 1}</script>\n<script>const tag = "<img src='p.svg'>";</script>`, "p.svg": "<svg/>" });
    expect(made.page).toContain("while (x) {__parikshaaTurn();}");
    expect(made.page).toContain("//# sourceURL=index.html@3");
    expect(made.page).toContain(`{"while": 1}`);
    expect(made.page).toContain(`const tag = "<img src='p.svg'>"`);
  });

  it.each([
    ["<!doctype html><html lang=en><head><title>x</title></head>", "<!doctype html><html lang=en><head>"],
    ["<!doctype html>\n<h1>x</h1>", "<!doctype html>"],
    ["<h1>x</h1>", ""],
  ])("puts its own script first, and lets no text of the learner's end it: %s", (html, before) => {
    const made = buildPage({ "index.html": html, "a.js": "</script><b>" }, at);
    expect(made.html.startsWith(`${before}<script type="importmap">`)).toBe(true);
    // The import map and the shim: two script elements, whatever the shim's and the probe's source hold.
    expect(made.html.slice(0, made.html.length - (html.length - before.length)).match(/<\/script/gi)).toHaveLength(2);
  });

  it("does not loop on sheets that import each other", () => {
    expect(buildPage({ "index.html": "", "a.css": '@import "b.css";', "b.css": '@import "a.css";' }, at).assets).toHaveLength(2);
  });
});

describe("a project the compiler has built", () => {
  const files = {
    "index.html": `<!doctype html><html><head></head><body><script type="module" src="app.tsx"></script></body></html>`,
    // As compile.ts writes them: every relative import from the page's root, whole name and all.
    "app.tsx": `import { jsx } from "react/jsx-runtime";\nimport { a } from "./lib/a.ts";\nfor (;;) a(jsx);`,
    "lib/a.ts": `import { b } from "../b.jsx";\nimport { c } from "../lib/c.ts";\nexport const a = b + c;`,
    "lib/c.ts": "export const c = 1;",
    "b.jsx": "export const b = 1;",
  };
  const made = buildPage(files, at, [["#react", "export const React = {};"], ["react/jsx-runtime", `import { Jsx } from "#react";`]]);
  const map = JSON.parse(/<script type="importmap">(.*?)<\/script>/.exec(made.html)![1]!) as { imports: Record<string, string> };

  it("names each script by the learner's file, guarded, and finds an import from any folder", () => {
    const app = made.assets.find((a) => a.text.endsWith("//# sourceURL=app.tsx"))!;
    expect(app.type).toBe("text/javascript");
    expect(app.text).toContain(`from "#project/lib/a.ts"`);
    expect(app.text).toContain("__parikshaaTurn()");
    const nested = made.assets.find((a) => a.text.endsWith("//# sourceURL=lib/a.ts"))!.text;
    expect(nested).toContain(`from "#project/b.jsx"`);
    expect(nested).toContain(`from "#project/lib/c.ts"`);
    expect(made.html).toContain(`src="${map.imports["#project/app.tsx"]}"`);
  });

  it("has our React by its names, untouched, and never as a file of the project", () => {
    const kit = made.assets.slice(0, 2);
    expect(kit.map((a) => a.text)).toEqual(["export const React = {};", `import { Jsx } from "#react";`]);
    expect([map.imports["#react"], map.imports["react/jsx-runtime"]]).toEqual(kit.map((a) => a.token));
    expect(made.html).toContain(`"kit":["${kit[0]!.token}","${kit[1]!.token}"]`);
  });
});
