import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { csvText } from "./contest-csv.js";
import type { TableName } from "./contest-downloads.js";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestExportRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** server.ts's staff check behind contestStaff (contest-access.ts): the route's own permission, then a person with contest:read. */
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 429: S.errorResponse } as const;

/** The route, its permission and its contract are final; what it does is lane C5a's (docs/learn/CONTEST.md §8.2). */
const notBuilt = (reply: FastifyReply, message = "Proctored contests are being built: this download answers once lane C5a is done (docs/learn/CONTEST.md §8.2).") =>
  reply.code(501).send({ error: "not_built", message });

/** The board is lane C1a's (contest-board.ts): until it is given to the downloads, its files are not made. */
const BOARD_LATER = "The board's download answers once the contest's board is built (docs/learn/CONTEST.md §8.2, lane C1a).";

/**
 * What a contest store says while it is still its lane's skeleton (store/src/contest-store.ts and its siblings, until
 * lanes C1a-C1c land): the downloads are built, the records they read are not yet, and the answer is 501 not_built
 * rather than a server error.
 */
const STORE_NOT_BUILT = /is not built yet \(docs\/learn\/CONTEST\.md §8\.2, lane (C\w+)\)/;

const storeLater = (error: unknown): string | null => {
  const lane = error instanceof Error ? STORE_NOT_BUILT.exec(error.message)?.[1] : undefined;
  return lane === undefined ? null : `This download answers once the contest's records are built (docs/learn/CONTEST.md §8.2, lane ${lane}).`;
};

const CSV = "text/csv: UTF-8 with a byte-order mark, times in IST, every cell safe from spreadsheet formulas.";
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const PDF = "application/pdf";
const ZIP = "application/zip";

/**
 * Who may take which file away (docs/learn/CONTEST.md §5.1): `contest:export` for the records (board, registrations,
 * submissions without code, similarity, cases); `contest:export_evidence` for the evidence (photos, events, addresses,
 * code, the audit, a candidate's report). Both a person's, with two-step sign-in; every download is audited.
 */
const RECORDS: Permission = "contest:export";
const EVIDENCE: Permission = "contest:export_evidence";

/** What a download is made of: a table (as CSV, or the board's as a workbook), a ZIP, or a candidate's report. */
type Make = { readonly table: TableName; readonly workbook?: boolean } | { readonly archive: "code" | "data" } | { readonly report: true };

interface Download {
  readonly path: string;
  readonly summary: string;
  readonly description: string;
  readonly type: string;
  readonly permission: Permission;
  readonly candidate?: boolean;
  readonly make: Make;
}

const DOWNLOADS: readonly Download[] = [
  { path: "board.csv", summary: "The final board, as CSV", description: "Unfrozen, a column for each problem.", type: CSV, permission: RECORDS, make: { table: "board" } },
  { path: "board.xlsx", summary: "The final board, as an Excel workbook", description: "Unfrozen, a column for each problem, times in IST.", type: XLSX, permission: RECORDS, make: { table: "board", workbook: true } },
  { path: "registrations.csv", summary: "Registrations, as CSV", description: "Each registration with its system check and state.", type: CSV, permission: RECORDS, make: { table: "registrations" } },
  { path: "submissions.csv", summary: "Every submission, as CSV", description: "Verdicts, times and each test's letter; not the code.", type: CSV, permission: RECORDS, make: { table: "submissions" } },
  { path: "similarity.csv", summary: "Similarity pairs and their decisions, as CSV", description: "Each pair, its kind and who decided what.", type: CSV, permission: RECORDS, make: { table: "similarity" } },
  { path: "integrity.csv", summary: "Integrity cases and appeals, as CSV", description: "Each case with its decision, countersign, notice and appeal.", type: CSV, permission: RECORDS, make: { table: "integrity" } },
  { path: "clarifications.csv", summary: "Questions and answers, as CSV", description: "Every clarification and its answer, with who answered.", type: CSV, permission: RECORDS, make: { table: "clarifications" } },
  { path: "announcements.csv", summary: "Announcements, as CSV", description: "Everything said to everyone, and by whom.", type: CSV, permission: RECORDS, make: { table: "announcements" } },
  {
    path: "events.csv",
    summary: "Every proctoring event, as CSV",
    description: "Up to 200,000 rows (and about 32 MB of events) here; more answers 409 use_export_job (POST /contests/{contestId}/exports).",
    type: CSV,
    permission: EVIDENCE,
    make: { table: "events" },
  },
  { path: "audit.csv", summary: "The audit log's lines about this contest, as CSV", description: "Every staff action on the contest, its exam and its attempts.", type: CSV, permission: EVIDENCE, make: { table: "audit" } },
  {
    path: "code.zip",
    summary: "Every submission's code, with the records, as a ZIP",
    description: "Streamed now: code by candidate and problem, the playback, and the CSVs. Over 200 MB answers 409 use_export_job.",
    type: ZIP,
    permission: EVIDENCE,
    make: { archive: "code" },
  },
  {
    path: "data.zip",
    summary: "Every record, as CSVs in a ZIP",
    description: "Streamed now: board, registrations, submissions, events, devices (the addresses and browsers as they were), warnings, pauses, clarifications, cases. Over 200 MB, or more events than events.csv takes, answers 409 use_export_job before any byte.",
    type: ZIP,
    permission: EVIDENCE,
    make: { archive: "data" },
  },
  {
    path: "candidates/:attemptId/report.pdf",
    summary: "One candidate's report, as a PDF",
    description: "Identity, photos with their times, the event timeline, every submission with its code, similarity pairs and cases; the address and browser as they were. Over 10 MB the rest is in the ZIP.",
    type: PDF,
    permission: EVIDENCE,
    candidate: true,
    make: { report: true },
  },
];

