import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { CARD_BADGES, CATALOG_KINDS, CODE_LANGS, COVER_MOTIFS, COVER_TONES, SHEET_OPENINGS, TEXT_LANGUAGES } from "@parikshaa/core";
import { textLang } from "./content-view.js";
import { CatalogNodeChanged } from "@parikshaa/store";
import { CatalogRefused, type LearnCatalog } from "./learn-catalog.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";
import { notModified, sendTagged } from "./tagged-reply.js";
import { can, KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnCatalogRouteDeps {
  readonly practice: PracticeService;
  readonly catalog: LearnCatalog;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const OPEN: { learnerAuth: never[] }[] = [];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 501: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });
const slugParams = siteParams.extend({ slug: z.string().min(1).max(41) });
const readingQuery = z.object({ textLang: textLang.optional() });
/** A sheet's code language as the learner asks it: else its own, else the default course's (never two variants of one exercise). */
const sheetLang = z.enum(CODE_LANGS).optional().describe("The code language sheets show their items in (the learner's course's); else a sheet's own, else the default course's.");

/** The seam's answer for a console write a lane has not built yet. */
export const NOT_BUILT = { error: "not_built", message: "This part of the console is not built yet" } as const;

// --- learner shapes (@parikshaa/core learn-catalog.ts) -----------------------------------------------------------

const lang = z.enum(TEXT_LANGUAGES);
const faq = z.array(z.object({ q: z.string(), a: z.string() })).readonly();
const stats = z
  .object({ sections: z.number(), modules: z.number(), lessons: z.number(), problems: z.number(), quizzes: z.number().describe("Lesson quiz questions."), minutes: z.number() })
  .describe("Counted from what is published; minutes may be staff's own.");
const cardBase = {
  slug: z.string(),
  title: z.string(),
  subtitle: z.string(),
  group: z.string().describe("The chip it falls under: track, lang, dsa, cp, sheet or staff's own word."),
  codeLang: z.enum(CODE_LANGS).nullable().describe("Its code language: a lesson or a problem opened in it shows only this language's code."),
  tone: z.enum(COVER_TONES),
  motif: z.enum(COVER_MOTIFS),
  label: z.string(),
  badge: z.enum(CARD_BADGES).nullable(),
  track: z.string().nullable().describe("The track it is filled from; null when filled by hand."),
  stats,
  progress: z.object({ done: z.number(), total: z.number() }).nullable().describe("Signed in: the learner's; signed out: null."),
  live: z.boolean().describe("Has something published; Learn lists only live ones."),
  textLanguage: lang,
  textLanguages: z.array(lang).readonly(),
  pinnable: z.boolean(),
};
export const courseCard = z.object({ ...cardBase, kind: z.literal("course"), from: z.string().nullable(), to: z.string().nullable(), default: z.boolean(), outlined: z.boolean().optional().describe("Has chapters whose lesson is still to come, each with what it will teach (`toCome`): its page opens though it is not `live`.") });
export const sheetCard = z.object({ ...cardBase, kind: z.literal("sheet") });
const widget = z.union([
  z.object({ type: z.literal("topics"), tags: z.array(z.string()).readonly() }),
  z.object({ type: z.literal("companies") }),
  z.object({ type: z.literal("link"), href: z.string(), label: z.string() }),
]);
const roadmapLink = z.object({ slug: z.string(), title: z.string() });

const catalogIndex = z.object({
  hubs: z.array(z.object({ slug: z.string(), title: z.string(), subtitle: z.string(), roadmaps: z.array(roadmapLink).readonly() })).readonly(),
  courses: z.array(courseCard).readonly(),
  sheets: z.array(sheetCard).readonly(),
  default: z.string().nullable().describe("The course Aaj and the bare course page follow while a device has opened none."),
});

