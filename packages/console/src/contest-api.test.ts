import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleClient, ConsoleError } from "./api.ts";
import { CONTEST_FILES, ContestApi } from "./contest-api.ts";

/**
 * The console's contest client against the published contract (docs/openapi.json, lane C0b): every call is a staff
 * route there, by the same method; every staff route of a contest has a call; refusals carry the server's code.
 */

const ROOT = join(__dirname, "../../..");
const spec = JSON.parse(readFileSync(join(ROOT, "docs/openapi.json"), "utf8")) as {
  paths: Record<string, Record<string, { readonly tags?: readonly string[]; readonly security?: readonly Record<string, unknown>[] }>>;
};

interface Seen {
  readonly method: string;
  readonly url: string;
  readonly headers: Record<string, string>;
  readonly body: unknown;
}
const seen: Seen[] = [];

function answer(status = 200, body: unknown = {}) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      seen.push({ method: init.method ?? "GET", url, headers: { ...(init.headers as Record<string, string>) }, body: init.body });
      return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    }),
  );
}

afterEach(() => {
  seen.length = 0;
  vi.unstubAllGlobals();
});

/** A request's path as the contract writes it; a literal segment beats a parameter. */
function template(url: string): string {
  const path = new URL(url, "https://parikshaa.test").pathname.replace(/^\/api/, "");
  const params = (p: string) => p.match(/\{/g)?.length ?? 0;
  const literal = (s: string) => s.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&");
  const escape = (p: string) => p.split(/\{[^}]+\}/).map(literal).join("[^/]+");
  const matching = Object.keys(spec.paths).filter((p) => new RegExp(`^${escape(p)}$`).test(path));
  return matching.sort((a, b) => params(a) - params(b))[0] ?? path;
}

async function callEverything(api: ContestApi): Promise<void> {
  const c = "c1";
  const calls: (() => Promise<unknown>)[] = [
    () => api.list("live"),
    () => api.create({ slug: "weekly-1", title: "Weekly 1", startsAt: "2027-01-10T10:00:00+05:30", endsAt: "2027-01-10T12:00:00+05:30", preset: "strict" }),
    () => api.get(c),
    () => api.update(c, { seen: "2026-12-08T10:00:00.000Z", title: "Weekly 1 (Div 2)" }),
    () => api.addProblems(c, [{ problemId: "p1", letter: "A", points: 100 }]),
    () => api.setProblem(c, "A", { points: 200 }),
    () => api.removeProblem(c, "A"),
    () => api.checkProblem(c, "A", "cpp", "int main() {}"),
    () => api.rejudge(c, "A", { reason: "The checker was fixed" }),
    () => api.schedule(c),
    () => api.unschedule(c),
    () => api.sendInvites(c),
    () => api.cancel(c, "Clashes with exams"),
    () => api.postpone(c, 30, "The judge is being moved"),
    () => api.registrations(c, { page: 2, state: "registered" }),
    () => api.disqualify(c, "r1", "Two accounts"),
    () => api.letGuardianBeAsked(c, "r1"),
    () => api.live(c, { filter: "attention", sort: "attention" }),
    () => api.announce(c, "Problem C's sample 2 is fixed."),
    () => api.warn(c, "a1", "Keep your eyes on your screen.", "eyes"),
    () => api.pause(c, "Judge down"),
    () => api.resume(c, "Judge back"),
    () => api.pauseAttempt(c, "a1", "Power cut"),
    () => api.resumeAttempt(c, "a1", "Power back"),
    () => api.extend(c, 10, "Judge was down"),
    () => api.extendAttempt(c, "a1", 10, "Power cut"),
    () => api.reopen(c, "a1", 10, "Submitted by a full-screen exit by mistake"),
    () => api.end(c, "Leak"),
    () => api.voidAttempt(c, "a1", "Proxy"),
    () => api.candidate(c, "a1"),
    () => api.clarifications(c, true),
    () => api.answer(c, "q1", "Yes, n can be 1.", true),
    () => api.board(c, 2),
    () => api.submissions(c, { after: 100, letter: "A" }),
    () => api.submission(c, "s1"),
    () => api.voidSubmission(c, "s1", "Copied"),
    () => api.judge(c),
    () => api.publishResults(c),
    () => api.similarity(c, { letter: "A", decision: "pending" }),
    () => api.runSimilarity(c),
    () => api.decidePair(c, "A", "s1", "s2", "cleared", "The same template, nothing more."),
    () => api.cases(c, { state: "open" }),
    () => api.openCase(c, "a1", "Looked down at a phone twice."),
    () => api.case(c, "k1"),
    () => api.decide(c, "k1", "confirm", "Seen in the webcam photos at 10:42 and 10:51"),
    () => api.countersign(c, "k1", true, "The photos show it."),
    () => api.decideAppeal(c, "k1", "upheld", "Seen in the webcam photos at 10:42 and 10:51"),
    () => api.reviewers(),
    () => api.setReviewers(1),
    ...[...CONTEST_FILES.records, ...CONTEST_FILES.evidence].map((name) => () => api.file(c, name)),
    () => api.candidateReport(c, "a1"),
    () => api.requestExport(c, { kind: "media", includeIdPhotos: true, idPhotosReason: "An appeal disputes the identity" }),
    () => api.exports(c),
    () => api.exportJob(c, "j1"),
    () => api.exportLink(c, "j1"),
    () => api.deleteExport(c, "j1"),
    () => api.startPin(c),
    // contest CB (MCQs)
    () => api.mcqs(c),
    () => api.setMcqs(c, [{ id: "q_1" }]),
    () => api.mcqBank(),
    () => api.mcqResults(c),
    () => api.mcqResultsCsv(c),
    // the contest checks
    () => api.checksAllowed(),
    () => api.checks(c),
    () => api.findByCode(c, "AB12"),
    () => api.candidateChecks(c, "a1"),
  ];
  for (const call of calls) await call();
}

