import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { UploadDetail, UploadSummary } from "@parikshaa/store";
import { BUNDLE_LIMITS } from "./content-bundle.js";
import { INTAKE_LIMITS, type ContentUploads } from "./content-uploads.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContentRouteDeps {
  readonly uploads: ContentUploads;
  readonly service: ExamService;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

/**
 * Who may read upload reports: a person with `content:read`; an API key with
 * `content:edit` (a `content_editor` key), its own uploads only (D31).
 */
const readsReports = (actor: Actor): Permission => (actor.kind === "api_key" ? "content:edit" : "content:read");
const ownsReport = (actor: Actor, upload: UploadSummary): boolean => actor.kind === "user" || upload.createdBy.id === actor.id;

const ADMIN = ["Practice (staff)"];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 413: S.errorResponse, 422: S.errorResponse } as const;

const gateProblem = z.object({ gate: z.string().describe("The gate that found it: schema, rules, duplicate, version, generator, reference, wrong, starter, solver, runner…"), message: z.string() });
const author = z.object({ id: z.string(), name: z.string() });
const counts = z.object({ total: z.number(), pending: z.number(), checking: z.number(), passed: z.number(), failed: z.number(), skipped: z.number() });
const summary = z.object({
  id: z.string(),
  bundleId: z.string(),
  bundleVersion: z.number(),
  title: z.string(),
  fileName: z.string(),
  bytes: z.number(),
  state: z.enum(["checking", "done"]).describe("checking: items still wait for, or are on, the code runner."),
  source: z.enum(["console", "repo"]).describe("console: uploaded here. repo: imported from the repository (content-import-cli, docs/STAGING.md)."),
  gates: z
    .enum(["full", "produce"])
    .describe("full: every runner gate. produce: only the tests and expected outputs, for repository content its lane validated already (never a console upload)."),
  createdBy: author,
  createdAt: z.string(),
  finishedAt: z.string().nullable(),
  counts,
  published: z.number().describe("Items of this upload whose version is live on Learn now."),
});
const itemReport = z.object({
  position: z.number(),
  namespace: z.enum(["problem", "lesson"]),
  slug: z.string(),
  type: z.string(),
  version: z.number(),
  hash: z.string().describe("SHA-256 of the item's canonical JSON, $file references resolved."),
  title: z.string(),
  status: z.enum(["pending", "checking", "passed", "failed", "skipped"]).describe("passed: kept as a draft. failed: not kept; problems say why. skipped: this version and content are kept already."),
  problems: z.array(gateProblem).readonly(),
  warnings: z.array(z.string()).readonly().describe("For the reviewer: what to look at, and what was not checked yet."),
  checkedAt: z.string().nullable(),
  languages: z
    .array(z.string())
    .readonly()
    .describe("The item's languages: its own first (text_language), then those it has a translation in, e.g. [\"en\", \"hi-Latn\"]. Empty when it could not be read."),
  current: z
    .object({
      version: z.number(),
      hash: z.string(),
      state: z.enum(["draft", "published"]),
      publishedVersion: z.number().nullable(),
      publishedHash: z.string().nullable().describe("The live version's hash: which content of that version learners see."),
      uploadId: z.string(),
    })
    .nullable()
    .describe("What is kept under this slug now: the current version, and which version is live."),
});
const detail = summary.extend({
  manifest: z.unknown().describe("The bundle's manifest, as uploaded."),
  problems: z.array(gateProblem).readonly().describe("What is wrong with the bundle as a whole."),
  items: z.array(itemReport).readonly(),
});
const key = z.object({ namespace: z.enum(["problem", "lesson"]), slug: z.string().min(1).max(200) });

const toSummary = (u: UploadSummary) => u;
const toDetail = (u: UploadDetail) => ({ ...u, manifest: u.manifest });

/**
 * The console's bulk content upload (tracker plan row 141, part B): a bundle
 * in, each item checked by machine and kept as a draft, then published by a
 * reviewer. Under `/practice-admin/content`.
 */