const hubView = z.object({
  hub: z.object({ slug: z.string(), title: z.string(), subtitle: z.string(), textLanguage: lang }),
  roadmaps: z.array(roadmapLink).readonly(),
  roadmap: z
    .object({
      slug: z.string(),
      title: z.string(),
      subtitle: z.string(),
      steps: z
        .array(
          z.object({
            id: z.string(),
            title: z.string(),
            subtitle: z.string(),
            optional: z.boolean(),
            badge: z.literal("plus").nullable(),
            cards: z.array(z.union([courseCard, sheetCard, z.object({ kind: z.literal("widget"), widget })])).readonly(),
          }),
        )
        .readonly(),
    })
    .nullable(),
  counts: z
    .object({ learners: z.number().nullable(), problems: z.number().nullable(), lessons: z.number().nullable() })
    .describe("Real counts, each null below the site's floor (never made up)."),
});

const courseDetail = courseCard.extend({
  body: z.string().describe("Markdown: its About."),
  faq,
  sections: z
    .array(
      z.object({
        id: z.string(),
        stage: z.string().nullable(),
        title: z.string(),
        plannedChapters: z.array(z.string()).readonly().describe("The curriculum's chapter slugs it plans in the course's language, in order."),
        modules: z.array(z.string()).readonly(),
        toCome: z
          .array(z.object({ slug: z.string(), title: z.string(), chapters: z.array(z.object({ slug: z.string(), title: z.string() })).readonly() }))
          .readonly()
          .optional()
          .describe("Its chapters whose lesson is not published yet, by module, in order, in English: each has GET …/catalog/chapters/{chapter}. They count in no number."),
      }),
    )
    .readonly(),
  langOnly: z.record(z.string(), z.enum(CODE_LANGS)).describe("Chapters written in one code language: only in that language's courses."),
});

const chapterStep = z.object({ slug: z.string(), title: z.string(), written: z.boolean().describe("Its lesson is published; else it has an outline as this one.") }).nullable();
const chapterView = z.object({
  slug: z.string(),
  title: z.string(),
  track: z.string(),
  course: z.string().nullable().describe("The course asked for, when it has the chapter."),
  stage: z.string(),
  module: z.string(),
  about: z.string().describe("Inline Markdown, in English, as every text here."),
  outcomes: z.array(z.string()).readonly(),
  sections: z.array(z.object({ title: z.string(), detail: z.string(), points: z.array(z.string()).readonly() })).readonly(),
  examples: z.array(z.object({ title: z.string(), idea: z.string() })).readonly(),
  mistakes: z.array(z.string()).readonly(),
  problems: z
    .array(
      z.object({
        kind: z.enum(["problem", "lesson"]),
        slug: z.string(),
        title: z.string(),
        difficulty: z.enum(["easy", "medium", "hard"]).nullable(),
        estMinutes: z.number(),
        status: z.enum(["done", "attempted"]).nullable(),
        locked: z.boolean(),
        languages: z.array(z.string()).readonly(),
      }),
    )
    .readonly()
    .describe("Its published problems, in order; signed in, with the learner's standing."),
  progress: z.object({ done: z.number(), total: z.number() }),
  prev: chapterStep,
  next: chapterStep,
});

