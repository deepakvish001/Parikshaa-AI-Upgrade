import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { Learner, PracticeSite } from "@parikshaa/store";
import type { PracticeService } from "./practice.js";
import type { PrepCommunity } from "./prep-community.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import { isOffered, PACKS, type StarterPacks } from "./starter-packs.js";
import type { ExamService } from "./service.js";
import { moderatorOr } from "./learn-moderation-need.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface PrepCommunityRouteDeps {
  readonly practice: PracticeService;
  readonly community: PrepCommunity;
  /** Starter content a site takes in with one click. */
  readonly packs?: StarterPacks | undefined;
  readonly service: ExamService;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const PREP = ["Prep"];
const ADMIN = ["Prep (staff)"];
const LEARNER = [{ learnerAuth: [] }];
const OPEN: { learnerAuth: never[] }[] = [];
const STAFF = [{ staffAuth: [] }];
const refusals = {
  400: S.errorResponse,
  401: S.errorResponse,
  402: S.errorResponse,
  403: S.errorResponse,
  404: S.errorResponse,
  409: S.errorResponse,
  422: S.errorResponse,
  429: S.errorResponse,
} as const;

const siteParams = z.object({ site: z.string().min(1).max(40) });
const difficulty = z.enum(["easy", "medium", "hard"]);
const verdict = z.enum(["offer", "reject", "waiting"]);
const round = z.object({
  kind: z.string().trim().min(1).max(40).describe("Online test, DSA, system design, HR…"),
  asked: z.string().max(4000).describe("What was asked. Markdown."),
  problemSlugs: z.array(z.string().max(80)).max(10).default([]).describe("This site's problems the round asked, or close to them."),
});
const experience = z.object({
  id: z.string(),
  company: z.object({ slug: z.string(), name: z.string() }),
  role: z.string(),
  interviewed: z.string().describe("YYYY-MM."),
  verdict,
  rounds: z
    .array(
      z.object({
        kind: z.string(),
        asked: z.string(),
        problemSlugs: z.array(z.string()).readonly(),
        problems: z.array(z.object({ slug: z.string(), title: z.string() })).readonly().describe("The round's problems still on the site, by title."),
      }),
    )
    .readonly(),
  tips: z.string(),
  author: z.string().describe('The learner\'s name, or "Anonymous".'),
  status: z.enum(["pending", "published", "rejected", "held"]).describe("held: three learners flagged it; out of sight until staff decide."),
  votes: z.number(),
  voted: z.boolean(),
  flagged: z.boolean().optional().describe("This learner has flagged it."),
  mine: z.boolean(),
  at: z.string(),
});
const readiness = z.object({ solved: z.number(), of: z.number(), percent: z.number() });
const logo = z.string().nullable().describe("The company's logo's address; null without one.");
const companyCard = z.object({
  slug: z.string(),
  name: z.string(),
  problems: z.number().describe("Problems asked in the last 180 days."),
  experiences: z.number(),
  logo,
  region: z.enum(["global", "india"]).describe("The practice page's company panel shows global or Indian companies."),
});
const companyPage = z.object({
  slug: z.string(),
  name: z.string(),
  about: z.string(),
  window: z.string(),
  counts: z.record(z.string(), z.number()).describe("Problems asked, by window: 30, 60, 180 days and all."),
  problems: z
    .array(z.object({ slug: z.string(), title: z.string(), difficulty, tags: z.array(z.string()).readonly(), times: z.number(), lastAsked: z.string(), solved: z.boolean() }))
    .readonly(),
  locked: z.number().describe("More problems in this window, which come with Plus or a Company Pass."),
  readiness: readiness.nullable().describe("Signed in: of the company's 50 most asked problems in the last 180 days, how many are solved."),
  target: z.boolean().describe("Signed in: the learner aims for this company."),
  topics: z.array(z.object({ tag: z.string(), problems: z.number() })).readonly(),
  patterns: z
    .array(z.object({ pattern: z.string(), problems: z.number(), solved: z.number() }))
    .readonly()
    .describe("The ideas behind the tags (two pointers, sliding window, DP…), with how many of this window's problems use each and how many the learner has solved."),
  difficulty: z.object({ easy: z.number(), medium: z.number(), hard: z.number() }),
  experiences: z.array(experience).readonly(),
  logo,
});
const itemKind = z.enum(["plus", "coupon", "digital", "physical"]);
const storeOrder = z.object({
  id: z.string(),
  title: z.string(),
  priceCoins: z.number(),
  status: z.enum(["placed", "fulfilled", "cancelled"]),
  note: z.string(),
  courier: z.string().nullable(),
  tracking: z.string().nullable(),
  createdAt: z.string(),
  closedAt: z.string().nullable(),
});
const storeView = z.object({
  balance: z.number(),
  opensAt: z.string().nullable().describe("A new account may spend coins from this moment; null when it may now."),
  items: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        kind: itemKind,
        plusDays: z.number(),
        couponPercent: z.number().describe("For a coupon item: the share it takes off a Plus plan."),
        perMonth: z.number().nullable().describe("How many one learner may buy in a calendar month; null for no such limit."),
        priceCoins: z.number(),
        soldOut: z.boolean(),
        left: z.number().nullable(),
        bought: z.number(),
        perLearner: z.number(),
      }),
    )
    .readonly(),
  textLanguages: z.array(z.enum(["en", "hi-Latn"])),
  orders: z.array(storeOrder).readonly(),
});
const achievement = z.object({ id: z.string(), have: z.number(), need: z.number(), earned: z.boolean() });
const ratingView = z.object({
  board: z.array(z.object({ rank: z.number(), name: z.string(), rating: z.number(), title: z.string(), contests: z.number(), you: z.boolean() })).readonly().describe("Closed: always empty."),
  closed: z.boolean(),
  me: z
    .object({
      rating: z.number().nullable().describe("Null until a first rated contest."),
      title: z.string(),
      contests: z.number(),
      history: z.array(z.object({ contest: z.string(), kind: z.enum(["practice", "proctored"]), slug: z.string(), rank: z.number(), field: z.number(), before: z.number(), after: z.number(), at: z.string() })).readonly(),
      achievements: z.array(achievement).readonly(),
    })
    .nullable(),
});

