import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { callOf, tidyFault, tidyRecording, tidyReplay, tidySpan } from "../../brand/src/watch-tidy.ts";
import { recordable, start } from "../../brand/src/watch.ts";

/** What of a page's own watching may leave it (packages/brand/src/watch-tidy.ts), and what the page sets up (watch.ts). */

const SITE = "https://learn.example.in";
const page = { app: "web", path: "/practice/demo/problems/two-sum", agent: "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0 Asha", origin: SITE };
const ours = { filename: `${SITE}/assets/LearnProblems-abc.js`, function: "solve", lineno: 1, colno: 2345, vars: { answer: "asha" } };

describe("a fault, as it leaves", () => {
  it("its kind, our places, the screen and the browser; not what it said, where, who or what came before", () => {
    const told = tidyFault(
      {
        event_id: "e1", platform: "javascript", level: "error", environment: "x", contexts: { trace: { trace_id: "t" }, device: { name: "Asha's phone" } }, transaction: "/practice/demo/u/asha",
        request: { url: `${SITE}/practice/demo/u/asha`, headers: { Referer: "asha" } }, user: { email: "asha@example.in" }, breadcrumbs: [{ message: "asha" }], extra: { a: "asha" }, tags: { replayId: "r1", who: "asha" },
        exception: { values: [{ type: "TypeError", value: "asha@example.in wrote 42", stacktrace: { frames: [{ filename: "chrome-extension://asha/x.js", lineno: 1 }, ours] } }] },
      },
      page,
    );
    expect(JSON.stringify(told)).not.toMatch(/asha/i);
    expect(told).toMatchObject({
      contexts: { trace: { trace_id: "t" } },
      tags: { app: "web", area: "practice/problems", browser: "Firefox 140", replayId: "r1" },
      exception: { values: [{ type: "TypeError", value: "", stacktrace: { frames: [{ filename: ours.filename, function: "solve", lineno: 1, colno: 2345, in_app: true }] } }] },
    });
  });

  it("an engine's own sentence stays; a fault with no place in our files is not ours to tell", () => {
    const fault = (value: string, frames: unknown[]) => tidyFault({ exception: { values: [{ type: "TypeError", value, stacktrace: { frames } }] } }, page);
    expect(fault("x is not a function", [ours])).toMatchObject({ exception: { values: [{ value: "x is not a function" }] } });
    for (const frames of [[], [{ filename: "https://other.example/assets/a.js" }], [{ filename: `${SITE}/practice/demo/u/asha` }]]) expect(fault("x is not a function", frames)).toBeNull();
    expect(tidyFault({ message: "asha" }, page)).toBeNull();
  });
});

describe("a span, as it leaves", () => {
  const span = (name: string, attributes: Record<string, unknown>) => tidySpan({ name, attributes }, page);

  it("a request by the screen it was for, an element by its kind alone", () => {
    expect(span("GET", { "sentry.op": "http.client", "http.request.method": "GET", "url.full": `${SITE}/api/practice/demo/u/asha?token=1`, "http.response.status_code": 200 })).toEqual({
      name: "GET /api/practice/u",
      attributes: { "sentry.op": "http.client", "http.request.method": "GET", "http.response.status_code": 200, app: "web", area: "practice/problems" },
    });
    const tap = span('button[aria-label="Asha Rao"]', { "sentry.op": "ui.interaction.click", "browser.web_vital.inp.value": 8, "browser.web_vital.lcp.element": "img.asha", "browser.web_vital.lcp.url": "asha.png" });
    expect(tap).toEqual({ name: "ui.interaction.click", attributes: { "sentry.op": "ui.interaction.click", "browser.web_vital.inp.value": 8, app: "web", area: "practice/problems" } });
    expect(span("/practice/demo/u/asha", { "sentry.op": "pageload", "url.full": `${SITE}/practice/demo/u/asha` }).name).toBe("/practice/u");
  });

  it("addresses: a screen's name, another site's host, never the rest", () => {
    expect([callOf("/api/practice/demo/problems/two-sum", SITE), callOf("https://x.supabase.co/asha.png", SITE), callOf("http://", SITE), callOf("/u/asha", SITE)]).toEqual(["/api/practice/problems", "x.supabase.co", "elsewhere", "/u"]);
  });
});

