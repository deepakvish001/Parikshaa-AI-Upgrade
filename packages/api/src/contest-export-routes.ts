import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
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
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this download answers once lane C5a is done (docs/learn/CONTEST.md §8.2)." });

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

interface Download {
  readonly path: string;
  readonly summary: string;
  readonly description: string;
  readonly type: string;
  readonly permission: Permission;
  readonly candidate?: boolean;
}

const DOWNLOADS: readonly Download[] = [
  { path: "board.csv", summary: "The final board, as CSV", description: "Unfrozen, a column for each problem.", type: CSV, permission: RECORDS },
  { path: "board.xlsx", summary: "The final board, as an Excel workbook", description: "Unfrozen, a column for each problem, times in IST.", type: XLSX, permission: RECORDS },
  { path: "registrations.csv", summary: "Registrations, as CSV", description: "Each registration with its system check and state.", type: CSV, permission: RECORDS },
  { path: "submissions.csv", summary: "Every submission, as CSV", description: "Verdicts, times and each test's letter; not the code.", type: CSV, permission: RECORDS },
  { path: "similarity.csv", summary: "Similarity pairs and their decisions, as CSV", description: "Each pair, its kind and who decided what.", type: CSV, permission: RECORDS },
  { path: "integrity.csv", summary: "Integrity cases and appeals, as CSV", description: "Each case with its decision, countersign, notice and appeal.", type: CSV, permission: RECORDS },
  { path: "clarifications.csv", summary: "Questions and answers, as CSV", description: "Every clarification and its answer, with who answered.", type: CSV, permission: RECORDS },
  { path: "announcements.csv", summary: "Announcements, as CSV", description: "Everything said to everyone, and by whom.", type: CSV, permission: RECORDS },
  {
    path: "events.csv",
    summary: "Every proctoring event, as CSV",
    description: "Up to 200,000 rows here; more answers 409 use_export_job (POST /contests/{contestId}/exports).",
    type: CSV,
    permission: EVIDENCE,
  },
  { path: "audit.csv", summary: "The audit log's lines about this contest, as CSV", description: "Every staff action on the contest, its exam and its attempts.", type: CSV, permission: EVIDENCE },
  {
    path: "code.zip",
    summary: "Every submission's code, with the records, as a ZIP",
    description: "Streamed now: code by candidate and problem, the playback, and the CSVs. Over 200 MB answers 409 use_export_job.",
    type: ZIP,
    permission: EVIDENCE,
  },
  {
    path: "data.zip",
    summary: "Every record, as CSVs in a ZIP",
    description: "Streamed now: board, registrations, submissions, events, devices (the addresses and browsers as they were), warnings, pauses, clarifications, cases. Over 200 MB answers 409 use_export_job.",
    type: ZIP,
    permission: EVIDENCE,
  },
  {
    path: "candidates/:attemptId/report.pdf",
    summary: "One candidate's report, as a PDF",
    description: "Identity, photos with their times, the event timeline, every submission with its code, similarity pairs and cases; the address and browser as they were. Over 10 MB the rest is in the ZIP.",
    type: PDF,
    permission: EVIDENCE,
    candidate: true,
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
        if ((await staff(request, reply, download.permission)) === null) return;
        return notBuilt(reply);
      },
    );
  }
}
