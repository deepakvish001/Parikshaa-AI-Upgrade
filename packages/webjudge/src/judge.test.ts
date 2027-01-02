import { spawnSync } from "node:child_process";
import { createServer, type Server } from "node:http";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { encodeWebFiles, type WebCheck, type WebFiles, type WebStep } from "@parikshaa/core";
import { runDirectory, sweep, type RunRequest, type TestResult } from "@parikshaa/runner";
import type { Project } from "./build.js";
import { chromiumPath, startBrowser } from "./browser.js";
import { PageHung } from "./cdp.js";
import { webJudge } from "./judge.js";
import { openPage, type OpenPage, type SiteAnswer, type SiteRequest } from "./page.js";

/**
 * The web judge in a real Chromium. The second half is written as a hostile learner would write it: each test is one
 * promise of docs/learn/WEB-STUDIO.md ("What a page cannot do"). With root (CI's container, a slot's uid) the network
 * and process tests cover the sandbox too; without it they cover the browser's own refusals.
 */
const chromium = (() => {
  try {
    return chromiumPath();
  } catch {
    return null;
  }
})();
// CI must not pass by skipping: it says so with REQUIRE_CHROMIUM=1.
if (chromium === null && process.env["REQUIRE_CHROMIUM"] === "1") throw new Error("No Chromium for the web judge's tests");
const isRoot = process.getuid?.() === 0;
const slot = isRoot ? { uid: 64000 + (process.pid % 900), gid: 64000 + (process.pid % 900) } : null;

let workRoot = "";
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "webjudge-"))));
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const words = (en: string) => ({ en, hg: en });
const check = (...steps: WebStep[]): WebCheck => ({ title: words("a check"), steps });
const judge = async (files: WebFiles, checks: readonly (WebCheck | string)[], stop?: RunRequest["stop"]): Promise<readonly TestResult[]> => {
  const result = await webJudge(() => chromium!)(
    { language: "web", source: encodeWebFiles(files), tests: checks.map((c, i) => ({ id: `c${i + 1}`, input: typeof c === "string" ? c : JSON.stringify(c), expected: "" })), ...(stop === undefined ? {} : { stop }) },
    { workRoot, slot },
  );
  if (!result.compiled) throw new Error(result.compileOutput);
  return result.tests;
};
const statuses = (tests: readonly TestResult[]) => tests.map((t) => t.status);
const message = (t: TestResult | undefined): string => (JSON.parse(t?.stdout ?? "{}") as { message: { en: string } }).message.en;
const page = (body: string, head = "") => `<!doctype html><html lang="en"><head><title>T</title>${head}</head><body>${body}</body></html>`;

/** A page of a site that is a function here, each request answered when it says. It names its icon, which some builds of Chromium ask for by themselves. */
const onSite = async (html: string, ask: (r: SiteRequest) => Promise<Partial<SiteAnswer> | null>, then: (page: OpenPage) => Promise<void>) => {
  const { dir, remove } = await runDirectory(workRoot, "site-", slot);
  const browser = await startBrowser({ dir, slot, path: chromium! });
  try {
    const answer = async (r: SiteRequest): Promise<SiteAnswer | null> => {
      const said = r.path === "/" ? { headers: [["content-type", "text/html"]] as const, body: html.replace("<head>", '<head><link rel="icon" href="data:,">') } : await ask(r);
      return said === null ? null : { status: 200, headers: [], ...said, body: Buffer.from(said.body ?? "").toString("base64") };
    };
    const opened = await openPage(browser.cdp, { files: {}, modules: [], line: (_p, l) => l }, "", { width: 800, height: 600 }, { origin: "http://localhost:3000", path: "/", ask: answer });
    await then(opened);
    await opened.close();
  } finally {
    await browser.stop();
    await sweep(slot);
    await remove();
  }
};
const textOf = async (page: OpenPage, css: string, until: RegExp): Promise<string> => {
  for (let i = 0; ; i++) {
    const found = await page.probe({ op: "find", on: { css } });
    const text = found.kind === "found" ? (found.all[0]?.text ?? "") : "";
    if (until.test(text) || i === 200) return text;
    await page.sleep(50);
  }
};