describe("the console's contest client", () => {
  it("calls only staff routes the contract has, by their method, with the session", async () => {
    answer();
    await callEverything(new ContestApi(new ConsoleClient("pks_staff")));
    for (const request of seen) {
      const path = template(request.url);
      const operation = spec.paths[path]?.[request.method.toLowerCase()];
      expect(operation, `${request.method} ${request.url} is not in docs/openapi.json`).toBeDefined();
      expect(operation!.tags, path).toContain("Contests");
      expect(operation!.security, path).toEqual([{ staffAuth: [] }]);
      expect(request.headers["authorization"]).toBe("Bearer pks_staff");
    }
  });

  it("has a call for every staff route of a contest; the download link is opened by the browser", async () => {
    answer();
    await callEverything(new ContestApi(new ConsoleClient("pks_staff")));
    const called = new Set(seen.map((s) => `${s.method.toLowerCase()} ${template(s.url)}`));
    const routes = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods)
        .filter(([, operation]) => operation.tags?.includes("Contests") === true)
        .map(([method]) => `${method} ${path}`),
    );
    expect(routes.length).toBeGreaterThan(60);
    expect(routes.filter((r) => !called.has(r))).toEqual(["get /exports/{token}"]);
  });

  it("sends JSON only with a body, reads nothing from a 204, and saves files as they come", async () => {
    answer(204);
    const api = new ContestApi(new ConsoleClient("pks_staff"));
    await expect(api.removeProblem("c1", "A")).resolves.toBeUndefined();
    await expect(api.schedule("c1")).resolves.toBeUndefined();
    expect(seen[0]!.headers["content-type"]).toBeUndefined();
    expect(seen[1]!.body).toBeUndefined();

    answer(200, { a: 1 });
    const file = await api.file("c1", "board.csv");
    expect(await file.text()).toBe('{"a":1}');
  });

  it("names what is missing when a contest cannot be scheduled yet", async () => {
    answer(409, {
      error: "not_ready",
      missing: [
        { item: "problems_checked", ok: false, message: "Problem B's reference has not passed every test." },
        { item: "privacy_notice", ok: true, message: "Set." },
      ],
    });
    const refused = await new ContestApi(new ConsoleClient("pks_staff")).schedule("c1").catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(ConsoleError);
    expect(refused).toMatchObject({ status: 409, code: "not_ready", problems: [{ path: "problems_checked", message: "Problem B's reference has not passed every test." }] });
  });

  it("carries a download's refusal with the server's code", async () => {
    answer(403, { error: "two_factor_required", message: "Turn on two-step sign-in" });
    const refused = await new ContestApi(new ConsoleClient("pks_staff")).file("c1", "events.csv").catch((e: unknown) => e);
    expect(refused).toMatchObject({ status: 403, code: "two_factor_required", message: "Turn on two-step sign-in" });
  });
});