const staffItem = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  kind: itemKind,
  plusDays: z.number(),
  couponPercent: z.number(),
  perMonth: z.number().nullable(),
  priceCoins: z.number(),
  stock: z.number().nullable(),
  perLearner: z.number(),
  active: z.boolean(),
  translations: z.object({ "hi-Latn": z.object({ title: z.string(), line: z.string() }).optional() }),
  version: z.number(),
});
const itemBody = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().max(2000).default(""),
  kind: itemKind,
  plusDays: z.number().int().min(0).max(400).default(0),
  couponPercent: z.number().int().min(0).max(90).default(0),
  perMonth: z.number().int().min(1).max(100).nullable().default(null).describe("Null: no monthly limit."),
  priceCoins: z.number().int().min(1).max(10_000_000),
  stock: z.number().int().min(0).nullable().default(null).describe("Null: no limit."),
  perLearner: z.number().int().min(1).max(100).default(1),
  active: z.boolean().default(true),
  translations: z
    .strictObject({ "hi-Latn": z.object({ title: z.string().trim().max(120), line: z.string().trim().max(2000) }).optional() })
    .optional()
    .describe("Its words in Hinglish (`line` is the description). Left out: the ones it has stay."),
});
const staffCompany = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  about: z.string(),
  region: z.enum(["global", "india"]).describe("Where it hires, for Learn's Global / India company panel."),
  reports: z
    .array(
      z.object({
        id: z.string(),
        companyId: z.string(),
        problemId: z.string(),
        problemTitle: z.string(),
        reportedOn: z.string(),
        source: z.enum(["staff", "experience"]),
        experienceId: z.string().nullable(),
      }),
    )
    .readonly(),
});
const companyBody = z.object({
  name: z.string().trim().min(1).max(120),
  about: z.string().max(20_000).default(""),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/).optional(),
  region: z.enum(["global", "india"]).optional().describe("Learn's company panel: global or India. Left out: a new company is global, a changed one keeps its own."),
});

