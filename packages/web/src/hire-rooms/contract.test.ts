import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { HireClient } from "../hire/client.ts";
import { roomsOf } from "./client.ts";
import { AI_ROOM, asked, BRIEFING, INTERVIEW, LIVE, LOG, OFFER, PROBLEMS, RUN } from "./testing.tsx";

/**
 * The rooms' client against the server's own description of itself (docs/openapi.json), as ../hire/contract.test.ts
 * holds the portal's: every route called is there, takes what is sent, and answers in the shapes the tests use.
 */

interface Schema {
  readonly $ref?: string;
  readonly type?: string | readonly string[];
  readonly enum?: readonly unknown[];
  readonly const?: unknown;
  readonly anyOf?: readonly Schema[];
  readonly properties?: Readonly<Record<string, Schema>>;
  readonly required?: readonly string[];
  readonly items?: Schema;
}
type Content = { readonly content?: Record<string, { readonly schema: Schema }> };
type Operation = { readonly requestBody?: Content; readonly responses: Record<string, Content> };
const doc = JSON.parse(readFileSync(resolve(process.cwd(), "../../docs/openapi.json"), "utf8")) as { paths: Record<string, Record<string, Operation>> };

function wrong(given: Schema, value: unknown, at = "$"): string[] {
  let s = given;
  while (s.$ref !== undefined) s = s.$ref.slice(2).split("/").reduce((o: unknown, k) => (o as Record<string, unknown>)[k], doc) as Schema;
  if (s.anyOf !== undefined) {
    const tried = s.anyOf.map((one) => wrong(one, value, at));
    return tried.some((t) => t.length === 0) ? [] : tried[0]!;
  }
  if (s.const !== undefined) return value === s.const ? [] : [`${at}: not ${String(s.const)}`];
  if (s.enum !== undefined && !s.enum.includes(value)) return [`${at}: ${String(value)}`];
  const kind = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  const kinds = s.type === undefined ? [] : [s.type].flat();
  if (kinds.length > 0 && !kinds.includes(kind) && !(kinds.includes("integer") && Number.isInteger(value))) return [`${at}: ${kind}, not ${kinds.join("/")}`];
  if (Array.isArray(value)) return value.flatMap((v, i) => (s.items === undefined ? [] : wrong(s.items, v, `${at}[${i}]`)));
  if (kind !== "object" || s.properties === undefined) return [];
  const own = Object.entries(value as object).filter(([, v]) => v !== undefined);
  return [
    ...(s.required ?? []).filter((k) => !own.some(([name]) => name === k)).map((k) => `${at}.${k}: missing`),
    ...own.flatMap(([k, v]) => (s.properties![k] === undefined ? [`${at}.${k}: not known`] : wrong(s.properties![k]!, v, `${at}.${k}`))),
  ];
}
const MINE = "/candidate/applications/{applicationId}";
const operation = (method: string, path: string): Operation => {
  const found = doc.paths[path]?.[method.toLowerCase()];
  if (found === undefined) throw new Error(`The server has no ${method} ${path}`);
  return found;
};

describe("the rooms and docs/openapi.json", () => {
  it.each([
    ["GET", "/ai-interview", AI_ROOM],
    ["POST", "/ai-interview/answer", asked()],
    ["POST", "/ai-interview/finish", asked({ status: "done" })],
    ["GET", "/interview", INTERVIEW],
    ["GET", "/interview/room", LIVE],
    ["GET", "/interview/room/log", LOG],
    ["POST", "/interview/room/run", RUN],
    ["GET", "/interview/room/problems", PROBLEMS],
    ["POST", "/mail-link", { sentTo: "dev@example.com" }],
    ["GET", "/test", BRIEFING],
    ["POST", "/test", { token: "t", attemptId: "a", resumed: false }],
    ["GET", "/offer", OFFER],
  ])("answers %s %s as the tests do", (method, rest, value) => {
    expect(wrong(operation(method, `${MINE}${rest}`).responses["200"]!.content!["application/json"]!.schema, value)).toEqual([]);
  });

  it("calls only routes the server has, with bodies it takes", async () => {
    const calls: { method: string; path: string; body: unknown }[] = [];
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ method: init.method!, path: url.replace("/api", "").replace("/APP", "/{applicationId}").replace(/\?.*/, "").replace("/problems/2/", "/problems/{n}/"), body: typeof init.body === "string" ? JSON.parse(init.body) : undefined });
      return new Response("{}");
    });
    const c = roomsOf(new HireClient({ token: "t" }));
    const signals = { pastes: 1, pastedChars: 2, awayMs: 3 };
    await Promise.all([
      c.ai("APP"), c.startAi("APP"), c.finishAi("APP"), c.answerAi("APP", { text: "a", code: null, language: null, drawing: null, signals }), c.answerAi("APP", { text: "", code: "x", language: "python", drawing: { boxes: [{ x: 1, y: 2, text: "a" }], arrows: [], lines: [[1, 2]] }, signals }),
      c.interview("APP"), c.choose("APP", "2027-01-08T05:30:00.000Z"), c.askAnotherTime("APP", ""), c.room("APP"), c.saveCode("APP", "x", "sql"),
      c.log("APP", 4), c.run("APP", { code: "x", language: "sql", input: "", problem: 1 }), c.problems("APP"), c.saveProblem("APP", 2, "x", "python"), c.say("APP", "hi"),
      c.briefing("APP"), c.mailLink("APP"), c.openTest("APP", {}), c.openTest("APP", { consent: { noticeVersion: 1 }, camera: true }),
      c.safeBrowser("APP"), c.openTest("APP", { consent: { noticeVersion: 1, noticeHash: "a".repeat(64) }, deviceId: "abcdefgh", takeover: true }), c.offer("APP"), c.letter("APP"), c.stepUp(), c.answerOffer("APP", { offerId: "o", accept: false, reason: "ctc", code: "123456" }), c.joining("APP", true, ""),
    ]);
    vi.unstubAllGlobals();
    expect(calls).toHaveLength(26);
    expect(
      calls.flatMap(({ method, path, body }) => {
        const schema = operation(method, path).requestBody?.content?.["application/json"]?.schema;
        return schema === undefined ? (body === undefined ? [] : [`${method} ${path}: a body nobody reads`]) : wrong(schema, body).map((w) => `${method} ${path} ${w}`);
      }),
    ).toEqual([]);
    // And the check finds what is wrong.
    expect(wrong(operation("GET", `${MINE}/offer`).responses["200"]!.content!["application/json"]!.schema, { ...OFFER, status: "maybe", id: undefined, more: 1 })).toHaveLength(3);
  });
});
