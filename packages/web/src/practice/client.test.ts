import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PracticeClient } from "./client.ts";

/**
 * The practice client's reading options as query strings: `embeds=1` (plan P20a/P25a) only on the problem and lesson
 * reads, only when asked, after the language; nothing for a caller that does not ask.
 */

let urls: string[];

beforeEach(() => {
  urls = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string) => {
      urls.push(input);
      return new Response(JSON.stringify({ problems: [], tracks: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("reading a problem or a lesson", () => {
  const client = new PracticeClient("demo", null);

  it("asks for the markers with embeds=1, after the contest and the language", async () => {
    await client.problem("two-sum", undefined, { embeds: true });
    await client.problem("two-sum", "weekly-13", { textLang: "hi-Latn", embeds: true });
    await client.lesson("stack-lifo", { embeds: true });
    await client.lesson("stack-lifo", { textLang: "en", embeds: true });
    expect(urls).toEqual([
      "/api/practice/demo/problems/two-sum?embeds=1",
      "/api/practice/demo/problems/two-sum?contest=weekly-13&textLang=hi-Latn&embeds=1",
      "/api/practice/demo/lessons/stack-lifo?embeds=1",
      "/api/practice/demo/lessons/stack-lifo?textLang=en&embeds=1",
    ]);
  });

  it("asks for nothing more when the caller does not ask, or says no", async () => {
    await client.problem("two-sum");
    await client.problem("two-sum", undefined, { textLang: "en", embeds: false });
    await client.lesson("stack-lifo");
    await client.lesson("stack-lifo", { textLang: "hi-Latn" });
    expect(urls).toEqual([
      "/api/practice/demo/problems/two-sum",
      "/api/practice/demo/problems/two-sum?textLang=en",
      "/api/practice/demo/lessons/stack-lifo",
      "/api/practice/demo/lessons/stack-lifo?textLang=hi-Latn",
    ]);
  });

  it("sends no embeds on a list, whatever the options say", async () => {
    await client.problems({ embeds: true });
    await client.tracks({ textLang: "en", embeds: true });
    expect(urls).toEqual(["/api/practice/demo/problems", "/api/practice/demo/tracks?textLang=en"]);
  });
});

describe("a refused call", () => {
  const client = new PracticeClient("demo", null);
  const answers = (init: ResponseInit, body = "<!doctype html>") => vi.stubGlobal("fetch", vi.fn(async () => new Response(body, init)));

  it("is the host's check of the browser when the header says so: a code of its own, and words that say to reload", async () => {
    answers({ status: 403, headers: { "x-vercel-mitigated": "challenge" } });
    const check = { status: 403, code: "security_check", detail: { message: "A quick security check is needed. Reload the page to go on." } };
    await expect(client.home()).rejects.toMatchObject(check);
    await expect(client.myLabPdf("c1")).rejects.toMatchObject(check);
  });

  it("is the API's own refusal otherwise", async () => {
    answers({ status: 403 });
    await expect(client.home()).rejects.toMatchObject({ status: 403, code: "request_failed" });
    answers({ status: 403 }, JSON.stringify({ error: "off" }));
    await expect(client.home()).rejects.toMatchObject({ status: 403, code: "off" });
  });
});