const tier = z.union([z.literal(1), z.literal(2), z.literal(3)]);
const sheetItem = z.object({
  kind: z.enum(["problem", "lesson"]),
  slug: z.string(),
  title: z.string(),
  difficulty: z.enum(["easy", "medium", "hard"]).nullable(),
  estMinutes: z.number(),
  status: z.enum(["done", "attempted"]).nullable(),
  locked: z.boolean(),
  languages: z.array(z.string()).readonly(),
  quiz: z.number(),
  topic: z.string().optional().describe("What a problem is about, in a word or two; absent where its tags name no topic."),
  doneOn: z.string().optional().describe("The day (IST) the learner first solved it, or finished the lesson; absent until then."),
  tier: tier.nullable().describe("Its level: its own override, else its difficulty's; null for an item with neither (a lesson), which no level counts."),
  extras: z.object({ video: z.object({ url: z.string() }).nullable(), links: z.array(z.object({ href: z.string(), label: z.string() })).readonly() }),
});
const sheetView = sheetCard.extend({
  body: z.string(),
  faq,
  opening: z.enum(SHEET_OPENINGS).describe("How the sheet opens: the list, or one item at a time (Focus mode)."),
  levels: z.array(z.object({ tier, label: z.string(), done: z.number(), total: z.number() })).readonly().describe("Items by level (every item with a tier), with the site's own level words."),
  sections: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        done: z.number(),
        total: z.number(),
        subsections: z.array(z.object({ id: z.string(), title: z.string(), done: z.number(), total: z.number(), items: z.array(sheetItem).readonly() })).readonly(),
      }),
    )
    .readonly(),
  online: z.number().nullable().describe("Learners on it lately; null below the floor or while not counted."),
  next: z.object({ kind: z.enum(["problem", "lesson"]), slug: z.string(), title: z.string() }).nullable(),
});

// --- staff shapes ------------------------------------------------------------------------------------------------

const translations = z.record(z.string(), z.object({ title: z.string().optional(), subtitle: z.string().optional(), body: z.string().optional(), faq: faq.optional() }));
const staffNode = z.object({
  id: z.string(),
  kind: z.enum(CATALOG_KINDS),
  parentId: z.string().nullable(),
  slug: z.string().nullable(),
  position: z.number(),
  textLanguage: lang,
  title: z.string(),
  subtitle: z.string(),
  body: z.string(),
  translations,
  meta: z.record(z.string(), z.unknown()),
  source: z.record(z.string(), z.unknown()).nullable(),
  published: z.boolean(),
  version: z.number().describe("0: the built-in catalog, not saved. A save names the version it read."),
  updatedBy: z.string(),
  updatedAt: z.string(),
});
const staffCatalog = z.object({
  nodes: z.array(staffNode).readonly(),
  cards: z.array(z.object({ stepId: z.string(), position: z.number(), targetId: z.string().nullable(), widget: widget.nullable() })).readonly(),
  items: z
    .array(
      z.object({
        nodeId: z.string(),
        position: z.number(),
        problemId: z.string().nullable(),
        lessonId: z.string().nullable(),
        tier: tier.nullable(),
        extras: z.object({ video: z.object({ url: z.string() }).nullable(), links: z.array(z.object({ href: z.string(), label: z.string() })).readonly() }),
      }),
    )
    .readonly(),
  missing: z.record(z.string(), z.array(lang).readonly()).describe("Per node, the content language it still lacks (Hinglish)."),
  builtIn: z.boolean().describe("The site has no rows: Learn serves the built-in launch catalog."),
});

/** A node as a person writes it: checked whole by the service (catalogNodeProblems), a 422 naming every problem. */
const nodeBody = z.object({
  kind: z.enum(CATALOG_KINDS),
  parentId: z.string().max(64).nullable().optional(),
  slug: z.string().max(41).nullable().optional(),
  textLanguage: lang,
  title: z.string(),
  subtitle: z.string().optional(),
  body: z.string().optional(),
  translations: z.unknown().optional(),
  meta: z.unknown().optional(),
  source: z.unknown().optional(),
});
const idParams = z.object({ id: z.string().min(1).max(64) });
const versionBody = z.object({ version: z.number().int().min(1) });

