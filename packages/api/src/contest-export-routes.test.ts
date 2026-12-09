import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strFromU8, unzipSync } from "fflate";
import { getDocumentProxy } from "unpdf";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { ContestDownloads } from "./contest-downloads.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";
import { CPP_SOURCE, exportFixture } from "./testing/contest-exports.js";

/**
 * A proctored contest's downloads made at once, through their routes (docs/learn/CONTEST.md §5.2 #40-#47, #88, §5.12,
 * §9.5 #19; lane C5a): each file as it should be, safe in a spreadsheet and on a disk; the records for
 * contest:export, the evidence for contest:export_evidence alone; a person with two-step sign-in, never a key; every
 * download audited.
 */

const CONTEST = "/contests/c1";
const RECORDS = [
  "board.csv",
  "board.xlsx",
  "registrations.csv",
  "submissions.csv",
  "similarity.csv",
  "integrity.csv",
  "clarifications.csv",
  "announcements.csv",
];
const EVIDENCE = ["events.csv", "audit.csv", "code.zip", "data.zip", "candidates/a1/report.pdf"];

interface Audited {
  readonly actor: string;
  readonly action: string;
  readonly target: string;
  readonly detail: Record<string, unknown>;
}

describe("a contest's downloads", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let noBoard: FastifyInstance;
  let tight: FastifyInstance;
  let fewEvents: FastifyInstance;
  let skeletons: FastifyInstance;
  const tokens: Record<string, string> = {};
  const audited: Audited[] = [];
  const audit = async (actor: { readonly id: string }, action: string, target: string, detail: Record<string, unknown>) => {
    audited.push({ actor: actor.id, action, target, detail });
  };

  const get = (url: string, token: string | null, server: FastifyInstance = app) =>
    server.inject({ method: "GET", url, headers: token === null ? {} : bearer(token) });

  beforeAll(async () => {
    db = await freshDatabase();
    const { source } = await exportFixture("org-a");
    const downloads = new ContestDownloads({ source, audit, now: () => Date.UTC(2026, 11, 9, 6, 0, 0) });
    let identity;
    ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, server: { contests: { downloads } } }));
    const org = await addOrganisation(identity, "org-a", "NIT Trichy");
    for (const role of ["owner", "reviewer", "content_reviewer", "invigilator", "viewer"] as const) await addStaff(identity, org, `${role}@nit.test`, role);
    await addStaff(identity, org, "owner2@nit.test", "owner");
    const other = await addOrganisation(identity, "org-b", "Elsewhere");
    await addStaff(identity, other, "owner@else.test", "owner");
    await db.exec(`SET ROLE parikshaa_app`);
    for (const role of ["owner", "reviewer", "content_reviewer", "invigilator", "viewer"] as const) tokens[role] = await signIn(app, `${role}@nit.test`);
    tokens["owner:one-step"] = await signIn(app, "owner2@nit.test");
    tokens["elsewhere"] = await signIn(app, "owner@else.test");
    for (const who of ["owner", "reviewer", "content_reviewer", "elsewhere"]) await enrolTotp(app, tokens[who]!);
    const key = await app.inject({ method: "POST", url: "/api-keys", headers: bearer(tokens["owner"]!), payload: { name: "Reviewer key", role: "reviewer" } });
    tokens["key"] = (key.json() as { secret: string }).secret;

    // The same server without the board (C1a not wired), and one whose limits are tiny.
    const bare = await exportFixture("org-a", { board: false });
    noBoard = (
      await wire(pgliteExecutor(db), {
        client: {} as unknown as Anthropic,
        server: { contests: { downloads: new ContestDownloads({ source: bare.source, audit }) } },
      })
    ).app;
    tight = (
      await wire(pgliteExecutor(db), {
        client: {} as unknown as Anthropic,
        server: {
          contests: { downloads: new ContestDownloads({ source: (await exportFixture("org-a")).source, audit, maxEventRows: 2, maxArchiveBytes: 500 }) },
        },
      })
    ).app;
    // One whose events are past their rows (the fixture has four), the archives' bytes roomy.
    fewEvents = (
      await wire(pgliteExecutor(db), {
        client: {} as unknown as Anthropic,
        server: { contests: { downloads: new ContestDownloads({ source: (await exportFixture("org-a")).source, audit, maxEventRows: 3 }) } },
      })
    ).app;
    // And the server as it is wired (contest-wiring.ts): every lane's store built, nothing stubbed.
    skeletons = (await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic })).app;
  });

  beforeEach(() => {
    audited.length = 0;
  });

  afterAll(async () => {
    await app.close();
    await noBoard.close();
    await tight.close();
    await fewEvents.close();
    await skeletons.close();
    await db.close();
  });

  it("gives an owner every download, each a file to keep (never cached), and audits each one", async () => {
    for (const file of [...RECORDS, ...EVIDENCE]) {
      const res = await get(`${CONTEST}/${file}`, tokens["owner"]!);
      expect(res.statusCode, `${file} ${res.statusCode === 200 ? "" : res.payload}`).toBe(200);
      expect(res.headers["content-disposition"], file).toMatch(/^attachment; filename="contest-dec-open-[a-z0-9.-]+"$/);
      expect(res.headers["cache-control"]).toBe("private, no-store");
      expect(res.headers["x-content-type-options"]).toBe("nosniff");
    }
    expect(audited).toHaveLength(RECORDS.length + EVIDENCE.length);
    expect(audited.every((a) => a.action === "contest.exported" && a.target === "c1" && a.detail["contestId"] === "c1")).toBe(true);
    expect(audited.map((a) => a.detail["what"])).toEqual([...RECORDS, ...EVIDENCE.slice(0, -1), "report.pdf"]);
    expect(audited.find((a) => a.detail["what"] === "registrations.csv")!.detail["rows"]).toBe(3);
  });

  it("sends a CSV a spreadsheet reads as UTF-8, in IST, with a learner's formula defused", async () => {
    const res = await get(`${CONTEST}/registrations.csv`, tokens["owner"]!);
    expect(res.headers["content-type"]).toBe("text/csv; charset=utf-8");
    expect(res.body.startsWith("﻿")).toBe(true);
    expect(res.body).toContain(`"'=HYPERLINK(""http://x"")/../CON"`);
    expect(res.body).not.toMatch(/(^|,)"=/m);
    // Registered at 22:00 UTC on the 7th: 03:30 on the 8th in IST.
    expect(res.body).toContain('"2026-12-08 03:30:00"');
    const board = await get(`${CONTEST}/board.csv`, tokens["owner"]!);
    expect(board.body.split("\r\n")[1]).toContain('"AC 40 min, 1 wrong"');
    const clar = await get(`${CONTEST}/clarifications.csv`, tokens["content_reviewer"]!);
    expect(clar.body).toContain('"No: 0 ≤ a ≤ 10^9."');
    const ann = await get(`${CONTEST}/announcements.csv`, tokens["owner"]!);
    expect(ann.body).toContain("Problem B's sample 2 is fixed.");
  });

  it("makes the board a workbook too, its names as text", async () => {
    const res = await get(`${CONTEST}/board.xlsx`, tokens["owner"]!);
    expect(res.headers["content-type"]).toBe("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    const sheet = strFromU8(unzipSync(res.rawPayload)["xl/worksheets/sheet1.xml"]!);
    expect(sheet).toContain('t="inlineStr"><is><t xml:space="preserve">=HYPERLINK(&quot;http://x&quot;)/../CON</t>');
    expect(sheet).not.toContain("<f>");
  });

  it("keeps the evidence for those who may see it: a content reviewer gets the records, not events, code or photos", async () => {
    for (const file of RECORDS) expect((await get(`${CONTEST}/${file}`, tokens["content_reviewer"]!)).statusCode, file).toBe(200);
    for (const file of EVIDENCE) {
      const res = await get(`${CONTEST}/${file}`, tokens["content_reviewer"]!);
      expect(res.statusCode, file).toBe(403);
      expect(res.json()).toMatchObject({ error: "forbidden" });
    }
    for (const file of [...RECORDS, ...EVIDENCE]) expect((await get(`${CONTEST}/${file}`, tokens["reviewer"]!)).statusCode, file).toBe(200);
  });

  it("refuses those who may not: no session, a role without it, one-step sign-in, a key, another organisation", async () => {
    for (const file of [...RECORDS, ...EVIDENCE]) {
      expect((await get(`${CONTEST}/${file}`, null)).statusCode, file).toBe(401);
      for (const role of ["invigilator", "viewer"]) expect((await get(`${CONTEST}/${file}`, tokens[role]!)).statusCode, `${role} ${file}`).toBe(403);
      const oneStep = await get(`${CONTEST}/${file}`, tokens["owner:one-step"]!);
      expect(oneStep.statusCode, file).toBe(403);
      expect(oneStep.json()).toMatchObject({ error: "two_factor_required" });
      expect((await get(`${CONTEST}/${file}`, tokens["key"]!)).statusCode, file).toBe(403);
      expect((await get(`${CONTEST}/${file}`, tokens["elsewhere"]!)).statusCode, file).toBe(404);
    }
    expect(audited).toHaveLength(0);
  });

  it("answers 404 for a contest or an attempt that is not there", async () => {
    expect((await get("/contests/nope/registrations.csv", tokens["owner"]!)).statusCode).toBe(404);
    const stranger = await get(`${CONTEST}/candidates/a9/report.pdf`, tokens["owner"]!);
    expect(stranger.statusCode).toBe(404);
    // Registered but never entered: no attempt to report on.
    expect((await get(`${CONTEST}/candidates/a3/report.pdf`, tokens["owner"]!)).statusCode).toBe(404);
  });

  it("streams the code ZIP: README first, the code by candidate and problem, playback, safe paths only", async () => {
    const res = await get(`${CONTEST}/code.zip`, tokens["owner"]!);
    expect(res.headers["content-type"]).toBe("application/zip");
    expect(res.headers["content-disposition"]).toBe('attachment; filename="contest-dec-open-code.zip"');
    const files = unzipSync(res.rawPayload);
    const paths = Object.keys(files);
    expect(paths.slice(0, 2)).toEqual(["README.txt", "manifest.json"]);
    expect(strFromU8(files["README.txt"]!).split("\r\n")[0]).toContain("Parikshaa cannot erase it");
    for (const path of paths) {
      expect(path).toMatch(/^[A-Za-z0-9_.\-/]+$/);
      expect(path.split("/")).not.toContain("..");
    }
    expect(strFromU8(files["candidates/a1__asha/code/A/2-accepted-20261208-141000.cpp"]!)).toBe(CPP_SOURCE);
    expect(strFromU8(files["candidates/a1__asha/code/A/1-wrong_answer-20261208-140100.cpp"]!)).toBe("int main() { return 1; }");
    expect(JSON.parse(strFromU8(files["candidates/a1__asha/playback/A.json"]!))).toHaveLength(2);
    // The name that tried to be a formula and a path is a slug, its words kept in the manifest.
    expect(paths.some((p) => p.startsWith("candidates/a2__hyperlink-http-x-con/code/A/"))).toBe(true);
    const manifest = JSON.parse(strFromU8(files["manifest.json"]!)) as { names: Record<string, string>; missing: string[]; counts: Record<string, number> };
    expect(manifest.names["candidates/a2__hyperlink-http-x-con"]).toBe('=HYPERLINK("http://x")/../CON');
    expect(manifest.missing.some((m) => m.includes("s4"))).toBe(true);
    expect(manifest.counts).toMatchObject({ candidates: 2, submissions: 4, programs: 3 });
    for (const csvFile of ["problems.csv", "scoreboard.csv", "registrations.csv", "submissions.csv", "similarity.csv"])
      expect(paths, csvFile).toContain(csvFile);
  });

  it("streams the data ZIP: every table, the addresses and browsers as they were among them", async () => {
    const files = unzipSync((await get(`${CONTEST}/data.zip`, tokens["reviewer"]!)).rawPayload);
    for (const name of [
      "events.csv",
      "runs.csv",
      "devices.csv",
      "warnings.csv",
      "pauses.csv",
      "clarifications.csv",
      "announcements.csv",
      "integrity-cases.csv",
      "audit.csv",
      "scoreboard.csv",
    ]) {
      expect(Object.keys(files), name).toContain(name);
    }
    const devices = strFromU8(files["devices.csv"]!);
    expect(devices).toContain('"203.0.113.7"');
    expect(devices).toContain("Chrome/131.0");
    expect(strFromU8(files["runs.csv"]!)).toContain("code_run");
    expect(strFromU8(files["runs.csv"]!)).not.toContain("fullscreen_exit");
    const audit = strFromU8(files["audit.csv"]!);
    expect(audit).toContain("contest.warning_sent");
    expect(audit).not.toContain("exam.created");
  });

  it("makes a candidate's report: identity, photos, timeline, code, the address as it was, the case and its appeal", async () => {
    const res = await get(`${CONTEST}/candidates/a1/report.pdf`, tokens["reviewer"]!);
    expect(res.headers["content-type"]).toBe("application/pdf");
    expect(res.headers["content-disposition"]).toBe('attachment; filename="contest-dec-open-asha-report.pdf"');
    const bytes = new Uint8Array(res.rawPayload);
    expect(Buffer.from(bytes).toString("latin1")).toContain("/Filter /DCTDecode");
    const doc = await getDocumentProxy(bytes, { stopAtErrors: false });
    let text = "";
    for (let i = 1; i <= doc.numPages; i++)
      text += `${(await (await doc.getPage(i)).getTextContent()).items.map((item) => ("str" in item ? item.str : "")).join(" ")}\n`;
    for (const expected of [
      "December Open",
      "Asha Rao",
      "Matched by Ravi Owner",
      "203.0.113.7",
      "many_faces",
      "printf",
      "single review",
      "My younger brother walked in for a moment.",
      "Photo ID",
      "94% alike",
    ]) {
      expect(text, expected).toContain(expected);
    }
    // The PNG ID photo is a placeholder that says where to look.
    expect(text).toContain("See the photos export");
    expect(audited.at(-1)!.detail).toMatchObject({ what: "report.pdf", attemptId: "a1" });
  });

  it("answers 501 for the board until the contest's board is given, and makes the rest", async () => {
    for (const file of ["board.csv", "board.xlsx"]) {
      const res = await get(`${CONTEST}/${file}`, tokens["owner"]!, noBoard);
      expect(res.statusCode, file).toBe(501);
      expect(res.json()).toMatchObject({ error: "not_built" });
    }
    expect((await get(`${CONTEST}/registrations.csv`, tokens["owner"]!, noBoard)).statusCode).toBe(200);
    const files = unzipSync((await get(`${CONTEST}/code.zip`, tokens["owner"]!, noBoard)).rawPayload);
    expect(Object.keys(files)).not.toContain("scoreboard.csv");
    expect(strFromU8(files["README.txt"]!)).toContain("scoreboard.csv: the board cannot be made on this server yet");
  });

  it("sends what is too large for now to the export job, before any byte", async () => {
    const events = await get(`${CONTEST}/events.csv`, tokens["owner"]!, tight);
    expect(events.statusCode).toBe(409);
    expect(events.json()).toMatchObject({ error: "use_export_job" });
    for (const file of ["code.zip", "data.zip"]) {
      const res = await get(`${CONTEST}/${file}`, tokens["owner"]!, tight);
      expect(res.statusCode, file).toBe(409);
      expect(res.json()).toMatchObject({ error: "use_export_job" });
    }
    expect(audited).toHaveLength(0);
  });

  it("sends data.zip to the export job for its events alone, as events.csv, and makes the code ZIP", async () => {
    for (const file of ["events.csv", "data.zip"]) {
      const res = await get(`${CONTEST}/${file}`, tokens["owner"]!, fewEvents);
      expect(res.statusCode, file).toBe(409);
      expect(res.json()).toMatchObject({ error: "use_export_job" });
    }
    expect((await get(`${CONTEST}/code.zip`, tokens["owner"]!, fewEvents)).statusCode).toBe(200);
  });

  it("answers 404 for a contest that is not there through the real wiring, not 501 or a server error", async () => {
    // While a lane's store was a skeleton these answered 501 not_built (STORE_NOT_BUILT); every store is built now.
    for (const file of [...RECORDS, ...EVIDENCE]) {
      const res = await get(`${CONTEST}/${file}`, tokens["owner"]!, skeletons);
      // The board's files wait for C1a's board in storeExportSource (contest-wiring.ts).
      expect(res.statusCode, file).toBe(file.startsWith("board.") ? 501 : 404);
    }
    // The permission is still asked first.
    expect((await get(`${CONTEST}/events.csv`, tokens["content_reviewer"]!, skeletons)).statusCode).toBe(403);
    expect(audited).toHaveLength(0);
  });
});
