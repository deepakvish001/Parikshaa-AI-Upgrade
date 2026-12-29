// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { HireClient } from "./client.ts";
import { account, application, careers, fakeApi, found, invitation, job, learn, profile, session } from "./testing.tsx";

/**
 * The client's shapes against the server's own (docs/openapi.json, made from its routes): each route the client calls
 * is there, and the data these tests answer with is what the server says it sends, field for field. A field renamed or
 * dropped on the server fails here, not on a candidate's page.
 */

interface Schema {
  readonly $ref?: string;
  readonly type?: string | readonly string[];
  readonly enum?: readonly unknown[];
  readonly const?: unknown;
  readonly anyOf?: readonly Schema[];
  readonly oneOf?: readonly Schema[];
  readonly properties?: Readonly<Record<string, Schema>>;
  readonly required?: readonly string[];
  readonly items?: Schema;
}
interface Operation {
  readonly requestBody?: { readonly content: Record<string, { readonly schema: Schema }> };
  readonly responses: Record<string, { readonly content?: Record<string, { readonly schema: Schema }> }>;
}
const doc = JSON.parse(readFileSync(new URL("../../../../docs/openapi.json", import.meta.url), "utf8")) as { paths: Record<string, Record<string, Operation>> };
const deref = (s: Schema): Schema => (s.$ref === undefined ? s : deref(s.$ref.slice(2).split("/").reduce((at: unknown, key) => (at as Record<string, unknown>)[key], doc) as Schema));

/** What is wrong with `value` by `schema`: a missing field, one it does not have, a wrong kind. */
function faults(schema: Schema, value: unknown, at = "$"): string[] {
  const s = deref(schema);
  const either = s.anyOf ?? s.oneOf;
  if (either !== undefined) {
    const tried = either.map((one) => faults(one, value, at));
    return tried.some((f) => f.length === 0) ? [] : tried.sort((a, b) => a.length - b.length)[0]!;
  }
  if (s.const !== undefined) return value === s.const ? [] : [`${at}: not ${String(s.const)}`];
  if (s.enum !== undefined && !s.enum.includes(value)) return [`${at}: ${String(value)} is not one of ${s.enum.join(", ")}`];
  const kind = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  const kinds = s.type === undefined ? [] : [s.type].flat();
  if (kinds.length > 0 && !kinds.some((k) => k === kind || (k === "integer" && Number.isInteger(value)))) return [`${at}: ${kind}, not ${kinds.join(" or ")}`];
  if (Array.isArray(value)) return s.items === undefined ? [] : value.flatMap((v, i) => faults(s.items!, v, `${at}[${i}]`));
  if (kind !== "object" || s.properties === undefined) return [];
  const own = value as Record<string, unknown>;
  return [
    ...(s.required ?? []).filter((k) => own[k] === undefined).map((k) => `${at}.${k}: missing`),
    ...Object.entries(own).flatMap(([k, v]) => (v === undefined ? [] : s.properties![k] === undefined ? [`${at}.${k}: the server has no such field`] : faults(s.properties![k]!, v, `${at}.${k}`))),
  ];
}
const operation = (method: string, path: string): Operation => {
  const found = doc.paths[path]?.[method.toLowerCase()];
  if (found === undefined) throw new Error(`The server has no ${method} ${path}`);
  return found;
};
const answerOf = (method: string, path: string, status = "200"): Schema => operation(method, path).responses[status]!.content!["application/json"]!.schema;