/** Learn's catalog (migration 0099): what learners read, and the console's builder. */
export function registerLearnCatalogRoutes(routes: Routes, deps: LearnCatalogRouteDeps): void {
  const { practice, catalog, staff, bearer } = deps;
  const siteOf = async (request: FastifyRequest) => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };
  const maybeLearner = (site: Awaited<ReturnType<typeof siteOf>>, request: FastifyRequest) => practice.learner(site, bearer(request) ?? undefined);
  /** The person, with the permission; a key is refused (the catalog is written by people). */
  const person = async (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission)): Promise<Actor | null> => {
    const actor = await staff(request, reply, permission);
    if (actor === null) return null;
    if (actor.kind !== "user") {
      await reply.code(403).send(KEYS_UPLOAD_INSTEAD);
      return null;
    }
    return actor;
  };

  routes.get(
    "/practice/:site/catalog",
    {
      schema: {
        tags: PRACTICE,
        summary: "Learn's catalog: hubs, courses and sheets",
        description: "Open. Every course and sheet with its size and, signed in, the learner's progress; Learn lists the `live` ones. A site with no catalog of its own gets the built-in launch catalog. With `textLang`, titles in that language where they have it.",
        security: OPEN,
        params: siteParams,
        querystring: readingQuery.extend({ lang: sheetLang }),
        response: { 200: catalogIndex, 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendTagged(request, reply, await catalog.index(site, await maybeLearner(site, request), { textLang: request.query.textLang, codeLang: request.query.lang }));
    },
  );

  routes.get(
    "/practice/:site/catalog/hubs/:slug",
    {
      schema: {
        tags: PRACTICE,
        summary: "A hub: its roadmaps (tabs) and one roadmap's timeline",
        description: "Open. `roadmap`: which tab; the first when absent. Counts are null below the site's floor.",
        security: OPEN,
        params: slugParams,
        querystring: readingQuery.extend({ roadmap: z.string().min(1).max(41).optional(), lang: sheetLang }),
        response: { 200: hubView, 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendTagged(request, reply, await catalog.hub(site, request.params.slug, request.query.roadmap, await maybeLearner(site, request), { textLang: request.query.textLang, codeLang: request.query.lang }));
    },
  );

  routes.get(
    "/practice/:site/catalog/courses/:slug",
    {
      schema: {
        tags: PRACTICE,
        summary: "A course: its card, About, FAQ and sections",
        description: "Open. Its items and the learner's standing come from GET /practice/:site/tracks/:track, laid out by these sections.",
        security: OPEN,
        params: slugParams,
        querystring: readingQuery,
        response: { 200: courseDetail, 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendTagged(request, reply, await catalog.course(site, request.params.slug, await maybeLearner(site, request), { textLang: request.query.textLang }));
    },
  );

  routes.get(
    "/practice/:site/catalog/chapters/:chapter",
    {
      schema: {
        tags: PRACTICE,
        summary: "A chapter whose lesson is still to come: what it will teach, and its problems",
        description:
          "Open. Only while the chapter's lesson is not published on a site that publishes its track; else 404 (the lesson is then GET /practice/:site/lessons/:lesson, at the same slug). `course`: the course it is read in, for its problems' code language and the chapters before and after. `textLang`: the problems' titles.",
        security: OPEN,
        params: siteParams.extend({ chapter: z.string().min(1).max(120) }),
        querystring: readingQuery.extend({ course: z.string().min(1).max(41).optional() }),
        response: { 200: chapterView, 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendTagged(request, reply, await catalog.chapter(site, request.params.chapter, request.query.course, await maybeLearner(site, request), { textLang: request.query.textLang }));
    },
  );

  routes.get(
    "/practice/:site/catalog/sheets/:slug",
    {
      schema: {
        tags: PRACTICE,
        summary: "A sheet: sections, sub-sections and items, by level",
        description:
          "Open; signed in, with the learner's standing, Plus locks and next item. In one code language (`lang`, else the sheet's own, else the default course's, named in `codeLang`): a track's C++ and Java variants of an exercise are never both in it.",
        security: OPEN,
        params: slugParams,
        querystring: readingQuery.extend({ lang: sheetLang }),
        response: { 200: sheetView, 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendTagged(request, reply, await catalog.sheet(site, request.params.slug, await maybeLearner(site, request), { textLang: request.query.textLang, codeLang: request.query.lang }));
    },
  );

  // --- the console ----------------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/catalog",
    {
      schema: {
        tags: ADMIN,
        summary: "Learn's catalog, whole, for the console's builder",
        description: "`content:read`, people only. Every node in every state and language, with the Hinglish it still lacks. A site with no rows gets the built-in catalog (`builtIn`).",
        security: STAFF,
        response: { 200: staffCatalog, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await catalog.staffTree(actor.orgId));
    },
  );

  /**
   * A console write: the person (never a key) with `content:edit`, or `content:publish` for a reviewer, whose role
   * has no edit (map-catalog §3.4); the service then asks what the node's state needs (`CatalogRefused`: 403 with
   * why). A version someone saved past: 409 `stale`.
   */
  const writer = (request: FastifyRequest, reply: FastifyReply) => person(request, reply, (actor) => (can(actor, "content:edit") ? "content:edit" : "content:publish"));
  const answer = async <T>(reply: FastifyReply, status: number, work: () => Promise<T>) => {
    try {
      const result = await work();
      return status === 204 ? reply.code(204).send() : reply.code(status).send(result);
    } catch (error) {
      if (error instanceof CatalogRefused) return reply.code(403).send(error.refusal);
      if (error instanceof CatalogNodeChanged) return reply.code(409).send({ error: "stale", message: error.message });
      throw error;
    }
  };
  const nodeView = { 200: staffNode, 201: staffNode, ...refusals };

  routes.post(
    "/practice-admin/catalog/nodes",
    {
      schema: {
        tags: ADMIN,
        summary: "Make a catalog node",
        description:
          "`content:edit` (made unpublished, last among its siblings), people only. 422 names every problem; 409 `slug_taken`; 409 `not_configured` while the site has no rows (copy the launch catalog first: one draft node would replace it for learners). Audit `learn.catalog_node_created`.",
        security: STAFF,
        body: nodeBody,
        response: nodeView,
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 201, () => catalog.createNode(actor, request.body));
    },
  );

  routes.put(
    "/practice-admin/catalog/nodes/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "Change a catalog node",
        description: "`content:edit` while it is unpublished, `content:publish` once published. Its kind and parent stay (move it instead). With the `version` it was read at: 409 `stale`. Audit `learn.catalog_node_changed`.",
        security: STAFF,
        params: idParams,
        body: nodeBody.extend({ version: z.number().int().min(1) }),
        response: nodeView,
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      const { version, ...input } = request.body;
      return answer(reply, 200, () => catalog.saveNode(actor, request.params.id, input, version));
    },
  );

  for (const [action, summary] of [
    ["publish", "Publish a catalog node (its children stay as they are)"],
    ["unpublish", "Unpublish a catalog node"],
  ] as const)
    routes.post(
      `/practice-admin/catalog/nodes/:id/${action}`,
      { schema: { tags: ADMIN, summary, description: `\`content:publish\` (two-step sign-in). 409 \`stale\`. Audit \`learn.catalog_node_${action}ed\`.`, security: STAFF, params: idParams, body: versionBody, response: nodeView } },
      async (request, reply) => {
        const actor = await person(request, reply, "content:publish");
        if (actor === null) return;
        return answer(reply, 200, () => catalog.publishNode(actor, request.params.id, action === "publish", request.body.version));
      },
    );

  routes.put(
    "/practice-admin/catalog/nodes/:id/children",
    {
      schema: {
        tags: ADMIN,
        summary: "Reorder a node's children (one drop)",
        description: "`content:edit` under an unpublished parent, `content:publish` under a published one. `order`: every child's id once (else 422); `version`: the parent's. Audit `learn.catalog_node_reordered`.",
        security: STAFF,
        params: idParams,
        body: z.object({ order: z.array(z.string().min(1).max(64)).max(500), version: z.number().int().min(1) }),
        response: nodeView,
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 200, () => catalog.orderChildren(actor, request.params.id, request.body.order, request.body.version));
    },
  );

  routes.post(
    "/practice-admin/catalog/nodes/:id/move",
    {
      schema: {
        tags: ADMIN,
        summary: "Move a node under another parent",
        description: "`content:edit`, or `content:publish` when the node or either parent is published. The new parent must take the node's kind, and never be the node or under it (422).",
        security: STAFF,
        params: idParams,
        body: z.object({ parentId: z.string().min(1).max(64), position: z.number().int().min(0), version: z.number().int().min(1) }),
        response: nodeView,
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 200, () => catalog.moveNode(actor, request.params.id, request.body.parentId, request.body.position, request.body.version));
    },
  );

  routes.put(
    "/practice-admin/catalog/order",
    {
      schema: {
        tags: ADMIN,
        summary: "Reorder the hubs, the courses or the sheets",
        description: "The Courses page's order. `content:edit`, or `content:publish` once one of the kind is published. `order`: every one of the kind once (else 422). `was`: the order the screen read; 409 `stale` when it is no longer the order, so a newer order is never overwritten. Audit `learn.catalog_node_reordered`.",
        security: STAFF,
        body: z.object({ kind: z.enum(["hub", "course", "sheet"]), order: z.array(z.string().min(1).max(64)).max(500), was: z.array(z.string().min(1).max(64)).max(500) }),
        response: { 200: staffCatalog, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 200, () => catalog.orderRoots(actor, request.body.kind, request.body.order, request.body.was));
    },
  );

  routes.put(
    "/practice-admin/catalog/steps/:id/cards",
    {
      schema: {
        tags: ADMIN,
        summary: "Set a roadmap step's cards",
        description: "`content:edit` (`content:publish` on a published step). The whole list: a course or a sheet by id, or a widget; at most 12.",
        security: STAFF,
        params: idParams,
        body: z.object({ cards: z.array(z.union([z.object({ targetId: z.string().min(1).max(64) }), z.object({ widget: z.unknown() })])).max(12) }),
        response: { 200: staffCatalog.shape.cards, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 200, () => catalog.setCards(actor, request.params.id, request.body.cards));
    },
  );

  routes.put(
    "/practice-admin/catalog/nodes/:id/items",
    {
      schema: {
        tags: ADMIN,
        summary: "Set a hand-picked section's items",
        description: "`content:edit` (`content:publish` on a published section). The whole list, at most 500: a problem or a lesson by id, a tier override, resources. Only a hand-picked section or sub-section (no stage or module).",
        security: STAFF,
        params: idParams,
        body: z.object({
          items: z
            .array(z.object({ problemId: z.string().min(1).max(200).optional(), lessonId: z.string().min(1).max(200).optional(), tier: tier.nullable().optional(), extras: z.unknown().optional() }))
            .max(500),
        }),
        response: { 200: staffCatalog.shape.items, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await writer(request, reply);
      if (actor === null) return;
      return answer(reply, 200, () => catalog.setItems(actor, request.params.id, request.body.items));
    },
  );

  routes.delete(
    "/practice-admin/catalog/nodes/:id",
    { schema: { tags: ADMIN, summary: "Delete a catalog node and everything under it", description: "`content:delete` (two-step sign-in). Audit `learn.catalog_node_deleted`.", security: STAFF, params: idParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await person(request, reply, "content:delete");
      if (actor === null) return;
      return answer(reply, 204, () => catalog.deleteNode(actor, request.params.id));
    },
  );

  routes.post(
    "/practice-admin/catalog/seed",
    {
      schema: {
        tags: ADMIN,
        summary: "Copy the built-in launch catalog into this site's rows",
        description: "`content:publish`. Idempotent: a slug already there is kept with what is under it. From then on the site's rows are what Learn serves. Audit `learn.catalog_seeded`.",
        security: STAFF,
        body: z.object({ template: z.literal("dsa-cp-launch") }),
        response: { 200: staffCatalog, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:publish");
      if (actor === null) return;
      return answer(reply, 200, () => catalog.seed(actor));
    },
  );

  // ---- TP1 L1 ----
  // ---- end L1 ----
}
