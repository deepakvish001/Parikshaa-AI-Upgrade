import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { LEGAL_PAGE_IDS, LEGAL_PAGES, PUBLIC_PAGE_IDS, type BlogDraft, type LegalPageId, type PublicPage } from "@parikshaa/core";
import { BlogSlugTaken, HallEntryChanged, PublicChanged, type PracticeSite } from "@parikshaa/store";
import { POSTS_PER_PAGE, type HtmlAnswer, type LearnPublic } from "./learn-public.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { etagOf } from "./public-html.js";
import { publicFont } from "./public-fonts.js";
import { RateLimiter } from "./rate-limit.js";
import { can } from "./staff-auth.js";

/**
 * Landing, blog, pricing, referral, hall of fame (TP8): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane H's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches.
 *
 * Beside them, the pages the server writes as HTML (public-html.ts), which are not the API's and not in its document:
 * `/site/<site>`, its `/blog`, `/blog/<post>`, `/pricing`, `/hall-of-fame`, `/terms`, `/privacy-policy`,
 * `/refund-policy` and `/sitemap.xml`; and, on a server whose
 * `ROOT_SITE` names a site, the same at the address itself with `/robots.txt`. Vercel hands these paths to the API
 * (vercel-output.ts); a server that serves the clients itself answers them here.
 */

/** Pages and posts read per address. A page is drawn at most once per PAGE_CACHE_MS, so this only stops a loop. */
export const PUBLIC_LIMIT = { perSecond: 5, burst: 60 } as const;
/** What Learn's own screens read, per address: a whole campus may stand behind one, and a search asks as it is typed. */
export const SCREEN_LIMIT = { perSecond: 20, burst: 200 } as const;

const text = z.object({ en: z.string() });
const seo = z.object({ title: text, description: text });
const pageSchema = z.object({
  seo,
  sections: z.array(
    z.object({
      id: z.string(),
      on: z.boolean(),
      eyebrow: text,
      title: text,
      body: text.describe("Markdown."),
      buttons: z.array(z.object({ label: text, to: z.string() })),
      items: z.array(z.object({ tag: text, title: text, body: text, to: z.string(), code: z.string(), free: z.string(), plus: z.string(), asked: z.string() })),
    }),
  ),
  referral: z.object({ friendPercent: z.number(), rewardPercent: z.number(), holdDays: z.number(), newAccountDays: z.number(), monthlyCap: z.number() }).nullable(),
});
/** The response schemas want mutable arrays; the core's shapes are read-only. */
const sent = (page: PublicPage) => page as unknown as z.infer<typeof pageSchema>;
/** For its visitors: without the sections staff have switched off. */
const open = (page: PublicPage) => sent({ ...page, sections: page.sections.filter((s) => s.on) });

const card = z.object({
  slug: z.string(),
  title: text,
  summary: text,
  tags: z.array(z.string()),
  author: z.string(),
  minutes: z.number(),
  featured: z.boolean(),
  publishedAt: z.string(),
  updatedAt: z.string(),
  views: z.number().nullable().describe("Reads; null below the site's floor."),
});
type Card = z.infer<typeof card>;

const pageId = z.enum(PUBLIC_PAGE_IDS);
const pageParams = z.object({ page: pageId });
const postParams = z.object({ id: z.string().min(1).max(64) });
const storyParams = z.object({ story: z.string().min(1).max(80) });
const version = z.number().int().min(0).max(1_000_000_000);
const saved = z.object({
  id: pageId,
  draft: pageSchema,
  live: pageSchema.nullable(),
  version: z.number(),
  liveVersion: z.number().nullable(),
  updatedBy: z.string(),
  updatedAt: z.string().nullable(),
  publishedBy: z.string().nullable(),
  publishedAt: z.string().nullable(),
});
const postRow = z.object({
  id: z.string(),
  slug: z.string(),
  title: text,
  tags: z.array(z.string()),
  featured: z.boolean(),
  live: z.boolean(),
  changed: z.boolean().describe("Saved since it was published."),
  version: z.number(),
  views: z.number(),
  publishedAt: z.string().nullable(),
  updatedBy: z.string(),
  updatedAt: z.string(),
});
const blogDraft = z.object({ slug: z.string(), title: text, summary: text, body: text, tags: z.array(z.string()), author: z.string(), featured: z.boolean(), seo });
const rewardState = z.enum(["pending", "due", "paid", "void"]);
const reward = { amountPaise: z.number(), state: rewardState, earnedAt: z.string(), dueAt: z.string(), note: z.string() };
/** Large enough for a page's words; the exact limits are core's (readPublicPage, readBlogDraft). */
const BODY_LIMIT = 700_000;