describe("a recording, as it leaves", () => {
  const node = {
    type: 0,
    childNodes: [
      { type: 2, tagName: "style", attributes: { _cssText: ".a{color:red}" }, childNodes: [{ type: 3, textContent: ".b{}", isStyle: true }] },
      { type: 5, textContent: "asha" },
      {
        type: 2, tagName: "a",
        attributes: { class: "name", href: `${SITE}/u/asha`, title: "Asha", "aria-label": "Asha", "data-user": "asha", id: "asha", style: "background:url(https://x/asha.png)", rel: "author asha" },
        childNodes: [{ type: 3, textContent: "Asha Rao" }],
      },
      { type: 2, tagName: "input", attributes: { type: "text", value: "asha", placeholder: "asha" }, childNodes: [] },
    ],
  };

  it("how the page looked, every word of it covered and no address or name in it", () => {
    const out = tidyRecording(
      [
        { type: 4, timestamp: 1, data: { href: `${SITE}/practice/demo/u/asha`, width: 390, height: 800 } },
        { type: 2, timestamp: 2, data: { node, initialOffset: { top: 0, left: 0 } } },
        { type: 3, timestamp: 3, data: { source: 0, texts: [{ id: 1, value: "asha" }, { id: 2, value: null }], attributes: [{ id: 1, attributes: { title: "asha", class: "on" } }], removes: [], adds: [{ parentId: 1, node: { type: 3, textContent: "asha" } }] } },
        { type: 3, timestamp: 4, data: { source: 5, text: "asha", isChecked: false, id: 3 } },
        { type: 3, timestamp: 5, data: { source: 1, positions: [{ x: 1, y: 2 }] } },
        { type: 3, timestamp: 6, data: { source: 11, payload: ["asha"] } },
        { type: 5, timestamp: 7, data: { tag: "breadcrumb", payload: { message: "asha" } } },
        { type: 5, timestamp: 8, data: { tag: "performanceSpan", payload: { description: "/u/asha" } } },
        { type: 5, timestamp: 9, data: { tag: "options", payload: { maskAllText: true } } },
        { type: 0, timestamp: 10, data: { asha: 1 } },
        "asha",
      ],
      SITE,
    );
    expect(JSON.stringify(out)).not.toMatch(/asha|rao/i);
    expect(out.map((event) => event["timestamp"])).toEqual([1, 2, 3, 4, 5, 9, 10]);
    expect(out[0]).toMatchObject({ data: { href: `${SITE}/practice/u`, width: 390 } });
    expect(out[1]).toMatchObject({ data: { node: { childNodes: [{ attributes: { _cssText: ".a{color:red}" }, childNodes: [{ textContent: ".b{}" }] }, { textContent: "" }, { attributes: { class: "name", style: "background:none" }, childNodes: [{ textContent: "**** ***" }] }, { attributes: { type: "text" } }] } } });
    expect(out[2]).toMatchObject({ data: { texts: [{ value: "****" }, { value: null }], attributes: [{ attributes: { class: "on" } }], adds: [{ node: { textContent: "****" } }] } });
  });

  it("beside it: the screen's name, and which fault it is of", () => {
    const told = tidyReplay({ type: "replay_event", replay_id: "r", error_ids: ["e"], urls: [`${SITE}/u/asha`], segment_names: ["/u/asha"], user: { id: "asha" }, request: { url: "asha" } }, page);
    expect(JSON.stringify(told)).not.toMatch(/asha/i);
    expect(told).toMatchObject({ replay_id: "r", error_ids: ["e"], urls: [`${SITE}/practice/problems`] });
  });

  it("is of Learn's pages alone: never a contest, an interview, a timed test or a person's page", () => {
    for (const yes of ["/practice/demo", "/practice/demo/home", "/practice/demo/problems/two-sum"]) expect(recordable(yes), yes).toBe(true);
    for (const no of ["/", "/console/", "/jobs/PKC-ABC.XYZ", "/my", "/practice/demo/contest/x/live", "/practice/demo/contests/x", "/practice/demo/interview", "/practice/demo/stage-tests/attempts/1", "/practice/demo/battles", "/practice/demo/pramaan", "/practice/demo/u/asha", "/practice/demo/account"]) expect(recordable(no), no).toBe(false);
  });
});

describe("a page watching itself", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("where the server has it off, or does not answer, nothing begins", async () => {
    for (const answer of [Response.json({ on: false, environment: "", traces: 0, replay: false }), new Response("", { status: 502 })]) {
      vi.stubGlobal("fetch", vi.fn(async () => answer));
      expect(await start("web")).toBeNull();
    }
  });

  it("a fault goes to our own server alone, without its words; what is no Error, and a sixth, does not", async () => {
    const sent: { url: string; body: string }[] = [];
    vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
      if (init?.method !== "POST") return Response.json({ on: true, environment: "staging.example.in", traces: 0, replay: false });
      sent.push({ url, body: typeof init.body === "string" ? init.body : new TextDecoder().decode(init.body as Uint8Array) });
      return new Response(null, { status: 204 });
    });
    const tell = (await start("web"))!;
    tell("asha@example.in");
    for (let i = 0; i < 8; i += 1) {
      const error = new TypeError(`asha@example.in wrote ${i}`);
      error.stack = `TypeError: asha@example.in wrote ${i}\n    at solve (${location.origin}/assets/LearnProblems-abc.js:1:${i + 1})`;
      tell(error);
    }
    await vi.waitFor(() => expect(sent).toHaveLength(5));
    expect(new Set(sent.map((one) => one.url.split("?")[0]))).toEqual(new Set(["/api/telemetry"]));
    expect(sent.map((one) => one.body).join("")).not.toMatch(/asha/);
    expect(sent[0]!.body).toContain("/assets/LearnProblems-abc.js");
    // The page never learns where it goes or by what key.
    expect(sent[0]!.body).not.toMatch(/ingest|sentry\.io/);
  });

  it("is loaded on no page where someone sits an exam, a contest or an interview", () => {
    const main = readFileSync(resolve(import.meta.dirname, "main.tsx"), "utf8");
    const at = main.indexOf('watchPage("web"');
    const guard = main.slice(main.lastIndexOf("if (", at), at);
    for (const part of ["practiceSite !== null", "!isContestPath(", "!handOffPending(", "!isPracticeContestPage("]) expect(guard).toContain(part);
  });
});