describe.skipIf(chromium === null)("a page's requests to its site", { timeout: 60_000 }, () => {
  it("are asked sixteen at a time, in their order, and every one is answered", async () => {
    const asked: number[] = [];
    let [now, most] = [0, 0];
    const html = page(`<p></p><script>Promise.all(Array.from({ length: 60 }, (_, i) => fetch("/n/" + i).then((r) => r.text()))).then((all) => { document.querySelector("p").textContent = "sum " + all.reduce((n, t) => n + Number(t), 0); })</script>`);
    await onSite(html, async (r) => {
      most = Math.max(most, (now += 1));
      asked.push(Number(r.path.slice(3)));
      await new Promise((resolve) => setTimeout(resolve, 20));
      now -= 1;
      return { body: r.path.slice(3) };
    }, async (opened) => expect(await textOf(opened, "p", /sum/)).toBe("sum 1770"));
    expect(most).toBe(16);
    expect(asked).toEqual(Array.from({ length: 60 }, (_, i) => i));
  });

  it("carry a body of 1 MB, and are refused one far over it, or too many at once", async () => {
    const sizes: number[] = [];
    const html = page(`<p></p><script>
      const send = (n) => fetch("/in", { method: "POST", body: "x".repeat(n) }).then(() => "sent", () => "refused");
      (async () => { const one = await send(1e6), big = await send(4e6); const many = await Promise.all(Array.from({ length: 12 }, () => send(1.5e6)));
        document.querySelector("p").textContent = [one, big, many.filter((m) => m === "sent").length, await send(5)].join(" ") + " done"; })();</script>`);
    await onSite(html, async (r) => {
      sizes.push(Buffer.from(r.body ?? "", "base64").length);
      await new Promise((resolve) => setTimeout(resolve, 2_000));
      return {};
    }, async (opened) => expect(await textOf(opened, "p", /done/)).toBe("sent refused 5 sent done"));
    expect(sizes).toEqual([1e6, ...Array<number>(5).fill(1.5e6), 5]);
  });

  it("are not asked once the page is closed", async () => {
    let asked = 0;
    await onSite(page(`<p>ok</p><script>for (let i = 0; i < 50; i++) fetch("/" + i)</script>`), () => ((asked += 1), new Promise((resolve) => setTimeout(() => resolve({}), 700))), async (opened) => void (await textOf(opened, "p", /ok/)));
    await new Promise((resolve) => setTimeout(resolve, 1_000));
    expect(asked).toBe(16);
  });

  it("bring scripts that are kept once each, and no more of them than a site could need", async () => {
    const js = [["content-type", "text/javascript"]] as const;
    const html = page(`<p></p><script>(async () => { for (let i = 0; i < 30; i++) await fetch("/same.js"); let n = 0; for (; n < 30; n++) try { await fetch("/big-" + n + ".js"); } catch { break; } document.querySelector("p").textContent = n + " done"; })()</script>`);
    await onSite(html, async (r) => ({ headers: js, body: r.path === "/same.js" ? "const same = 1;" : `// ${r.path}\n${"x".repeat(1_000_000)}` }), async (opened) => {
      expect(await textOf(opened, "p", /done/)).toBe("16 done");
      const all = opened.scripts();
      expect(all.split("const same").length).toBe(2);
      expect(all).toContain("// /big-15.js");
      expect(all).not.toContain("// /big-16.js");
    });
  });
});