export function registerContentRoutes(routes: Routes, deps: ContentRouteDeps): void {
  const { uploads, service, staff } = deps;

  routes.post(
    "/practice-admin/content/uploads",
    {
      // A 20 MiB file, base64, in JSON.
      bodyLimit: Math.ceil((BUNDLE_LIMITS.fileBytes * 4) / 3) + 64 * 1024,
      schema: {
        tags: ADMIN,
        summary: "Upload a content bundle: each item is checked, and one that passes is kept as a draft",
        description: `A bundle (docs/content/CONTENT-FORMAT.md): one JSON file, or a ZIP of a folder with manifest.json at its root. The schema, rules, version and duplicate checks run at once and are in the answer; the code runner's gates run after it, a few items at a time in the judge's content lane: read the upload again until its state is done. Nothing is shown on Learn until it is published. Refused as busy (429) past ${INTAKE_LIMITS.uploadsPerHour} console uploads an hour for the organisation, or when it would leave more than ${INTAKE_LIMITS.waiting} of its items waiting for their checks (the repository import's included).`,
        security: STAFF,
        body: z
          .object({
            name: z.string().trim().min(1).max(200).describe("The file's name, as chosen."),
            file: z.string().min(1).describe("The file's bytes, base64. At most 20 MiB."),
          })
          .strict()
          .describe("Nothing else: an upload from the console always gets every gate."),
        response: { 201: detail, ...refusals, 429: S.errorResponse },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const bytes = Buffer.from(request.body.file, "base64");
      const upload = await uploads.upload({ orgId: actor.orgId, id: actor.id, name: actor.name }, { name: request.body.name, bytes });
      await service.recordAudit(actor, "practice.content_uploaded", upload.id, { bundle: upload.bundleId, version: upload.bundleVersion, items: upload.counts.total, failed: upload.counts.failed });
      return reply.code(201).send(toDetail(upload));
    },
  );

  routes.get(
    "/practice-admin/content/uploads",
    { schema: { tags: ADMIN, summary: "Content uploads, newest first", security: STAFF, response: { 200: z.object({ uploads: z.array(summary).readonly() }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, readsReports);
      if (actor === null) return;
      return reply.send({ uploads: (await uploads.list(actor.orgId)).filter((u) => ownsReport(actor, u)).map(toSummary) });
    },
  );

  routes.get(
    "/practice-admin/content/uploads/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "One content upload: its progress and each item's report",
        security: STAFF,
        params: z.object({ id: z.string().min(1).max(80) }),
        response: { 200: detail, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, readsReports);
      if (actor === null) return;
      const upload = await uploads.detail(actor.orgId, request.params.id);
      // Another key's upload is not there, as far as this key can tell.
      if (!ownsReport(actor, upload)) return reply.code(404).send({ error: "not_found", message: "No such upload" });
      return reply.send(toDetail(upload));
    },
  );

  routes.post(
    "/practice-admin/content/publish",
    {
      schema: {
        tags: ADMIN,
        summary: "Publish an upload's drafts to Learn",
        description:
          "The items named, or, without items, every item of the upload that passed. Each is published as the version that upload brought: written to the practice site's problems or lessons (a lesson's quiz and hands-on tasks as problems), placed in its track, and shown to learners. Projects and system design cases stay drafts: Learn has no page for them yet. An item is refused, with the reason, when it did not pass, a later upload changed it, it is live already, or the publish rules refuse it (`code`: needs_platform, a part Learn cannot show yet; premium_unsupported, a premium problem, or a premium lesson with a quiz or hands-on tasks, before problems can be locked; placement_tier, a lesson whose tier disagrees with its place among the free modules); the others are published. A reserved problem (`reserved: true`) stays hidden from every list: learners meet it in a stage test alone, and the manifest's tests are written once all their problems are on the site.",
        security: STAFF,
        body: z.object({ upload: z.string().min(1).max(80), items: z.array(key).min(1).max(600).optional() }),
        response: {
          200: z.object({
            published: z.array(key.extend({ version: z.number() })).readonly(),
            refused: z
              .array(
                key.extend({
                  message: z.string(),
                  code: z
                    .enum(["needs_platform", "premium_unsupported", "placement_tier"])
                    .optional()
                    .describe("When the publish rules refused it: needs_platform (Learn cannot show a part of it yet), premium_unsupported (a premium problem, or a premium lesson whose quiz and hands-on tasks would be problems: problems have no lock yet), placement_tier (a lesson's tier against its place in the track). Absent for the other reasons."),
                }),
              )
              .readonly(),
            stageTests: z
              .object({ saved: z.array(z.string()).readonly(), warnings: z.array(z.string()).readonly(), retired: z.array(z.string()).readonly().optional().describe("Closed: the manifest names them no more. Absent for none.") })
              .optional()
              .describe("The timed tests the upload's manifest declares: the ids in place now, and why each other one is left out (a problem of it not on the site yet, or not reserved; or a newer upload has said what it is). Absent for a manifest that says nothing of tests."),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const result = await uploads.publish({ orgId: actor.orgId, id: actor.id, name: actor.name }, request.body.upload, request.body.items);
      await service.recordAudit(actor, "practice.content_published", request.body.upload, {
        published: result.published.length,
        refused: result.refused.length,
        items: result.published.map((p) => `${p.namespace}:${p.slug}@${p.version}`).slice(0, 100),
      });
      return reply.send(result);
    },
  );
}