export function registerLearnPublicRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnPublic): void {
  const guard = laneGuards(deps);
  const { base, staff } = deps;
  const limited = (limiter: RateLimiter) => async (request: FastifyRequest, reply: FastifyReply): Promise<boolean> => {
    const got = limiter.take(request.ip);
    if (!got.ok) await reply.code(429).header("retry-after", String(got.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${got.retryAfterSeconds}s` });
    return got.ok;
  };
  const allowed = limited(new RateLimiter(PUBLIC_LIMIT));
  const screenAllowed = limited(new RateLimiter(SCREEN_LIMIT));
  const stale = async <T>(reply: FastifyReply, act: () => Promise<T>): Promise<T | null> => {
    try {
      return await act();
    } catch (error) {
      if (error instanceof PublicChanged || error instanceof HallEntryChanged) await reply.code(409).send({ error: "stale", message: error.message });
      else if (error instanceof BlogSlugTaken) await reply.code(409).send({ error: "slug_taken", message: error.message });
      else throw error;
      return null;
    }
  };

  // --- learners --------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/blog",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The blog's published posts",
        description: `Open, limited per address. ${POSTS_PER_PAGE} from \`offset\`, newest first, without their text; \`q\` looks in the title, the summary and the topics. 403 \`off\` while the screen \`blog\` is off.`,
        security: LANE_OPEN,
        params: laneSite,
        querystring: z.object({ q: z.string().max(80).optional(), tag: z.string().max(30).optional(), offset: z.coerce.number().int().min(0).max(1000).optional() }),
        response: { 200: z.object({ page: pageSchema, posts: z.array(card), total: z.number(), tags: z.array(z.string()) }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await screenAllowed(request, reply))) return;
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "blog", reply))) return;
      const { q, tag, offset } = request.query;
      const [page, list] = await Promise.all([lane.words(site.orgId, "blog"), lane.posts(site, { ...(q === undefined ? {} : { q }), ...(tag === undefined ? {} : { tag }), ...(offset === undefined ? {} : { offset }) })]);
      return reply.send({ page: open(page), posts: list.posts as unknown as Card[], total: list.total, tags: list.tags });
    },
  );

  routes.get(
    "/practice/:site/blog/:slug",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "One published post",
        description: "Open, limited per address. Markdown; up to three more to read. Counts a reader once in six hours. 403 `off` while the screen `blog` is off.",
        security: LANE_OPEN,
        params: laneSite.extend({ slug: z.string().min(1).max(80) }),
        response: { 200: z.object({ card, body: text, next: z.array(card) }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await allowed(request, reply))) return;
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "blog", reply))) return;
      const post = await lane.post(site, request.params.slug);
      if (post === null) return reply.code(404).send({ error: "not_found", message: "No such post" });
      await lane.read(site, request.params.slug, request.ip);
      return reply.send({ card: post.card as unknown as Card, body: post.body, next: post.next as unknown as Card[] });
    },
  );

  routes.get(
    "/practice/:site/pricing",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The pricing page's words",
        description: "Open, limited per address. The plans and their prices are `GET /practice/:site/plus`. Signed in, `callback`: the learner's own open request to be rung. 403 `off` while the screen `pricing` is off.",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: z.object({ page: pageSchema, callback: z.object({ phone: z.string(), askedAt: z.string() }).nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await screenAllowed(request, reply))) return;
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "pricing", reply))) return;
      const { page, callback } = await lane.pricing(site, await guard.visitor(site, request));
      return reply.header("cache-control", "private, no-store").send({ page: open(page), callback });
    },
  );

  routes.get(
    "/practice/:site/legal",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The site's legal pages that are open",
        description: "Open, limited per address. Terms, Privacy and Refunds, each only while its switch is on and it is published; `href` is a page of its own. An empty list, never an error, while there is none.",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: z.object({ links: z.array(z.object({ id: z.enum(LEGAL_PAGE_IDS as [LegalPageId, ...LegalPageId[]]), label: z.string(), href: z.string() })) }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await screenAllowed(request, reply))) return;
      return reply.header("cache-control", "public, max-age=60").send({ links: [...(await lane.legalLinks(await guard.site(request)))] });
    },
  );

  routes.put(
    "/practice/:site/pricing/callback",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Ask the team to ring back about a plan",
        description: "One open request a learner: asking again changes it. `phone`: an Indian mobile number. Used for this call alone, seen by staff with `org:manage`, and deleted 30 days after the call or 180 after the request. 404 while staff do not offer it.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.object({ name: z.string().min(1).max(80), phone: z.string().min(10).max(20), question: z.string().max(500).default("") }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await allowed(request, reply))) return;
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "pricing", reply))) return;
      await lane.askCallback(who.site, who.learner, request.body);
      return reply.code(204).send(null);
    },
  );

  routes.delete(
    "/practice/:site/pricing/callback",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Take back one's request to be rung",
        description: "Deletes the number, whatever the screen's switch says; doing it again changes nothing.",
        security: LANE_LEARNER,
        params: laneSite,
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null) return;
      await lane.store.dropCallback(who.site.orgId, who.learner.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/hall-of-fame",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The hall of fame, and a learner's own stories",
        description: "Open, limited per address. Only stories whose learner agreed and staff showed. Signed in, `mine`: the learner's own success stories and what they agreed to. 403 `off` while the screen is off.",
        security: LANE_OPEN,
        params: laneSite,
        response: {
          200: z.object({
            page: pageSchema,
            entries: z.array(z.object({ id: z.string(), name: z.string(), company: z.string(), role: z.string(), story: z.string() })),
            mine: z.array(
              z.object({
                storyId: z.string(),
                company: z.string(),
                role: z.string(),
                authorName: z.string(),
                storyStatus: z.enum(["pending", "published", "rejected"]),
                shownName: z.string().nullable(),
                status: z.enum(["waiting", "shown", "hidden"]).nullable(),
                consentAt: z.string().nullable(),
              }),
            ),
            consent: z.object({ version: z.number(), text: z.string() }),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      if (!(await screenAllowed(request, reply))) return;
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "hall-of-fame", reply))) return;
      const { page, entries, mine, consent } = await lane.hall(site, await guard.visitor(site, request));
      return reply.header("cache-control", "private, no-store").send({ page: open(page), entries: [...entries], mine: [...mine], consent: { ...consent } });
    },
  );

  routes.put(
    "/practice/:site/hall-of-fame/:story",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Agree to show one's story in the hall of fame",
        description: "The learner's own published success story, by the name they choose. `consentVersion`: the words they read (`GET …/hall-of-fame` `consent`). Kept with the time; staff then show it. Another name waits for staff again.",
        security: LANE_LEARNER,
        params: laneSite.merge(storyParams),
        body: z.object({ agreed: z.literal(true), name: z.string().min(1).max(80), consentVersion: z.number().int().min(1) }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "hall-of-fame", reply))) return;
      await lane.agree(who.site, who.learner, request.params.story, request.body);
      return reply.code(204).send(null);
    },
  );

  routes.delete(
    "/practice/:site/hall-of-fame/:story",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Take one's story out of the hall of fame",
        description: "At once, whatever the screen's switch says; doing it again changes nothing.",
        security: LANE_LEARNER,
        params: laneSite.merge(storyParams),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null) return;
      await lane.leave(who.site, who.learner, request.params.story);
      return reply.code(204).send(null);
    },
  );

  const referralView = z.object({
    page: pageSchema,
    code: z.string().nullable(),
    stopped: z.boolean(),
    link: z.string().nullable(),
    earnedPaise: z.number(),
    pendingPaise: z.number(),
    paidPaise: z.number(),
    history: z.array(z.object(reward)),
    example: z.object({ plan: z.string(), listPaise: z.number(), friendPaysPaise: z.number(), withoutGstPaise: z.number(), rewardPaise: z.number() }).nullable(),
  });
  const referralOf = async (site: PracticeSite, request: FastifyRequest) => {
    const view = await lane.referral(site, await guard.visitor(site, request));
    return { ...view, page: open(view.page), history: [...view.history] };
  };

  routes.get(
    "/practice/:site/referral",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Invite friends: the rules, the learner's link and what it earned",
        description: "Open, limited per address; signed out, the rules alone. Amounts are in paise and name no friend. 403 `off` while the screen `referral` is off.",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: referralView, ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await screenAllowed(request, reply))) return;
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "referral", reply))) return;
      return reply.header("cache-control", "private, no-store").send(await referralOf(site, request));
    },
  );

  routes.post(
    "/practice/:site/referral",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Make one's invite link",
        description: "One per learner; asking again gives the same. Needs a confirmed email address.",
        security: LANE_LEARNER,
        params: laneSite,
        response: { 200: referralView, ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await allowed(request, reply))) return;
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "referral", reply))) return;
      await lane.makeCode(who.site, who.learner);
      return reply.send(await referralOf(who.site, request));
    },
  );

  // --- staff: the pages --------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/public/pages",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "The outside pages: which are saved, published and changed since",
        security: LANE_STAFF,
        response: { 200: z.object({ rootSite: z.boolean().describe("This site's landing page opens at the address itself (the server's ROOT_SITE)."), callbacks: z.number().nullable().describe("Requests to be rung that are open; null without `org:manage`."), pages: z.array(z.object({ id: pageId, version: z.number(), liveVersion: z.number().nullable(), updatedBy: z.string(), updatedAt: z.string(), publishedAt: z.string().nullable() })) }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const [site, pages, callbacks] = await Promise.all([base.practice.siteFor(actor.orgId), lane.staffPages(actor.orgId), can(actor, "org:manage") ? lane.store.openCallbacks(actor.orgId) : null]);
      return reply.send({ rootSite: site !== null && site.slug === lane.rootSite, callbacks, pages: pages.map(({ publishedBy: _, ...p }) => p) });
    },
  );

  routes.get(
    "/practice-admin/public/pages/:page",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "One outside page: its draft and what is published",
        description: "`version` 0: never saved, and `draft` is the page's first words.",
        security: LANE_STAFF,
        params: pageParams,
        response: { 200: saved, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const page = await lane.staffPage(actor.orgId, request.params.page);
      return reply.send({ ...page, draft: sent(page.draft), live: page.live === null ? null : sent(page.live) });
    },
  );

  routes.put(
    "/practice-admin/public/pages/:page",
    {
      bodyLimit: BODY_LIMIT,
      schema: {
        tags: LANE_ADMIN,
        summary: "Save an outside page's draft",
        description: "`content:edit`. The whole page, with the `version` it was read at: 409 `stale` when someone saved since. 422 names what is wrong and where. Nobody outside sees it until it is published. Audit logged.",
        security: LANE_STAFF,
        params: pageParams,
        body: z.object({ draft: z.unknown(), version }),
        response: { 200: saved, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const page = await stale(reply, () => lane.savePage(actor.orgId, request.params.page, request.body.draft, request.body.version, actor.name));
      if (page === null) return;
      await base.service.recordAudit(actor, "learn.public_page_saved", page.id, { version: page.version });
      return reply.send({ ...page, draft: sent(page.draft), live: page.live === null ? null : sent(page.live) });
    },
  );

  routes.post(
    "/practice-admin/public/pages/:page/live",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Publish an outside page's draft, or take the page down",
        description: "`content:publish`. The draft as saved at `version`. Its switch in Learn settings still decides whether anyone sees it. 422 while a `[to fill]` stands in any field, naming each. Publishing the referral page sets every invite code's discount, and takes `org:manage` too, as taking it down does. Audit logged.",
        security: LANE_STAFF,
        params: pageParams,
        body: z.object({ live: z.boolean(), version }),
        response: { 200: saved, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      // Its numbers are money: what a friend pays less, and what the inviter is paid. The coupons' and the plans' own right is asked for too.
      if (request.params.page === "referral" && !can(actor, "org:manage")) return reply.code(403).send({ error: "forbidden", message: "Publishing the referral page sets every invite code's discount: the owner does that" });
      const page = await stale(reply, () => lane.setPageLive(actor.orgId, request.params.page, request.body.live, request.body.version, actor.name));
      if (page === null) return;
      await base.service.recordAudit(actor, request.body.live ? "learn.public_page_published" : "learn.public_page_unpublished", page.id, { version: page.version, ...(page.live?.referral == null ? {} : { ...page.live.referral }) });
      return reply.send({ ...page, draft: sent(page.draft), live: page.live === null ? null : sent(page.live) });
    },
  );

  routes.post(
    "/practice-admin/public/preview",
    {
      bodyLimit: BODY_LIMIT,
      schema: {
        tags: LANE_ADMIN,
        summary: "A page or a post as its visitors would see it",
        description: "The words sent, as a whole HTML document; nothing is saved. `note` says what visitors see instead for now, when that differs (the plans' page while no plan is on sale); else null.",
        security: LANE_STAFF,
        body: z.object({ kind: z.enum([...PUBLIC_PAGE_IDS, "post"]), draft: z.unknown() }),
        response: { 200: z.object({ html: z.string(), note: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const site = await base.practice.siteFor(actor.orgId);
      if (site === null) return reply.code(404).send({ error: "not_found", message: "Open the practice site first" });
      return reply.send(await lane.preview(site, request.body));
    },
  );

  // --- staff: the blog ----------------------------------------------------------------------------------------

  const rowOf = (p: Awaited<ReturnType<LearnPublic["savePost"]>>) => ({
    id: p.id,
    slug: p.draft.slug,
    title: p.draft.title,
    tags: [...p.draft.tags],
    featured: p.draft.featured,
    live: p.card !== null,
    changed: p.liveVersion !== null && p.liveVersion !== p.version,
    version: p.version,
    views: p.views,
    publishedAt: p.publishedAt,
    updatedBy: p.updatedBy,
    updatedAt: p.updatedAt,
  });

  routes.get(
    "/practice-admin/blog",
    { schema: { tags: LANE_ADMIN, summary: "Every blog post, last changed first", security: LANE_STAFF, response: { 200: z.object({ posts: z.array(postRow) }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ posts: (await lane.staffPosts(actor.orgId)).map(rowOf) });
    },
  );

  routes.get(
    "/practice-admin/blog/:id",
    { schema: { tags: LANE_ADMIN, summary: "One post's draft, with its text", security: LANE_STAFF, params: postParams, response: { 200: postRow.extend({ draft: blogDraft, everPublished: z.boolean() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const { post, body } = await lane.staffPost(actor.orgId, request.params.id);
      const { minutes: _, ...head } = post.draft;
      return reply.send({ ...rowOf(post), draft: { ...(head as Omit<BlogDraft, "body">), tags: [...head.tags], body }, everPublished: post.firstPublishedAt !== null });
    },
  );

  routes.post(
    "/practice-admin/blog",
    {
      bodyLimit: BODY_LIMIT,
      schema: { tags: LANE_ADMIN, summary: "Write a post", description: "`content:edit`. A draft: nobody outside sees it. 409 `slug_taken`. Audit logged.", security: LANE_STAFF, body: z.object({ draft: z.unknown() }), response: { 201: postRow, ...laneRefusals } },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const post = await stale(reply, () => lane.savePost(actor.orgId, null, request.body.draft, 0, actor.name));
      if (post === null) return;
      await base.service.recordAudit(actor, "learn.blog_created", post.id, { slug: post.draft.slug });
      return reply.code(201).send(rowOf(post));
    },
  );

  routes.put(
    "/practice-admin/blog/:id",
    {
      bodyLimit: BODY_LIMIT,
      schema: {
        tags: LANE_ADMIN,
        summary: "Save a post's draft",
        description: "`content:edit`. The whole post, with the `version` it was read at: 409 `stale`. A post that was ever published keeps its address. Audit logged.",
        security: LANE_STAFF,
        params: postParams,
        body: z.object({ draft: z.unknown(), version }),
        response: { 200: postRow, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const post = await stale(reply, () => lane.savePost(actor.orgId, request.params.id, request.body.draft, request.body.version, actor.name));
      if (post === null) return;
      await base.service.recordAudit(actor, "learn.blog_saved", post.id, { slug: post.draft.slug, version: post.version });
      return reply.send(rowOf(post));
    },
  );

  routes.post(
    "/practice-admin/blog/:id/live",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Publish a post's draft, or take the post down",
        description: "`content:publish`. The draft as saved at `version`. 422 while a `[to fill]` stands in any field. Audit logged.",
        security: LANE_STAFF,
        params: postParams,
        body: z.object({ live: z.boolean(), version }),
        response: { 200: postRow, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const post = await stale(reply, () => lane.setPostLive(actor.orgId, request.params.id, request.body.live, request.body.version, actor.name));
      if (post === null) return;
      await base.service.recordAudit(actor, request.body.live ? "learn.blog_published" : "learn.blog_unpublished", post.id, { slug: post.draft.slug, version: post.version });
      return reply.send(rowOf(post));
    },
  );

  routes.delete(
    "/practice-admin/blog/:id",
    { schema: { tags: LANE_ADMIN, summary: "Delete a post that is not published", description: "`content:delete`. Audit logged.", security: LANE_STAFF, params: postParams, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:delete");
      if (actor === null) return;
      await lane.deletePost(actor.orgId, request.params.id);
      await base.service.recordAudit(actor, "learn.blog_deleted", request.params.id);
      return reply.code(204).send(null);
    },
  );

  // --- staff: hall of fame and referral --------------------------------------------------------------------------

  routes.get(
    "/practice-admin/hall-of-fame",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "The stories learners agreed to show, the waiting ones first",
        description: "`exam:read`, as success stories. A learner who has not agreed, or took it back, is not here.",
        security: LANE_STAFF,
        response: {
          200: z.object({
            entries: z.array(
              z.object({ storyId: z.string(), shownName: z.string(), company: z.string(), role: z.string(), story: z.string(), consentVersion: z.number(), consentAt: z.string(), status: z.enum(["waiting", "shown", "hidden"]), position: z.number(), decidedBy: z.string().nullable() }),
            ),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:read");
      if (actor === null) return;
      return reply.send({ entries: (await lane.store.hall(actor.orgId, false)).map(({ learnerId: _, ...h }) => h) });
    },
  );

  routes.put(
    "/practice-admin/hall-of-fame/:story",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Show or hide a story its learner agreed to show",
        description: "`exam:write`. `position`: smaller comes first. `seen`: the name and the time of the yes as this list gave them; 409 `stale` when the learner changed either since, so nothing goes up unread (hiding is always taken). 404 once the learner took it back. Audit logged.",
        security: LANE_STAFF,
        params: storyParams,
        body: z.object({ status: z.enum(["shown", "hidden"]), position: z.number().int().min(0).max(9999).default(0), seen: z.object({ shownName: z.string().max(80), consentAt: z.iso.datetime() }) }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      const { status, position, seen } = request.body;
      if ((await stale(reply, async () => (await lane.decideHall(actor.orgId, request.params.story, status, position, seen, actor.name), true))) === null) return;
      await base.service.recordAudit(actor, request.body.status === "shown" ? "learn.hall_shown" : "learn.hall_hidden", request.params.story, { position: request.body.position });
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice-admin/callbacks",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Learners who asked to be rung about a plan, the longest waiting first",
        description: "`org:manage`: it has their phone numbers. Each list read is audit logged.",
        security: LANE_STAFF,
        response: {
          200: z.object({ callbacks: z.array(z.object({ id: z.string(), name: z.string(), phone: z.string(), question: z.string(), askedAt: z.string(), doneAt: z.string().nullable(), doneBy: z.string().nullable() })) }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const callbacks = await lane.store.callbacks(actor.orgId);
      if (callbacks.length > 0) await base.service.recordAudit(actor, "learn.callbacks_viewed", "callbacks", { count: callbacks.length });
      return reply.header("cache-control", "private, no-store").send({ callbacks: [...callbacks] });
    },
  );

  routes.post(
    "/practice-admin/callbacks/:id/done",
    {
      schema: { tags: LANE_ADMIN, summary: "Record that a learner was rung", description: "`org:manage`. The number is deleted 30 days later. Audit logged.", security: LANE_STAFF, params: postParams, response: { 204: z.null(), ...laneRefusals } },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      await lane.closeCallback(actor.orgId, request.params.id, actor.name);
      await base.service.recordAudit(actor, "learn.callback_done", request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice-admin/referral",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Invite codes and the rewards they earned, the due ones first",
        description: "`org:manage`. The rules and words are the `referral` page's.",
        security: LANE_STAFF,
        response: {
          200: z.object({
            codes: z.array(z.object({ learnerId: z.string(), learner: z.string(), code: z.string(), createdAt: z.string(), stoppedAt: z.string().nullable(), friends: z.number().describe("Paid orders with the code.") })),
            rewards: z.array(z.object({ orderId: z.string(), learnerId: z.string().nullable(), learner: z.string().nullable(), decidedBy: z.string().nullable(), ...reward })),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const { codes, rewards } = await lane.staffReferral(actor.orgId);
      return reply.send({ codes: [...codes], rewards: [...rewards] });
    },
  );

  routes.put(
    "/practice-admin/referral/rewards/:order",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Record that a due reward was paid, or cancel an open one",
        description: "`org:manage`. Paying happens outside Parikshaa; `note` says how (never a bank account). A reward still in its waiting days cannot be marked paid, and a settled one does not change. Audit logged.",
        security: LANE_STAFF,
        params: z.object({ order: z.string().min(1).max(80) }),
        body: z.object({ state: z.enum(["paid", "void"]), note: z.string().trim().min(3).max(200) }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      await lane.decideReward(actor.orgId, request.params.order, request.body.state, request.body.note, actor.name);
      await base.service.recordAudit(actor, request.body.state === "paid" ? "learn.referral_paid" : "learn.referral_voided", request.params.order, { note: request.body.note });
      return reply.code(204).send(null);
    },
  );

  routes.put(
    "/practice-admin/referral/codes/:learner",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Stop a learner's invite code, or let it work again",
        description: "`org:manage`. A stopped code takes nothing off and earns nothing more; what it earned until then stays, counted or not yet. Audit logged.",
        security: LANE_STAFF,
        params: z.object({ learner: z.string().min(1).max(80) }),
        body: z.object({ stopped: z.boolean() }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      await lane.stopCode(actor.orgId, request.params.learner, request.body.stopped, actor.name);
      await base.service.recordAudit(actor, request.body.stopped ? "learn.referral_stopped" : "learn.referral_resumed", request.params.learner);
      return reply.code(204).send(null);
    },
  );

  registerPublicHtml(routes, deps, lane, allowed);
}

const HIDDEN = { hide: true };
const pageQuery = z.object({ q: z.string().max(80).catch(""), tag: z.string().max(30).optional().catch(undefined), page: z.coerce.number().int().min(1).max(60).catch(1), company: z.string().max(120).optional().catch(undefined) });

/** The pages themselves, as HTML. A GET is public and keeps no cookie, so a CDN may hold it a short while. */
function registerPublicHtml(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnPublic, allowed: (request: FastifyRequest, reply: FastifyReply) => Promise<boolean>): void {
  const { practice } = deps.base;
  const answer = (request: FastifyRequest, reply: FastifyReply, { status, html }: HtmlAnswer, keep = "s-maxage=60") => {
    const tag = etagOf(html);
    void reply.header("cache-control", status === 200 ? `public, max-age=0, ${keep}` : "no-store").header("etag", tag);
    if (status === 200 && request.headers["if-none-match"] === tag) return reply.code(304).send();
    return reply.code(status).type("text/html; charset=utf-8").send(html);
  };
  const siteFrom = (request: FastifyRequest) => practice.site((request.params as { site?: string }).site ?? lane.rootSite!);

  const register = (prefix: string) => {
    for (const path of ["/blog", "/pricing", "/hall-of-fame", ...LEGAL_PAGE_IDS.map((id) => LEGAL_PAGES[id].path)] as const)
      routes.get(`${prefix}${path}`, { schema: HIDDEN }, async (request, reply) => {
        if (!(await allowed(request, reply))) return;
        const { q, tag, page, company } = pageQuery.parse(request.query);
        return answer(request, reply, await lane.html(await siteFrom(request), path, path === "/blog" ? { q, page, ...(tag === undefined ? {} : { tag }) } : company === undefined ? {} : { company }));
      });
    routes.get(`${prefix}/blog/:slug`, { schema: HIDDEN }, async (request, reply) => {
      if (!(await allowed(request, reply))) return;
      return answer(request, reply, await lane.html(await siteFrom(request), "/blog", { slug: (request.params as { slug: string }).slug.slice(0, 80) }));
    });
    routes.get(`${prefix}/sitemap.xml`, { schema: HIDDEN }, async (request, reply) => {
      if (!(await allowed(request, reply))) return;
      return reply.header("cache-control", "public, max-age=0, s-maxage=600").type("application/xml; charset=utf-8").send(await lane.sitemap(await siteFrom(request)));
    });
  };

  // The pages' typefaces (public-fonts.ts). `-` is no site's address, and a file's own hash is in its name, so it may be
  // kept for good; any origin may read one, since the console's preview is a sandboxed frame with none.
  routes.get("/site/-/fonts/:file", { schema: HIDDEN }, async (request, reply) => {
    const bytes = publicFont((request.params as { file: string }).file);
    if (bytes === null) return reply.code(404).header("cache-control", "no-store").send({ error: "not_found" });
    return reply.header("cache-control", "public, max-age=31536000, immutable").header("access-control-allow-origin", "*").type("font/woff2").send(bytes);
  });

  register("/site/:site");
  routes.get("/site/:site", { schema: HIDDEN }, async (request, reply) => {
    if (!(await allowed(request, reply))) return;
    const site = await siteFrom(request);
    const html = await lane.landing(site);
    // Off or not published: the site's own first page is its practice site.
    return html === null ? reply.header("cache-control", "no-store").redirect(`/practice/${encodeURIComponent(site.slug)}`) : answer(request, reply, { status: 200, html });
  });

  // What Vercel's root asks first (vercel-output.ts): 200 with the page, or 404, and then the exam app opens as before.
  const root = async (): Promise<string | null> => {
    if (lane.rootSite === null) return null;
    try {
      return await lane.landing(await practice.site(lane.rootSite));
    } catch {
      // A closed or missing site, or the database down: the address still opens the exam app.
      return null;
    }
  };
  // What Vercel's root asks for (vercel-output.ts `rootFunction`): for a day the CDN shows its copy at once and asks for a
  // new one behind it, so a visit never waits for the API, or gives up on it.
  routes.get("/site-root", { schema: HIDDEN }, async (request, reply) => {
    const html = await root();
    return html === null ? reply.code(404).header("cache-control", "no-store").send({ error: "not_found" }) : answer(request, reply, { status: 200, html }, "s-maxage=60, stale-while-revalidate=86400");
  });

  if (lane.rootSite === null) return;
  register("");
  routes.get("/robots.txt", { schema: HIDDEN }, async (_request, reply) =>
    reply.type("text/plain; charset=utf-8").send(lane.robots()),
  );
  // A server that serves the clients itself (server.ts `clients`). An address with a query is a link to an exam, a
  // report or an offer: the exam app's, always.
  routes.get("/", { schema: HIDDEN }, async (request, reply) => {
    const html = landsHere(request.url) ? await root() : null;
    if (html !== null) return answer(request, reply, { status: 200, html });
    // As before this route was here: the client's shell, whatever the asker says it accepts.
    request.headers.accept = "text/html";
    return reply.callNotFound();
  });
}

/** Whether an address at the root is for its first page: no query, or only what a campaign's link carries. Vercel's root asks the same (vercel-output.ts). */
export const landsHere = (url: string): boolean => [...new URL(url, "http://here").searchParams.keys()].every((k) => k.startsWith("utm_"));