describe("the client and docs/openapi.json", () => {
  it("answers as the server does", () => {
    const pairs: readonly (readonly [Schema, unknown])[] = [
      [answerOf("GET", "/hire/public/jobs/{company}/{code}"), job()],
      [answerOf("GET", "/hire/public/jobs"), { jobs: [found(), found({ ctc: null, applyBy: null })], more: true }],
      [answerOf("GET", "/hire/public/careers/{company}"), careers()],
      [answerOf("GET", "/candidate/me"), account()],
      [answerOf("POST", "/candidate/verify"), session()],
      [answerOf("GET", "/candidate/profile"), profile()],
      [answerOf("GET", "/candidate/profile"), profile({ name: null, phone: null, details: null, resume: null })],
      [answerOf("GET", "/candidate/invitations"), { invitations: [invitation()] }],
      [answerOf("GET", "/candidate/applications/{applicationId}"), application()],
      [
        answerOf("GET", "/candidate/applications"),
        {
          applications: [
            application({
              test: null,
              aiInterview: { closesAt: "x", minutes: 30, questions: 5, started: false },
              interview: { state: "choose", scheduledAt: null, minutes: 45 },
              offer: { state: "open", expiresOn: "2027-01-05", joiningDate: null },
              messages: [{ at: "x", by: "company", text: "Hello" }, { at: "x", by: "me", text: "Hi" }],
            }),
          ],
        },
      ],
      [answerOf("GET", "/candidate/learn"), learn()],
      [answerOf("GET", "/candidate/learn"), learn({ site: null, state: "none", record: null, ifDeleted: null })],
      [answerOf("GET", "/candidate/export"), { account: account(), profile: profile(), sessions: [{ createdAt: "x", expiresAt: "x", kept: true }], applications: [{ orgId: "o", applicationId: "a", createdAt: "x" }] }],
    ];
    expect(pairs.flatMap(([schema, value]) => faults(schema, value))).toEqual([]);
    // And the check itself finds what is wrong.
    expect(faults(answerOf("GET", "/candidate/me"), { ...account(), email: 1, extra: true, id: undefined })).toEqual(["$.id: missing", "$.email: number, not string", "$.extra: the server has no such field"]);
  });

  it("calls only routes the server has, with bodies it takes", async () => {
    const api = fakeApi();
    // Every call answers something; only what was asked matters here.
    vi.mocked(fetch).mockImplementation(async (input, init = {}) => {
      api.calls.push({ route: `${init.method} ${String(input).replace("/api", "")}`, auth: null, body: typeof init.body === "string" ? JSON.parse(init.body) : undefined });
      return new Response("{}", { status: 200 });
    });
    const c = new HireClient({ token: "t" });
    await Promise.all([
      c.job("CO", "JOB"),
      c.careers("CO"),
      c.find(""),
      c.report("CO", "JOB", "other", "note"),
      c.sendCode("a@b.co"),
      c.verify("a@b.co", "123456", true),
      c.me(),
      c.signOut(),
      c.signOutEverywhere(),
      c.stepUp(),
      c.profile(),
      c.saveProfile({ name: "A", phone: null, details: profile().details! }),
      c.saveResume("cv.pdf", "AAAA"),
      c.resumeFile(),
      c.deleteResume(),
      c.export(),
      c.deleteAccount("123456"),
      c.applications(),
      c.application("APP"),
      c.apply({ company: "CO", code: "JOB", answers: { a: "yes", b: 2 }, noticeHash: "h", adult: true, aiOptOut: false, shareLearn: true, deviceReady: null, source: "link", sourceTag: null, referrer: null }),
      c.withdraw("APP"),
      c.write("APP", "Hello"),
      c.invitations(),
      c.joinedLearn(),
      c.fromLearn(false),
      c.learn(),
      c.openLearn(),
      c.shareLearn("APP", true),
      c.stopSharingLearn(),
    ]);
    expect(api.calls).toHaveLength(29);
    const wrong = api.calls.flatMap(({ route, body }) => {
      const [method, url] = route.split(" ") as [string, string];
      const path = url.replace("/CO", "/{company}").replace("/JOB", "/{code}").replace("/APP", "/{applicationId}");
      const asked = operation(method, path).requestBody?.content["application/json"]?.schema;
      if (asked === undefined) return body === undefined ? [] : [`${route}: sends a body the server does not read`];
      return faults(asked, body).map((f) => `${route} ${f}`);
    });
    expect(wrong).toEqual([]);
  });
});