/**
 * The downloads made at once (docs/learn/CONTEST.md §5.2 #40-#47, #88, §5.12): the CSVs and the workbook, a
 * candidate's PDF report, and the code and data ZIPs streamed on request. A ZIP with photos is a background job
 * (contest-export-job-routes.ts). The copy downloaded is the downloader's to keep safe: Parikshaa cannot erase it.
 */
export function registerContestExportRoutes(routes: Routes, deps: ContestExportRouteDeps): void {
  const { staff } = deps;

  for (const download of DOWNLOADS) {
    routes.get(
      `/contests/:contestId/${download.path}`,
      {
        schema: {
          tags: CONTESTS,
          summary: download.summary,
          description: `${download.description} Needs ${download.permission}; audited as contest.exported.`,
          security: SECURED,
          params: download.candidate === true ? C.contestAttemptParams : C.contestParams,
          response: { 200: C.fileResponse(download.type), ...refusals },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, download.permission);
        if (actor === null) return;
        const downloads = deps.contests.downloads;
        if (downloads === undefined) return notBuilt(reply);
        const { contestId } = request.params;
        const make = download.make;
        if ("table" in make && make.table === "board" && !downloads.hasBoard) return notBuilt(reply, BOARD_LATER);
        try {
          if ("table" in make) {
            if (make.workbook === true) {
              const { filename, bytes } = await downloads.boardWorkbook(actor, contestId);
              return attachment(reply, `${filename}.xlsx`, XLSX).send(Buffer.from(bytes));
            }
            const { filename, table } = await downloads.table(actor, contestId, make.table);
            return attachment(reply, `${filename}.csv`, "text/csv; charset=utf-8").send(await csvText(table));
          }
          if ("archive" in make) {
            const { filename, stream } = await downloads.archive(actor, contestId, make.archive);
            return attachment(reply, filename, ZIP).send(stream);
          }
          // The candidate's route has contestAttemptParams: an attempt id is there.
          const attemptId = (request.params as { readonly attemptId?: string }).attemptId ?? "";
          const { filename, bytes } = await downloads.report(actor, contestId, attemptId);
          return attachment(reply, filename, PDF).send(Buffer.from(bytes));
        } catch (error) {
          const later = storeLater(error);
          if (later === null) throw error;
          return notBuilt(reply, later);
        }
      },
    );
  }
}

/** A file to keep, never to cache: its name for the browser's save, and no sniffing of its type. */
function attachment(reply: FastifyReply, filename: string, type: string): FastifyReply {
  const safe = filename.replace(/[^A-Za-z0-9._-]/g, "_");
  return reply
    .header("content-type", type)
    .header("content-disposition", `attachment; filename="${safe}"`)
    .header("cache-control", "private, no-store")
    .header("x-content-type-options", "nosniff");
}
