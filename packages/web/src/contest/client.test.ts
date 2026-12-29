import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api.ts";
import { ContestClient, DEVICE_HEADER } from "./client.ts";
import { serverNow, syncClock } from "./time.ts";

/**
 * The contest client against the published contract (docs/openapi.json, lane C0b): every call it makes is a route
 * there, by the same method, with the credential that route asks for; every learner, attempt and phone route of a
 * contest has a call here; and what it sends with each.
 */

const ROOT = join(__dirname, "../../../..");

interface Operation {
  readonly tags?: readonly string[];
  readonly security?: readonly Record<string, unknown>[];
}
const spec = JSON.parse(readFileSync(join(ROOT, "docs/openapi.json"), "utf8")) as { paths: Record<string, Record<string, Operation>> };

/** The contest's routes a learner, an attempt or a phone uses: the ones this client must cover. */
const contestRoute = (path: string) =>
  path.startsWith("/practice/{site}/proctored-contests") ||
  path.startsWith("/practice/{site}/guardian-consent") ||
  path.startsWith("/practice/{site}/integrity") ||
  path.startsWith("/attempts/me/contest") ||
  path === "/attempts/me/screen-snapshots" ||
  path.startsWith("/attempts/me/eye") ||
  path.startsWith("/eye/");

interface Seen {
  readonly method: string;
  readonly url: string;
  readonly headers: Record<string, string>;
  readonly body: unknown;
  readonly keepalive: boolean;
}

const seen: Seen[] = [];

function answer(status = 200, body: unknown = {}) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      seen.push({
        method: init.method ?? "GET",
        url,
        headers: { ...(init.headers as Record<string, string>) },
        body: init.body,
        keepalive: init.keepalive === true,
      });
      return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    }),
  );
}

afterEach(() => {
  seen.length = 0;
  vi.unstubAllGlobals();
});

const client = () =>
  new ContestClient("nit-practice", { learner: () => "pl_learner", attempt: () => "attempt-token", device: () => "tab-1234abcd", eye: () => "eye-token" }, "/api");

/** Every call the client has, made once. */
async function callEverything(c: ContestClient): Promise<void> {
  const calls: (() => Promise<unknown>)[] = [
    () => c.contests(),
    () => c.brief("weekly-1"),
    () => c.register("weekly-1", { displayName: "Asha K", adult: true, rulesVersion: "a".repeat(64) }),
    () => c.withdraw("weekly-1"),
    () => c.saveCheck("weekly-1", { ok: true, items: [], browser: "Chrome", screenWidth: 1440, latencyMs: 40, uploadKbps: 4000 }),
    () => c.uploadCheck("weekly-1", new ArrayBuffer(16)),
    () => c.enter("weekly-1", { deviceId: "tab-1234abcd", camera: true }),
    () => c.board("weekly-1", 2),
    () => c.result("weekly-1"),
    () => c.guardian("weekly-1"),
    () => c.askGuardian("weekly-1", { channel: "email", contact: "parent@example.com", guardianName: "Meena" }),
    () => c.resendGuardian("weekly-1"),
    () => c.guardianRequest("gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1"),
    () => c.guardianAgree("gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1", { noticeVersion: 1, noticeHash: "b".repeat(64) }),
    () => c.guardianRefuse("gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1"),
    () => c.cases(),
    () => c.case("k1"),
    () => c.evidence("k1", "m1"),
    () => c.appeal("k1", "I was reading the statement aloud."),
    () => c.attempt(),
    () => c.beat({ deviceId: "tab-1234abcd", visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0 }),
    () => c.run({ letter: "A", language: "cpp", source: "int main() {}" }),
    () => c.submit({ letter: "A", language: "cpp", source: "int main() {}" }),
    () => c.submissions("A"),
    () => c.attemptBoard(),
    () => c.ackWarning("w1"),
    () => c.screenSnapshot({ image: "x", trigger: "interval" }),
    () => c.ask({ letter: "A", question: "Can n be 1?" }),
    () => c.clarifications(),
    () => c.eyeLink(),
    () => c.eye(),
    () => c.confirmEye(true),
    () => c.dropEye(),
    () => c.claimEye("PRKS-ABCDEFGHJK", "phone-12345"),
    () => c.eyePhoto({ image: "x", kind: "room" }),
    () => c.eyeEvents(["phone_backgrounded"]),
    () => c.proctorEvents([{ kind: "fullscreen_exit", clientAt: 1_767_000_000_000, detail: { n: 1 } }]),
    () => c.snapshot("x".repeat(120)),
    () => c.identity("x".repeat(120), "y".repeat(120)),
    () => c.finish(),
    () => c.mcqs(), // contest CB (MCQs)
    () => c.answerMcq("q_1", "0,2"),
    () => c.announcements(),
    () => c.saveDraft("q_abcdefghijklmnopqrstuv", "{}"),
    () => c.savedCode(),
    () => c.timeline("q_abcdefghijklmnopqrstuv", [{ t: 1, at: 0, del: 0, ins: "a" }]),
    // the questions on their own code
    () => c.codeRound("weekly-1"),
    () => c.prepareCodeRound("weekly-1"),
    () => c.openCodeRound("weekly-1"),
    () => c.answerCodeRound("weekly-1", [["7"], ["yes"]]),
  ];
  for (const call of calls) await call();
}