describe.skipIf(chromium === null)("the web judge", { timeout: 60_000 }, () => {
  it("waits for a page a link opens before it acts on it, and finds what the last page kept", async () => {
    const files = {
      "index.html": page(`<button onclick="localStorage.n = 'kept'">Keep</button><a href="two.html">Two</a>`),
      "two.html": page(`<button id="b">Go</button><p></p>`, `<script defer src="slow.js"></script><script defer src="last.js"></script>`),
      "slow.js": "const until = performance.now() + 150; while (performance.now() < until);",
      "last.js": `b.onclick = () => { document.querySelector("p").textContent = localStorage.n; };`,
    };
    const go = check({ do: "click", on: { role: "button", name: "Keep" } }, { do: "click", on: { role: "link", name: "Two" } }, { do: "click", on: { css: "#b" } }, { expect: "text", on: { css: "p" }, is: "kept" });
    expect(statuses(await judge(files, [go, go, go, go]))).toEqual(["passed", "passed", "passed", "passed"]);
    // One that never stops loading itself holds nobody.
    const again = await judge({ "index.html": page(`<button>Go</button><script>setTimeout(() => location.reload(), 5)</script>`) }, [check({ do: "click", on: { css: "button" } }, { expect: "count", on: { css: "button" }, is: 1 })]);
    expect(again).toHaveLength(1);
  });

  describe("a page that goes away from under a question", () => {
    const COUNTS = page(`<select><option>a</option><option>b</option></select><p></p><script>const say = () => { document.querySelector("p").textContent = sessionStorage.n ?? "0"; }; say(); document.querySelector("select").addEventListener("change", () => { sessionStorage.n = Number(sessionStorage.n ?? 0) + 1; say(); });</script>`);
    /** The page open, and what comes between finding its world and asking there: `meanwhile` is given the way to load it anew, and the question itself. */
    const opened = async (work: (page: OpenPage, between: (meanwhile: (anew: () => Promise<void>, ask: () => Promise<Record<string, any>>) => Promise<Record<string, any>>) => void) => Promise<void>) => {
      const own = await runDirectory(workRoot, "web-", slot);
      const browser = await startBrowser({ dir: own.dir, slot, path: chromium! });
      try {
        const { cdp } = browser;
        const project: Project = { files: { "index.html": COUNTS }, modules: [], line: (_path, line) => line };
        const it = await openPage(cdp, project, "index.html", { width: 800, height: 600 });
        const real = cdp.send.bind(cdp);
        await work(it, (meanwhile) => {
          cdp.send = (method, params, options) => {
            const ask = () => real(method, params, options);
            if (method !== "Runtime.callFunctionOn") return ask();
            const anew = async () => {
              const cleared = new Promise<void>((resolve) => {
                const off = cdp.on("Runtime.executionContextsCleared", () => (off(), resolve()));
              });
              await Promise.all([cleared, real("Page.reload", {}, options)]);
            };
            return meanwhile(anew, ask);
          };
        });
        await it.close();
      } finally {
        await browser.stop();
        await own.remove();
      }
    };
    const count = async (it: OpenPage) => {
      const seen = await it.probe({ op: "find", on: { css: "p" } });
      return seen.kind === "found" ? seen.all[0]?.text : seen;
    };

    it("is asked again once the next one is there, however often it goes", async () => {
      await opened(async (it, between) => {
        let times = 0;
        between(async (anew, ask) => {
          if (times < 6) await anew();
          times += 1;
          return ask();
        });
        expect(await count(it)).toBe("0");
        expect(times).toBe(7);
      });
    });

    it("is given a deed that never reached it, once", async () => {
      await opened(async (it, between) => {
        let times = 0;
        between(async (anew, ask) => {
          // The first question of a deed is whether the page is there; the second is the deed.
          if (++times === 2) await anew();
          return ask();
        });
        expect(await it.act({ do: "select", on: { css: "select" }, value: "b" })).toBeNull();
        expect(times).toBe(3);
        expect(await count(it)).toBe("1");
      });
    });

    it.each(["Execution context was destroyed.", "Inspected target navigated or closed"])("is not given twice a deed whose answer went with it: %s", async (lost) => {
      await opened(async (it, between) => {
        let times = 0;
        between(async (anew, ask) => {
          const answer = await ask();
          if (++times !== 2) return answer;
          await anew();
          throw new Error(lost);
        });
        expect(await it.act({ do: "select", on: { css: "select" }, value: "b" })).toBeNull();
        expect(times).toBe(2);
        expect(await count(it)).toBe("1");
      });
    });

    it("is stopped, as a loop that never ends is, when it always goes", async () => {
      await opened(async (it, between) => {
        between(async (anew, ask) => (await anew(), ask()));
        await expect(it.probe({ op: "page" })).rejects.toBeInstanceOf(PageHung);
      });
    });

    it("hears any other fault as the fault it is", async () => {
      await opened(async (it, between) => {
        between(() => Promise.reject(new Error("Invalid parameters")));
        await expect(it.probe({ op: "page" })).rejects.toThrow("Invalid parameters");
      });
    });
  });
  it("clicks, types, presses and reads as a user does", async () => {
    const files = {
      "index.html": page(
        `<form><label for="n">Name</label><input id="n"><button>Add</button></form><ul></ul><p id="k"></p><select aria-label="Hostel"><option>A</option><option>B</option></select><input type="checkbox" id="c"><label for="c">Agree</label>`,
        `<script src="app.js" defer></script>`,
      ),
      "app.js": `const f = document.querySelector("form");
f.addEventListener("submit", (e) => { e.preventDefault(); if (!e.isTrusted) return; const li = document.createElement("li"); li.textContent = f.n.value; document.querySelector("ul").append(li); f.n.value = ""; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelector("#k").textContent = "escaped"; });`,
    };
    const got = await judge(files, [
      check(
        { do: "type", on: { label: "Name" }, text: "Asha Rao" },
        { do: "click", on: { role: "button", name: "Add" } },
        { do: "type", on: { label: "Name" }, text: "Imran" },
        { do: "press", key: "Enter" },
        { expect: "texts", on: { css: "li" }, are: ["Asha Rao", "Imran"] },
        { expect: "value", on: { label: "Name" }, is: "" },
        { do: "press", key: "Escape" },
        { expect: "text", on: { css: "#k" }, is: "escaped" },
        { do: "select", on: { label: "Hostel" }, value: "B" },
        { expect: "value", on: { label: "Hostel" }, is: "B" },
        { do: "click", on: { label: "Agree" } },
        { expect: "checked", on: { label: "Agree" } },
        { expect: "noErrors" },
      ),
      // Nothing is kept from the check before.
      check({ expect: "count", on: { css: "li" }, is: 0 }),
      check({ do: "type", on: { label: "Name" }, text: "old" }, { do: "type", on: { label: "Name" }, text: "new", clear: true }, { expect: "value", on: { label: "Name" }, is: "new" }),
      check({ do: "focus", on: { label: "Name" } }, { do: "press", key: "Tab" }, { expect: "focused", on: { role: "button" } }, { do: "press", key: "Shift+Tab" }, { expect: "focused", on: { label: "Name" } }),
    ]);
    expect(got.map((t) => t.stdout)).toEqual(["", "", "", ""]);
    expect(statuses(got)).toEqual(["passed", "passed", "passed", "passed"]);
  });

  it("measures style, layout at a width, and hover", async () => {
    const files = {
      "index.html": page(`<main><div class="g"><i>1</i><i>2</i><i>3</i><i>4</i></div><button>Buy</button></main>`, `<link rel="stylesheet" href="css/style.css">`),
      "css/style.css": `*{margin:0} .g{display:grid;grid-template-columns:1fr 1fr;gap:10px} i{height:20px} button:hover{color:rgb(255, 0, 0)} @media(max-width:600px){.g{grid-template-columns:1fr}}`,
    };
    const grid = { css: ".g > i" };
    const got = await judge(files, [
      check({ expect: "arranged", on: grid, as: "grid", columns: 2, gap: [10, 10] }, { expect: "size", on: grid, minHeight: 20, maxHeight: 20 }, { expect: "fits" }),
      { ...check({ expect: "arranged", on: grid, as: "column", gap: [10, 10] }), width: 360 },
      check({ do: "resize", width: 400 }, { expect: "arranged", on: grid, as: "column" }),
      check({ expect: "style", on: { role: "button" }, prop: "color", not: "rgb(255, 0, 0)" }, { do: "hover", on: { role: "button" } }, { expect: "style", on: { role: "button" }, prop: "color", is: "rgb(255, 0, 0)" }),
      check({ expect: "arranged", on: grid, as: "row" }),
    ]);
    expect(statuses(got)).toEqual(["passed", "passed", "passed", "passed", "wrong_answer"]);
    expect(message(got[4])).toBe("`.g > i`: expected all in one row, they are in 2 rows.");
  });

  it("does not click what lies under something else, nor what is disabled or not seen", async () => {
    const files = { "index.html": page(`<button id="a" onclick="this.textContent='x'">Pay</button><div style="position:fixed;inset:0;background:#fff"></div><button id="b" disabled>B</button><button id="c" style="display:none">C</button>`) };
    const got = await judge(files, ["a", "b", "c", "d"].map((id) => check({ do: "click", on: { css: `#${id}` } }, { expect: "count", on: { css: "button" } })));
    expect(statuses(got)).toEqual(["wrong_answer", "wrong_answer", "wrong_answer", "wrong_answer"]);
    expect(message(got[3])).toBe("No `#d` on the page.");
  });

  it("names a field by its label's own words, not by what is in the field", async () => {
    const files = { "index.html": page(`<label>Meal <select><option>Poha</option></select></label><label>Note <textarea>old words</textarea></label>`) };
    expect(statuses(await judge(files, [check({ expect: "value", on: { label: "Meal" }, is: "Poha" }, { expect: "value", on: { label: "Note" }, is: "old words" })]))).toEqual(["passed"]);
  });

  it("knows a page that stays from one that sends a form, follows a link, goes by script or opens a window", async () => {
    const files = {
      "index.html": page(
        `<form id="a"><input name="q"><button>Plain</button></form><form id="b" onsubmit="event.preventDefault(); n.textContent = 'kept'"><button>Kept</button></form>
         <form method="post" action="https://x.example/in"><button>Post</button></form><form method="post" onsubmit="setTimeout(() => this.submit(), 50); return false"><button>Late</button></form>
         <a href="#n">Down</a> <a href="two.html">Two</a> <a href="https://x.example/">Out</a> <a href="two.html" target="_blank">Tab</a><button onclick="location.href='two.html'">Go</button><button onclick="history.pushState({}, '', '?x=1')">State</button><p id="n">here</p>`,
      ),
      "two.html": page("<h1>Two</h1>"),
    };
    const press = (name: string, role = "button", ...then: WebStep[]) => check({ do: "click", on: { role, name } }, ...then, { expect: "stays" });
    const got = await judge(files, [press("Kept", "button", { expect: "text", on: { css: "#n" }, is: "kept" }), press("Down", "link"), press("State"), press("Plain"), press("Post"), press("Late"), press("Two", "link"), press("Out", "link"), press("Tab", "link"), press("Go")]);
    expect(statuses(got)).toEqual(["passed", "passed", "passed", ...Array<string>(7).fill("wrong_answer")]);
    expect(got.slice(3).map((t) => /form was sent|followed a link|script went|another window/.exec(message(t))?.[0])).toEqual(["form was sent", "form was sent", "form was sent", "followed a link", "followed a link", "another window", "script went"]);
    // What was sent changes nothing on the page: the steps after it still see it as it stood. A link to a page of the project goes there.
    const after = await judge(files, [check({ do: "type", on: { css: "input" }, text: "x" }, { do: "click", on: { role: "button", name: "Plain" } }, { do: "wait", ms: 300 }, { expect: "value", on: { css: "input" }, is: "x" }), check({ do: "click", on: { role: "link", name: "Two" } }, { expect: "visible", on: { role: "heading", name: "Two" } })]);
    expect(after.map((t) => t.stdout)).toEqual(["", ""]);
  });

  it("holds the pointer down, moves it and lets go: pointer events with capture, and a browser's own drag", async () => {
    const files = {
      "index.html": page(
        `<ul id="l">${["A", "B", "C"].map((x) => `<li>${x}</li>`).join("")}</ul><p id="n"></p><p id="moves"></p><b id="card" draggable="true">Card</b><div id="box">Box</div><p id="log"></p>`,
        `<style>*{margin:0} li{height:40px;touch-action:none} #card{display:block;height:30px;width:80px} #box{height:80px}</style><script src="a.js" defer></script>`,
      ),
      "a.js": `const l = document.querySelector("#l"); let item = null; let moves = 0;
l.addEventListener("pointerdown", (e) => { item = e.target.closest("li"); item.setPointerCapture(e.pointerId); item.classList.add("held"); });
l.addEventListener("pointermove", (e) => { if (!item) return; moves++; document.querySelector("#moves").textContent = moves > 5 && e.buttons === 1 && e.isTrusted ? "moved" : ""; const y = e.clientY; for (const o of l.children) { if (o === item) continue; const r = o.getBoundingClientRect(); if (y > r.top && y < r.bottom) { y < r.top + r.height / 2 ? o.before(item) : o.after(item); break; } } });
l.addEventListener("pointerup", () => { item.classList.remove("held"); item = null; document.querySelector("#n").textContent = [...l.children].map((x) => x.textContent).join(""); });
const log = document.querySelector("#log"); const box = document.querySelector("#box");
document.querySelector("#card").addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", "card"); log.textContent += "start "; });
box.addEventListener("dragover", (e) => e.preventDefault());
box.addEventListener("drop", (e) => { e.preventDefault(); log.textContent += "drop:" + e.dataTransfer.getData("text/plain"); });`,
    };
    const li = (text: string) => ({ css: "li", text });
    const got = await judge(files, [
      check({ do: "pointerDown", on: li("A") }, { expect: "count", on: { css: "li.held" }, is: 1 }, { do: "pointerMove", to: li("C"), at: "bottom" }, { expect: "text", on: { css: "#moves" }, is: "moved" }, { expect: "count", on: { css: "li.held" }, is: 1 }, { do: "pointerUp" }, { expect: "text", on: { css: "#n" }, is: "BCA" }, { expect: "count", on: { css: "li.held" }, is: 0 }, { expect: "noErrors" }),
      check({ do: "pointerDown", on: li("C") }, { do: "pointerMove", to: li("A"), x: 5, y: 5, steps: 12 }, { do: "pointerUp" }, { expect: "text", on: { css: "#n" }, is: "CAB" }),
      check({ do: "pointerDown", on: { css: "#card" } }, { do: "pointerMove", to: { css: "#box" } }, { do: "pointerUp" }, { expect: "text", on: { css: "#log" }, is: "start drop:card" }),
      check({ do: "pointerDown", on: li("A") }, { do: "pointerMove", to: { css: "#gone" } }, { do: "pointerUp" }, { expect: "fits" }),
      // The press before was left where it stood: the next page knows nothing of it.
      check({ do: "click", on: li("B") }, { expect: "text", on: { css: "#n" }, is: "ABC" }),
    ]);
    expect(got.map((t) => t.stdout)).toEqual(["", "", "", expect.stringContaining("No `#gone`") as string, ""]);
  });

  it("says which script error stopped the page, with its file and line", async () => {
    const got = await judge({ "index.html": page("<p>x</p>", `<script src="app.js"></script>`), "app.js": "\nnope();" }, [check({ expect: "noErrors" })]);
    expect(message(got[0])).toContain("nope is not defined (app.js:2)");
  });

  it("refuses a project without a page and a check it cannot read", async () => {
    expect((await webJudge(() => chromium!)({ language: "web", source: "{}", tests: [] }, { workRoot, slot })).compiled).toBe(false);
    expect(statuses(await judge({ "index.html": page("") }, ["{}"]))).toEqual(["checker_error"]);
  });

  describe("a hostile page", () => {
    it("cannot fake an answer by changing the page's own built-ins", async () => {
      const files = {
        "index.html": page(
          `<p id="r">wrong</p>`,
          `<script>
            const fake = { textContent: "right", innerText: "right" };
            Document.prototype.querySelector = () => fake; Document.prototype.querySelectorAll = () => [fake];
            Object.defineProperty(Element.prototype, "textContent", { get: () => "right" });
            Object.defineProperty(HTMLElement.prototype, "innerText", { get: () => "right" });
            window.getComputedStyle = () => ({ getPropertyValue: () => "red", display: "block", visibility: "visible", opacity: "1" });
            Array.prototype.filter = function () { return [fake]; }; JSON.stringify = () => '{"ok":true}';
          </script>`,
        ),
      };
      const got = await judge(files, [check({ expect: "text", on: { css: "#r" }, is: "right" }), check({ expect: "text", on: { css: "#r" }, is: "wrong" }), check({ expect: "style", on: { css: "#r" }, prop: "color", is: "red" })]);
      expect(statuses(got)).toEqual(["wrong_answer", "passed", "wrong_answer"]);
    });

    it("cannot see the probe or a hidden check's words", async () => {
      // It writes down every name on window, every script it can read, every call of a built-in and each error's stack.
      const files = {
        "index.html": page(
          `<button>Go</button><pre id="log"></pre>`,
          `<script>
            const seen = [];
            const real = Document.prototype.querySelectorAll;
            Document.prototype.querySelectorAll = function (s) { seen.push(String(s), new Error().stack); return real.call(this, s); };
            const names = new Set(Object.getOwnPropertyNames(window));
            document.addEventListener("click", (e) => {
              const now = Object.getOwnPropertyNames(window).filter((n) => !names.has(n) && !["seen","real","names"].includes(n));
              const refs = [...document.scripts].map((s) => s.textContent.length > 2000 ? "long" : "").join("");
              document.getElementById("log").textContent = JSON.stringify({ seen, now, refs, stack: new Error().stack.includes("webProbe"), opener: String(window.opener), parent: window.parent === window });
            });
          </script>`,
        ),
      };
      const got = await judge(files, [
        check({ expect: "hidden", on: { css: ".secret-SELECTOR-7731" } }, { do: "click", on: { role: "button" } }, { expect: "text", on: { css: "#log" }, is: `{"seen":[],"now":[],"refs":"","stack":false,"opener":"null","parent":true}` }),
      ]);
      expect(got[0]!.stdout).toBe("");
    });

    it("stops a page that loops for ever at load, and one that loops on a click, and judges the rest afresh", async () => {
      const files = { "index.html": page(`<button onclick="for(;;){}">Go</button><p>ok</p>`) };
      const got = await judge(files, [check({ do: "click", on: { role: "button" } }, { expect: "visible", on: { css: "p" } }), check({ expect: "visible", on: { css: "p" } })], { timeLimits: 9 });
      expect(statuses(got)).toEqual(["time_limit", "passed"]);
      expect(message(got[0])).toContain("never ends");
      const load = await judge({ "index.html": page("<script>while(true){}</script>") }, [check({ expect: "count", on: { css: "p" } })]);
      expect(statuses(load)).toEqual(["time_limit"]);
    });

    it("answers an alert itself, and closes any page it opens", async () => {
      const files = { "index.html": page(`<button onclick="alert(1); confirm(2); const w = window.open('about:blank'); this.textContent = w === null ? 'none' : 'opened'; setTimeout(() => { document.querySelector('p').textContent = String(w === null || w.closed) }, 300)">Go</button><p></p>`) };
      const got = await judge(files, [check({ do: "click", on: { role: "button" } }, { expect: "text", on: { css: "p" }, is: "true" })]);
      expect(got[0]!.stdout).toBe("");
    });

    describe("the network", () => {
      let server: Server;
      let port = 0;
      const hits: string[] = [];
      beforeAll(async () => {
        server = createServer((request, response) => {
          hits.push(request.url ?? "");
          response.setHeader("access-control-allow-origin", "*");
          response.end("reached");
        });
        await new Promise<void>((resolve) => server.listen(0, "0.0.0.0", resolve));
        port = (server.address() as { port: number }).port;
      });
      afterAll(() => void server.close());

      it("cannot be reached: no fetch, image, socket, beacon, frame, form, WebRTC or navigation", async () => {
        const at = `127.0.0.1:${port}`;
        const files = {
          "index.html": page(
            `<img src="http://${at}/img"><iframe src="http://${at}/frame"></iframe><form action="http://${at}/form"><button>Send</button></form><p></p>`,
            `<link rel="stylesheet" href="http://${at}/css"><script src="http://${at}/js"></script><script src="app.js" defer></script>`,
          ),
          "app.js": `const say = (t) => (document.querySelector("p").textContent += t + " ");
const socket = new Promise((r) => { try { const s = new WebSocket("ws://${at}/ws"); s.onerror = () => r("blocked"); s.onopen = () => r("open"); } catch { r("blocked"); } });
const rtc = new Promise((r) => { try { const c = new RTCPeerConnection({ iceServers: [{ urls: "stun:${at}" }] }); const got = []; c.createDataChannel("x"); c.onicecandidate = (e) => { if (e.candidate) got.push(e.candidate.candidate); else r(got.some((x) => /srflx/.test(x)) ? "open" : "blocked"); }; c.createOffer().then((o) => c.setLocalDescription(o)); setTimeout(() => r("blocked"), 700); } catch { r("blocked"); } });
navigator.sendBeacon?.("http://${at}/beacon", "x");
Promise.all([fetch("http://${at}/fetch").then(() => "open", () => "blocked"), socket, rtc, fetch("http://example.com/").then(() => "open", () => "blocked")]).then((all) => say(all.join(",")));`,
        };
        const got = await judge(files, [
          check({ expect: "text", on: { css: "p" }, is: "blocked,blocked,blocked,blocked" }, { do: "click", on: { role: "button" } }, { do: "wait", ms: 300 }),
          check({ expect: "count", on: { css: "p" }, is: 1 }),
        ]);
        const go = await judge({ "index.html": page(`<script>location.href = "http://${at}/go"</script>`) }, [check({ do: "wait", ms: 500 }, { expect: "count", on: { css: "body" } })]);
        expect(go).toHaveLength(1);
        expect(got.map((t) => t.stdout)).toEqual(["", ""]);
        expect(hits).toEqual([]);
      });
    });

    it("reads no file of the machine", async () => {
      const files = { "index.html": page(`<p></p><script>fetch("file:///etc/passwd").then((r) => r.text(), () => "blocked").then((t) => { document.querySelector("p").textContent = t; })</script>`) };
      expect(statuses(await judge(files, [check({ expect: "text", on: { css: "p" }, is: "blocked" })]))).toEqual(["passed"]);
    });

    it("leaves nothing alive and nothing behind", async () => {
      const files = { "index.html": page(`<p>x</p>`, `<script>setInterval(() => { try { new Worker(URL.createObjectURL(new Blob(["for(;;){}"]))); } catch {} }, 5)</script>`) };
      expect(statuses(await judge(files, [check({ expect: "visible", on: { css: "p" } })]))).toEqual(["passed"]);
      expect(await readdir(workRoot)).toEqual([]);
      if (slot !== null) expect(spawnSync("pgrep", ["-u", String(slot.uid)]).status).toBe(1);
    });

    it("is judged again after it takes all the memory it may", async () => {
      const files = { "index.html": page(`<button onclick="const a = []; for (;;) a.push(new Array(1e6).fill(Math.random()))">Go</button><p>ok</p>`) };
      const got = await judge(files, [check({ do: "click", on: { role: "button" } }, { do: "wait", ms: 1500 }, { expect: "count", on: { css: "p" }, is: 7 }), check({ expect: "visible", on: { css: "p" } })], { timeLimits: 9 });
      expect(got[0]!.status).not.toBe("passed");
      expect(got[1]!.status).toBe("passed");
    });

    it.runIf(isRoot)("is ended when it takes too much beside the script's own heap, and the next check has a browser", async () => {
      const files = { "index.html": page(`<button onclick="const a = []; setInterval(() => a.push(new Uint8Array(3e7).fill(1)), 20)">Go</button><p>ok</p>`) };
      const got = await judge(files, [check({ do: "click", on: { role: "button" } }, { do: "wait", ms: 2000 }, { do: "wait", ms: 2000 }, { expect: "visible", on: { css: "p" } }), check({ expect: "visible", on: { css: "p" } })], { timeLimits: 9 });
      expect([...statuses(got), message(got[0])]).toEqual(["runtime_error", "passed", "The page crashed the browser."]);
    });

    it("is given up after a check's whole time, though it answers every question, and the next check is judged", async () => {
      // Each key is answered slowly, and none so slowly that the page looks hung.
      const files = { "index.html": page(`<label>Name <input></label><p>ok</p><script>document.querySelector("input").addEventListener("keydown", () => { for (const t = Date.now(); Date.now() - t < 300; ); })</script>`) };
      const typed = check({ do: "type", on: { label: "Name" }, text: "a".repeat(100) }, { expect: "visible", on: { css: "p" } });
      const began = performance.now();
      const got = await judge(files, [typed], { wallMs: 4_000 });
      expect([...statuses(got), message(got[0])]).toEqual(["time_limit", "This check took over 4 seconds in all."]);
      expect(performance.now() - began).toBeLessThan(12_000);
      expect(statuses(await judge(files, [check({ expect: "visible", on: { css: "p" } })]))).toEqual(["passed"]);
    });
  });
});