/** The open pages here, which read what the whole site wrote. */
export const OPEN_READS = { perSecond: 5, burst: 200 } as const;

/**
 * Companies, interview experiences, the coin store and ratings (ROADMAP §16):
 * under `/practice/<site>` for learners, `/practice-admin` for staff.
 */
export function registerPrepCommunityRoutes(routes: Routes, deps: PrepCommunityRouteDeps): void {
  const { practice, community, packs, service, staff, bearer } = deps;

  const siteOf = async (request: FastifyRequest): Promise<PracticeSite> => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };
  const maybe = async (request: FastifyRequest) => {
    const site = await siteOf(request);
    return { site, learner: await practice.learner(site, bearer(request) ?? undefined) };
  };
  const signedIn = async (request: FastifyRequest, reply: FastifyReply): Promise<{ site: PracticeSite; learner: Learner } | null> => {
    const { site, learner } = await maybe(request);
    if (learner === null) {
      await reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
      return null;
    }
    return { site, learner };
  };

  // A learner by themselves, and everyone else at one address together: a whole college may sit behind one.
  const reads = new RateLimiter(OPEN_READS, community.clock);
  const within = async (request: FastifyRequest, reply: FastifyReply, learner: Learner | null): Promise<boolean> => {
    const got = reads.take(learner?.id ?? request.ip);
    if (!got.ok) await reply.code(429).header("retry-after", String(got.retryAfterSeconds)).send({ error: "too_many_requests", message: `Too many requests; try again in ${got.retryAfterSeconds}s` });
    return got.ok;
  };

  // --- companies --------------------------------------------------------------------------

  routes.get(
    "/practice/:site/companies",
    { schema: { tags: PREP, summary: "Companies, and how much is known of what they ask", security: OPEN, params: siteParams, response: { 200: z.object({ companies: z.array(companyCard).readonly() }), ...refusals } } },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      return reply.send({ companies: await community.companies(site) });
    },
  );

  routes.get(
    "/practice/:site/companies/:company",
    {
      schema: {
        tags: PREP,
        summary: "What a company asks: problems by how often, in a window of days",
        description: "Counted from reports: staff's, and each published interview experience's. When the site sells Plus, a learner without it sees the five most asked.",
        security: OPEN,
        params: siteParams.extend({ company: z.string().min(1).max(80) }),
        querystring: z.object({ window: z.enum(["30", "60", "180", "all"]).default("60") }),
        response: { 200: companyPage, ...refusals },
      },
    },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      const w = request.query.window;
      return reply.send(await community.company(site, request.params.company, learner, w === "all" ? "all" : (Number(w) as 30 | 60 | 180)));
    },
  );

  routes.get(
    "/practice/:site/companies/targets",
    {
      schema: {
        tags: PREP,
        summary: "The companies I aim for, and how ready I am for each",
        security: LEARNER,
        params: siteParams,
        response: { 200: z.object({ targets: z.array(z.object({ slug: z.string(), name: z.string(), readiness })).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.send({ targets: await community.targets(who.site, who.learner) });
    },
  );

  routes.put(
    "/practice/:site/companies/:company/target",
    {
      schema: {
        tags: PREP,
        summary: "Aim for a company, or stop",
        description: "Ten companies at most. A study plan started afterwards puts their unsolved problems in its last days.",
        security: LEARNER,
        params: siteParams.extend({ company: z.string().min(1).max(80) }),
        body: z.object({ on: z.boolean() }),
        response: { 200: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      await community.setTarget(who.site, who.learner, request.params.company, request.body.on);
      return reply.send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/companies/:company/start",
    {
      schema: {
        tags: PREP,
        summary: "Start this company's list",
        description: "Aims for the company, and saves its most asked problems (the last 180 days, 50 at most) to a list of its name: all of them with Plus or a Company Pass, the five most asked without.",
        security: LEARNER,
        params: siteParams.extend({ company: z.string().min(1).max(80) }),
        response: { 200: z.object({ list: z.string(), added: z.number(), locked: z.number() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.send(await community.startList(who.site, who.learner, request.params.company));
    },
  );

  // --- experiences --------------------------------------------------------------------------

  routes.get(
    "/practice/:site/experiences",
    {
      schema: {
        tags: PREP,
        summary: "Interview experiences: published ones, and my own",
        security: OPEN,
        params: siteParams,
        querystring: z.object({ company: z.string().max(80).optional() }),
        response: { 200: z.object({ experiences: z.array(experience).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      return reply.send({ experiences: await community.experiences(site, learner, request.query.company) });
    },
  );

  routes.post(
    "/practice/:site/experiences",
    {
      schema: {
        tags: PREP,
        summary: "Write up an interview",
        description: "Waits for staff to read it. Once published, it pays 100 coins, and the problems its rounds name count on the company's page.",
        security: LEARNER,
        params: siteParams,
        body: z.object({
          company: z.string().min(1).max(80).describe("The company's slug."),
          role: z.string().trim().min(1).max(120),
          interviewed: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
          verdict,
          rounds: z.array(round).min(1).max(10),
          tips: z.string().max(10_000).default(""),
          anonymous: z.boolean().default(false),
        }),
        response: { 201: experience, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.code(201).send(await community.submitExperience(who.site, who.learner, request.body));
    },
  );

  for (const [method, on] of [
    ["put", true],
    ["delete", false],
  ] as const) {
    routes[method](
      "/practice/:site/experiences/:id/vote",
      {
        schema: {
          tags: PREP,
          summary: on ? "Mark an experience helpful" : "Take back my vote",
          security: LEARNER,
          params: siteParams.extend({ id: z.string().min(1).max(80) }),
          response: { 204: z.null(), ...refusals },
        },
      },
      async (request, reply) => {
        const who = await signedIn(request, reply);
        if (who === null) return;
        await community.vote(who.site, who.learner, request.params.id, on);
        return reply.code(204).send(null);
      },
    );
  }

  routes.post(
    "/practice/:site/experiences/:id/flag",
    {
      schema: {
        tags: PREP,
        summary: "Flag an experience as fake, rude or about the wrong company",
        description: "Once per learner, not one's own. Three open flags hold it out of sight until staff keep or remove it.",
        security: LEARNER,
        params: siteParams.extend({ id: z.string().min(1).max(80) }),
        body: z.object({ reason: z.enum(["fake", "offensive", "wrong_company", "other"]), note: z.string().max(500).default("") }),
        response: { 200: z.object({ flagged: z.literal(true), held: z.boolean() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.send(await community.flag(who.site, who.learner, request.params.id, request.body.reason, request.body.note));
    },
  );

  const story = z.object({
    id: z.string(),
    company: z.string(),
    role: z.string(),
    story: z.string().describe("Markdown."),
    author: z.string().describe('The learner\'s name, or "Anonymous".'),
    status: z.enum(["pending", "published", "rejected"]),
    mine: z.boolean(),
    at: z.string(),
  });

  routes.get(
    "/practice/:site/stories",
    { schema: { tags: PREP, summary: "Success stories: how learners got placed", security: OPEN, params: siteParams, response: { 200: z.object({ stories: z.array(story).readonly() }), ...refusals } } },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      return reply.send({ stories: await community.stories(site, learner) });
    },
  );

  routes.post(
    "/practice/:site/stories",
    {
      schema: {
        tags: PREP,
        summary: "Tell how I got placed",
        description: "Read by staff before it is shown. Two may wait at once.",
        security: LEARNER,
        params: siteParams,
        body: z.object({ company: z.string().max(120), role: z.string().max(120), story: z.string().max(3000), anonymous: z.boolean().default(false) }),
        response: { 201: story, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.code(201).send(await community.submitStory(who.site, who.learner, request.body));
    },
  );

  routes.get(
    "/practice/:site/companies/:company/logo",
    { schema: { tags: PREP, summary: "A company's logo: a PNG, JPEG or WebP image", security: OPEN, params: siteParams.extend({ company: z.string().min(1).max(80) }), querystring: z.object({ v: z.string().max(20).optional() }) } },
    async (request, reply) => {
      const found = await community.logo(await siteOf(request), request.params.company);
      return reply
        .header("content-type", found.mime)
        .header("content-security-policy", "default-src 'none'")
        .header("x-content-type-options", "nosniff")
        // The address carries the version: a new logo has a new address.
        .header("cache-control", request.query.v === undefined ? "public, max-age=300" : "public, max-age=31536000, immutable")
        .send(Buffer.from(found.bytes));
    },
  );

  // --- the store ------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/store",
    { schema: { tags: PREP, summary: "What coins buy here, my balance and my orders", security: OPEN, params: siteParams, querystring: z.object({ textLang: z.enum(["en", "hi-Latn"]).optional().describe("The items' words in this language where they have them.") }), response: { 200: storeView, ...refusals } } },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      return reply.send(await community.store(site, learner, request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/store/:item/redeem",
    {
      schema: {
        tags: PREP,
        summary: "Spend coins on an item",
        description: "All at once or not at all: the coins, the order and the stock. A Plus item gives its days of Plus at once; others are sent by staff. Accounts spend from 14 days old.",
        security: LEARNER,
        params: siteParams.extend({ item: z.string().min(1).max(80) }),
        body: z.object({
          address: z.string().max(1000).default("").describe("For something posted."),
          key: z
            .string()
            .regex(/^[A-Za-z0-9-]{8,64}$/)
            .optional()
            .describe("The page's own name for this purchase: sent again with the same one, it answers with the order already made and spends nothing."),
          price: z.number().int().min(0).max(10_000_000).optional().describe("The price the page showed. 409 `price_changed` when it is another now, and nothing is spent."),
        }),
        response: { 201: z.object({ order: storeOrder, balance: z.number() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.code(201).send(await community.redeem(who.site, who.learner, request.params.item, request.body.address, { key: request.body.key ?? null, price: request.body.price ?? null }));
    },
  );

  // --- ratings ---------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/rating",
    {
      schema: {
        tags: PREP,
        summary: "My contest rating: history, title, achievements",
        description: "Elo from contests, from 1500. A contest is rated once, when it has ended. The table of every learner's rating is closed (`board` is empty).",
        security: OPEN,
        params: siteParams,
        response: { 200: ratingView, ...refusals },
      },
    },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      return reply.send(await community.rating(site, learner));
    },
  );

  // --- staff ------------------------------------------------------------------------------------

  // --- profiles and cards -----------------------------------------------------------------

  const profileBody = z.object({
    username: z.string().max(40).describe("3 to 30 small letters, digits, - and _."),
    public: z.boolean().describe("Shown at /practice/<site>/u/<username>, and linked from the learner's name, only when true."),
    bio: z.string().max(200).optional(),
  });
  const myProfile = z.object({ username: z.string().nullable(), public: z.boolean(), bio: z.string(), allowed: z.boolean().describe("The site lets profiles open (Learn's feature `publicProfile`). False: nobody else can open it, `public` or not.") });

  routes.get(
    "/practice/:site/profile",
    { schema: { tags: PREP, summary: "My profile settings", description: "Private, with no username, until the learner chooses.", security: LEARNER, params: siteParams, response: { 200: myProfile, ...refusals } } },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.send(await community.myProfile(who.site, who.learner));
    },
  );

  routes.put(
    "/practice/:site/profile",
    { schema: { tags: PREP, summary: "Choose my username, and make my profile public or private", security: LEARNER, params: siteParams, body: profileBody, response: { 200: myProfile, ...refusals } } },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      return reply.send(await community.saveProfile(who.site, who.learner, request.body));
    },
  );

  routes.get(
    "/practice/:site/u/:username",
    {
      schema: {
        tags: PREP,
        summary: "A learner's public profile",
        description: "Name, title, rating, contests, problems solved by difficulty, streak and achievements. Never the email. Not found unless the learner made it public and the site lets profiles open (Learn's feature `publicProfile`).",
        security: OPEN,
        params: siteParams.extend({ username: z.string().min(1).max(40) }),
        response: {
          200: z.object({
            username: z.string(),
            name: z.string(),
            bio: z.string(),
            joinedAt: z.string(),
            title: z.string(),
            rating: z.number().nullable(),
            contests: z.array(z.object({ contest: z.string(), kind: z.enum(["practice", "proctored"]), slug: z.string(), rank: z.number(), field: z.number(), before: z.number(), after: z.number(), at: z.string() })).readonly().describe("The last ten, newest first."),
            solved: z.object({ easy: z.number(), medium: z.number(), hard: z.number() }),
            streak: z.object({ current: z.number(), longest: z.number() }),
            achievements: z.array(z.string()).readonly().describe("Earned ones only."),
            url: z.string(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const { site, learner } = await maybe(request);
      if (!(await within(request, reply, learner))) return;
      return reply.send(await community.publicProfile(site, request.params.username));
    },
  );

  routes.get(
    "/practice/:site/achievements/:id/card",
    {
      schema: {
        tags: PREP,
        summary: "A card for an achievement I have earned, to share: an SVG image",
        description: "story is 1080×1920 (a WhatsApp status or a story), square is 1080×1080. The public profile's address is on it when the profile is public and the site lets profiles open.",
        security: LEARNER,
        params: siteParams.extend({ id: z.string().min(1).max(40) }),
        querystring: z.object({ format: z.enum(["story", "square"]).default("story"), lang: z.enum(["en", "hi"]).default("en") }),
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      const svg = await community.card(who.site, who.learner, request.params.id, request.query.format, request.query.lang);
      return reply
        .header("content-type", "image/svg+xml; charset=utf-8")
        .header("content-security-policy", "default-src 'none'; style-src 'unsafe-inline'")
        .header("cache-control", "private, max-age=300")
        .send(svg);
    },
  );

  routes.get("/practice-admin/companies", { schema: { tags: ADMIN, summary: "Companies and their reports", security: STAFF, response: { 200: z.object({ companies: z.array(staffCompany).readonly() }), ...refusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:read");
    if (actor === null) return;
    return reply.send({ companies: await community.staffCompanies(actor.orgId) });
  });

  routes.post(
    "/practice-admin/companies",
    { schema: { tags: ADMIN, summary: "Add a company", security: STAFF, body: companyBody, response: { 201: staffCompany.omit({ reports: true }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      const saved = await community.saveCompany(actor.orgId, null, request.body);
      await service.recordAudit(actor, "prep.company_created", saved.id, { name: saved.name });
      return reply.code(201).send(saved);
    },
  );

  routes.put(
    "/practice-admin/companies/:id",
    { schema: { tags: ADMIN, summary: "Change a company", security: STAFF, params: z.object({ id: z.string().min(1) }), body: companyBody, response: { 200: staffCompany.omit({ reports: true }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      return reply.send(await community.saveCompany(actor.orgId, request.params.id, request.body));
    },
  );

  routes.post(
    "/practice-admin/companies/:id/reports",
    {
      schema: {
        tags: ADMIN,
        summary: "Report problems a company asked, on a day",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        body: z.object({ problemIds: z.array(z.string().min(1)).min(1).max(200), reportedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
        response: { 201: z.object({ added: z.number() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      return reply.code(201).send({ added: await community.addReports(actor.orgId, request.params.id, request.body) });
    },
  );

  routes.delete(
    "/practice-admin/company-reports/:id",
    { schema: { tags: ADMIN, summary: "Take back a report", security: STAFF, params: z.object({ id: z.string().min(1) }), response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      await community.deleteReport(actor.orgId, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice-admin/experiences",
    {
      schema: {
        tags: ADMIN,
        summary: "Interview experiences, to read before they are published",
        security: STAFF,
        querystring: z.object({ status: z.enum(["pending", "published", "rejected", "held"]).optional() }),
        response: { 200: z.object({ experiences: z.array(experience.extend({ learnerId: z.string() })).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:read");
      if (actor === null) return;
      return reply.send({ experiences: await community.staffExperiences(actor.orgId, request.query.status) });
    },
  );

  routes.get(
    "/practice-admin/experiences/flags",
    {
      schema: {
        tags: ADMIN,
        summary: "Experiences learners have flagged, with their reasons",
        security: STAFF,
        response: {
          200: z.object({
            flagged: z
              .array(z.object({ experience: experience.extend({ learnerId: z.string() }), flags: z.array(z.object({ reason: z.string(), note: z.string(), at: z.string() })).readonly() }))
              .readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("exam:read"));
      if (actor === null) return;
      return reply.send({ flagged: await community.flagQueue(actor.orgId) });
    },
  );

  routes.post(
    "/practice-admin/experiences/:id/flags",
    {
      schema: {
        tags: ADMIN,
        summary: "Decide a flagged experience: keep it, or remove it",
        description: "`exam:write` or `community:moderate`. Keeping shows it again if it was held; removing takes it down. Its flags close either way.",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        body: z.object({ keep: z.boolean() }),
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("exam:write"));
      if (actor === null) return;
      await community.resolveFlags(actor.orgId, request.params.id, request.body.keep, actor.id);
      await service.recordAudit(actor, request.body.keep ? "prep.experience_kept" : "prep.experience_removed", request.params.id, {});
      return reply.code(204).send(null);
    },
  );

  const staffStory = z.object({
    id: z.string(),
    learnerId: z.string(),
    company: z.string(),
    role: z.string(),
    story: z.string(),
    authorName: z.string(),
    status: z.enum(["pending", "published", "rejected"]),
    createdAt: z.string(),
    publishedAt: z.string().nullable(),
  });

  routes.get(
    "/practice-admin/stories",
    {
      schema: {
        tags: ADMIN,
        summary: "Success stories, to read before they are shown",
        security: STAFF,
        querystring: z.object({ status: z.enum(["pending", "published", "rejected"]).optional() }),
        response: { 200: z.object({ stories: z.array(staffStory).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("exam:read"));
      if (actor === null) return;
      return reply.send({ stories: await community.staffStories(actor.orgId, request.query.status) });
    },
  );

  routes.post(
    "/practice-admin/stories/:id/decision",
    {
      schema: {
        tags: ADMIN,
        summary: "Publish or reject a success story",
        description: "`exam:write` or `community:moderate`.",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        body: z.object({ status: z.enum(["published", "rejected"]) }),
        response: { 200: staffStory, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("exam:write"));
      if (actor === null) return;
      const decided = await community.decideStory(actor.orgId, request.params.id, request.body.status, actor.id);
      await service.recordAudit(actor, `prep.story_${request.body.status}`, decided.id, {});
      return reply.send(decided);
    },
  );

  routes.put(
    "/practice-admin/companies/:id/logo",
    {
      schema: {
        tags: ADMIN,
        summary: "Give a company its logo, or take it away",
        description: "A PNG, JPEG or WebP image, base64, at most 100 KB; checked by its bytes. Null takes the logo away.",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        body: z.object({ logo: z.object({ mime: z.enum(["image/png", "image/jpeg", "image/webp"]), data: z.string().max(140_000) }).nullable() }),
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      await community.setLogo(actor.orgId, request.params.id, request.body.logo);
      await service.recordAudit(actor, "prep.company_logo", request.params.id, { removed: request.body.logo === null });
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/practice-admin/experiences/:id/decision",
    {
      schema: {
        tags: ADMIN,
        summary: "Publish or reject an experience",
        description: "Publishing pays its author 100 coins and reports the problems its rounds name against the company.",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        body: z.object({ status: z.enum(["published", "rejected"]) }),
        response: { 200: z.object({ id: z.string(), status: z.enum(["pending", "published", "rejected", "held"]) }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      const decided = await community.decideExperience(actor.orgId, request.params.id, request.body.status, actor.id);
      await service.recordAudit(actor, `prep.experience_${request.body.status}`, decided.id, {});
      return reply.send({ id: decided.id, status: decided.status });
    },
  );

  if (packs !== undefined) {
    const pack = z.object({
      name: z.enum(PACKS),
      title: z.string(),
      description: z.string(),
      lessons: z.number(),
      problems: z.number(),
      imported: z.boolean(),
    });
    routes.get(
      "/practice-admin/starter-packs",
      { schema: { tags: ADMIN, summary: "Starter content this site can take in", security: STAFF, response: { 200: z.object({ packs: z.array(pack).readonly() }), ...refusals } } },
      async (request, reply) => {
        const actor = await staff(request, reply, "content:read");
        if (actor === null) return;
        return reply.send({ packs: (await packs.list(actor.orgId)).filter(isOffered) });
      },
    );
    routes.post(
      "/practice-admin/starter-packs/:name",
      {
        schema: {
          tags: ADMIN,
          summary: "Take in a starter pack: its lessons, problems and track",
          description: "Once per site. Everything it adds is the site's own afterwards, and shown to learners at once: it needs content:publish, so two-step sign-in.",
          security: STAFF,
          params: z.object({ name: z.enum(PACKS) }),
          response: { 201: z.object({ track: z.string(), lessons: z.number(), problems: z.number() }), ...refusals },
        },
      },
      async (request, reply) => {
        // A pack's lessons, problems and track go to learners at once: that is publishing (VS6, F4-A1).
        const actor = await staff(request, reply, "content:publish");
        if (actor === null) return;
        const added = await packs.import(actor.orgId, request.params.name);
        await service.recordAudit(actor, "prep.starter_pack_imported", request.params.name, { ...added });
        return reply.code(201).send(added);
      },
    );
  }

  routes.get("/practice-admin/store/items", { schema: { tags: ADMIN, summary: "The coin store's items", security: STAFF, response: { 200: z.object({ items: z.array(staffItem).readonly() }), ...refusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:read");
    if (actor === null) return;
    return reply.send({ items: await community.staffItems(actor.orgId) });
  });

  routes.post(
    "/practice-admin/store/items",
    { schema: { tags: ADMIN, summary: "Add an item to the coin store", security: STAFF, body: itemBody, response: { 201: staffItem, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const saved = await community.saveItem(actor.orgId, null, request.body);
      await service.recordAudit(actor, "prep.store_item_created", saved.id, { priceCoins: saved.priceCoins });
      return reply.code(201).send(saved);
    },
  );

  routes.put(
    "/practice-admin/store/items/:id",
    { schema: { tags: ADMIN, summary: "Change an item", security: STAFF, params: z.object({ id: z.string().min(1) }), body: itemBody.extend({ version: z.number().int().min(1).optional().describe("The version the change was made from: 409 when someone saved since.") }), response: { 200: staffItem, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const { version, ...draft } = request.body;
      const saved = await community.saveItem(actor.orgId, request.params.id, draft, version ?? null);
      await service.recordAudit(actor, "prep.store_item_changed", saved.id, { priceCoins: saved.priceCoins, active: saved.active });
      return reply.send(saved);
    },
  );

  routes.put(
    "/practice-admin/store/item-order",
    { schema: { tags: ADMIN, summary: "Put the coin store's items in order", description: "Every item with a price, once each. Audit logged.", security: STAFF, body: z.object({ ids: z.array(z.string().min(1).max(80)).max(500) }), response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      await community.orderItems(actor.orgId, request.body.ids);
      await service.recordAudit(actor, "prep.store_items_ordered", "store", { items: request.body.ids.length });
      return reply.code(204).send(null);
    },
  );
}