/** A request's path as the contract writes it (`{site}`, `{slug}`...); a literal segment beats a parameter. */
function template(url: string): string {
  const path = new URL(url, "https://parikshaa.test").pathname.replace(/^\/api/, "");
  const params = (p: string) => p.match(/\{/g)?.length ?? 0;
  const matching = Object.keys(spec.paths).filter((p) => new RegExp(`^${p.replace(/\{[^}]+\}/g, "[^/]+")}$`).test(path));
  return matching.sort((a, b) => params(a) - params(b))[0] ?? path;
}

const schemeOf = (seen: Seen) => {
  const auth = seen.headers["authorization"] ?? "";
  if (auth === "") return "none";
  return { "Bearer pl_learner": "learnerAuth", "Bearer attempt-token": "attemptToken", "Bearer eye-token": "eyeToken" }[auth] ?? "unknown";
};

describe("the contest client", () => {
  it("calls only routes the contract has, by their method, with the credential each asks for", async () => {
    answer();
    await callEverything(client());
    expect(seen.length).toBe(50);
    for (const request of seen) {
      const path = template(request.url);
      const operation = spec.paths[path]?.[request.method.toLowerCase()];
      expect(operation, `${request.method} ${request.url} is not in docs/openapi.json`).toBeDefined();
      const schemes = (operation!.security ?? []).flatMap((s) => Object.keys(s));
      const scheme = schemeOf(request);
      if (schemes.length === 0) expect(scheme, `${request.method} ${path} is open`).toBe("none");
      else expect(schemes, `${request.method} ${path}`).toContain(scheme);
    }
  });

  it("has a call for every learner, attempt and phone route of a contest", async () => {
    answer();
    await callEverything(client());
    const called = new Set(seen.map((s) => `${s.method.toLowerCase()} ${template(s.url)}`));
    const routes = Object.entries(spec.paths)
      .filter(([path]) => contestRoute(path))
      .flatMap(([path, methods]) => Object.keys(methods).map((method) => `${method} ${path}`));
    expect(routes.length).toBeGreaterThan(30);
    expect(routes.filter((r) => !called.has(r))).toEqual([]);
  });

  it("sends the tab's device id with every attempt request, and only then", async () => {
    answer();
    await callEverything(client());
    for (const request of seen) {
      const attempt = schemeOf(request) === "attemptToken";
      expect(request.headers[DEVICE_HEADER], request.url).toBe(attempt ? "tab-1234abcd" : undefined);
    }
  });

  it("sends JSON as JSON, bytes as bytes, and no body at all where there is none", async () => {
    answer();
    const c = client();
    await c.uploadCheck("weekly-1", new ArrayBuffer(8));
    await c.ackWarning("w1");
    await c.submit({ letter: "B", language: "python", source: "print(1)" });
    const [upload, ack, submit] = seen;
    expect(upload!.headers["content-type"]).toBe("application/octet-stream");
    expect(upload!.body).toBeInstanceOf(ArrayBuffer);
    expect(ack!.method).toBe("POST");
    expect(ack!.headers["content-type"]).toBeUndefined();
    expect(ack!.body).toBeUndefined();
    expect(submit!.headers["content-type"]).toBe("application/json");
    expect(JSON.parse(String(submit!.body))).toEqual({ letter: "B", language: "python", source: "print(1)" });
  });

  it("never sends with keepalive: a browser refuses a keepalive body over 64 KiB, and a picture is up to 300 KB", async () => {
    answer();
    await callEverything(client());
    expect(seen.filter((s) => s.keepalive)).toEqual([]);
  });

  it("opens a guardian's page with the link alone, never the learner's session, and says they are the guardian", async () => {
    answer();
    await client().guardianAgree("gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1", { noticeVersion: 3, noticeHash: "b".repeat(64) });
    expect(seen[0]!.url).toBe("/api/practice/nit-practice/guardian-consent/gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1/agree");
    expect(seen[0]!.headers["authorization"]).toBeUndefined();
    expect(JSON.parse(String(seen[0]!.body))).toEqual({ noticeVersion: 3, noticeHash: "b".repeat(64), guardian: true });
  });

  it("asks without a session when signed out, and with the attempt's token once it arrives", async () => {
    answer();
    let attempt: string | null = null;
    const c = new ContestClient("nit-practice", { learner: () => null, attempt: () => attempt });
    await c.contests();
    expect(seen[0]!.headers["authorization"]).toBeUndefined();
    attempt = "attempt-later";
    await c.attempt();
    expect(seen[1]!.headers["authorization"]).toBe("Bearer attempt-later");
  });

  it("tells the host's check of the browser from the contest's refusal", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<!doctype html>", { status: 403, headers: { "x-vercel-mitigated": "challenge" } })));
    await expect(client().contests()).rejects.toMatchObject({ status: 403, code: "security_check" });
  });

  it("throws the server's refusal with its code and the rest of its answer", async () => {
    answer(409, { error: "device_in_use", since: "2027-01-10T04:20:00.000Z", lastSeenAt: "2027-01-10T04:31:00.000Z", sameNetwork: true });
    const refused = await client()
      .enter("weekly-1", { deviceId: "tab-1234abcd", camera: true })
      .catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(ApiError);
    expect(refused).toMatchObject({ status: 409, code: "device_in_use", detail: { since: "2027-01-10T04:20:00.000Z", sameNetwork: true } });
  });

  it("sends the page's events with their own clock and detail, and keepalive only for a batch that fits", async () => {
    answer();
    const c = client();
    await c.proctorEvents([{ kind: "tab_hidden", clientAt: 5, detail: { awayMs: 3000 } }, { kind: "blur", clientAt: 6 }], { keepalive: true });
    expect(seen[0]!.keepalive).toBe(true);
    expect(JSON.parse(String(seen[0]!.body))).toEqual({ events: [{ kind: "tab_hidden", clientAt: 5, detail: { awayMs: 3000 } }, { kind: "blur", clientAt: 6 }] });
    const big = Array.from({ length: 50 }, (_, i) => ({ kind: "paste_blocked" as const, clientAt: i, detail: { note: "x".repeat(2000) } }));
    await expect(c.proctorEvents(big, { keepalive: true })).rejects.toThrow(TypeError);
    expect(seen).toHaveLength(1);
    await c.proctorEvents(big);
    expect(seen[1]!.keepalive).toBe(false);
  });

  it("escapes what goes in a path", async () => {
    answer();
    await new ContestClient("a/b", { learner: () => "pl_learner" }).brief("x?y");
    expect(seen[0]!.url).toBe("/api/practice/a%2Fb/proctored-contests/x%3Fy");
  });
});

describe("the server's clock", () => {
  it("is learnt from a response's Date header until an answer with `now` comes, so a device minutes off opens the lobby on time", async () => {
    const ahead = Date.now() + 10 * 60_000;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ contests: [] }), { status: 200, headers: { "content-type": "application/json", date: new Date(ahead).toUTCString() } })),
    );
    await new ContestClient("nit-practice").contests();
    expect(Math.abs(serverNow() - ahead)).toBeLessThan(3_000);
    // A precise answer wins, and the header no longer moves it.
    syncClock(new Date(Date.now()).toISOString());
    await new ContestClient("nit-practice").contests();
    expect(Math.abs(serverNow() - Date.now())).toBeLessThan(1_000);
  });
});
