import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { CONTEST_KINDS, PROBLEM_FAMILIES, PROBLEM_LEVELS, PROBLEM_PARTS, START_PROBLEMS, TEXT_LANGUAGES } from "@parikshaa/core";
import type { Learner, PracticeSite } from "@parikshaa/store";
import { embedsQuery, mediaListSchema, pageSeo, sendVisual, servedText, textLang, VISUAL_DOC_LIMIT, visualDocSchema, visualListSchema, wantsEmbeds } from "./content-view.js";
import type { ListCheck, PracticeService } from "./practice.js";
import { sendList } from "./problem-list.js";
import type { PracticeIdentity } from "./practice-identity.js";
import type { PrepService } from "./prep.js";
import { reward } from "./prep-routes.js";
import * as S from "./schemas.js";
import { notModified, sendTagged } from "./tagged-reply.js";
import { socialRefusals } from "./learn-social-error.js";
import type { ExamService } from "./service.js";
import { LEARNER_SIGN_INS, RateLimiter } from "./rate-limit.js";
import { KEYS_UPLOAD_INSTEAD, refusalOf, type Actor, type LoginThrottle, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface PracticeRouteDeps {
  readonly practice: PracticeService;
  readonly service: ExamService;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
  /** Shared with staff sign-in: repeated failures from one address for one account are refused for a while. */
  readonly throttle: LoginThrottle;
  /** Email verification and Google sign-in. Absent: neither. */
  readonly identity?: PracticeIdentity;
  /** What a solve earns: coins, a revision card, a plan task done. Absent: nothing more. */
  readonly prep?: PrepService;
}

/** Accounts made from one address: enough for a lab full of students, not for a script. */
const SIGNUPS = { perSecond: 1 / 6, burst: 20 };

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const LEARNER = [{ learnerAuth: [] }];
const OPEN: { learnerAuth: never[] }[] = [];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse, 503: S.errorResponse } as const;

// --- schemas ------------------------------------------------------------------------

const difficulty = z.enum(["easy", "medium", "hard"]);
const siteParams = z.object({ site: z.string().min(1).max(40) });
const problemParams = siteParams.extend({ problem: z.string().min(1).max(80) });
const contestParams = siteParams.extend({ contest: z.string().min(1).max(80) });
const contestQuery = z.object({ contest: z.string().min(1).max(80).optional() });
const readingQuery = z.object({ textLang: textLang.optional() });
/** A page's reading options: its language, and whether its Markdown keeps the markers of what it lists (D9). */
const pageQuery = readingQuery.extend({ embeds: embedsQuery });

const learnerView = z.object({ id: z.string(), name: z.string(), email: z.string(), emailVerified: z.boolean() });
const meView = learnerView.extend({
  adult: z.boolean().describe("They said they are 18 or older. A site for adults alone (`adultsOnly` in its sign-in options) asks those who have not."),
  news: z
    .object({ reports: z.number().describe("My reports with a reply or a new status not opened yet."), posts: z.number().describe("Discussions I wrote in, with replies by others I have not read.") })
    .nullable()
    .describe("What is new for me. A part of Learn that is off counts 0; null when it could not be counted."),
});
const session = z.object({ token: z.string(), expiresAt: z.string(), learner: learnerView });
const siteView = z.object({ slug: z.string(), title: z.string(), welcome: z.string().describe("Markdown.") });
const status = z.enum(["solved", "attempted"]).nullable();

const problemListItem = z.object({
  slug: z.string(),
  title: z.string(),
  difficulty,
  tags: z.array(z.string()).readonly(),
  patterns: z.array(z.string()).readonly().describe("The ideas behind the tags: two pointers, sliding window, DP…"),
  companies: z.array(z.object({ slug: z.string(), name: z.string() })).readonly().describe("Companies that asked it in the last 180 days, as far as this learner may see: a company's top five without Plus."),
  asked: z.number().describe("How often those companies were reported asking it in the last 180 days (the most-asked view); 0 for none."),
  kind: z.enum(["mcq", "short", "numeric", "code"]),
  languages: z.array(z.string()).readonly().describe("A code problem's languages (`sql` for an SQL one); empty for the rest."),
  acceptance: z.number().nullable().describe("Share of submissions accepted, 0 to 1."),
  solvedBy: z.number(),
  status,
  textLanguages: servedText.textLanguages,
  no: z.number().int().optional().describe("Its number in the course's order, from 1; absent for a problem outside the course."),
  module: z.number().int().optional().describe("Its module's place in `course.modules`, from 0."),
});

const courseHeadings = z
  .object({
    track: z.string(),
    total: z.number().int().describe("How many problems have a number."),
    modules: z.array(z.object({ title: z.string(), stage: z.string().nullable(), lang: z.enum(TEXT_LANGUAGES), id: z.string().optional().describe("With `family` ml, web, fde, lld or hld: its stage's short name (`M4`)."), track: z.string().optional().describe("With `family` ml, web, fde, lld or hld: the track its stage is.") })).readonly().describe("In the course's order, each with its stage's title; `lang` is the language of the module's title."),
  })
  .optional()
  .describe("The main course's order, so that Practice can go from 1 to the last. Absent without that course, and while staff keep the order off. With `family` ml, web, fde, lld or hld: that page's stages and chapters, those with no problem yet too.");

const listStart = z
  .object({
    total: z.number().int().describe("How many problems `part=code` holds."),
    numbered: z.number().int().describe("How many of them have a number (`no`)."),
    topics: z.array(z.object({ name: z.string(), problems: z.number().int() })).readonly().describe("The topics most of them are about, each with how many problems its filter keeps."),
    allTopics: z.number().int().describe("How many topics there are in all."),
    languages: z.array(z.string()).readonly().describe("The languages at least one of them is solved in."),
  })
  .optional()
  .describe("With `part=start`: what the whole list comes to.");

/** The problem set's parts as JSON, by the same schemas the route names (problem-list.ts keeps the text). */
const LIST_CHECK: ListCheck = {
  problem: (item) => JSON.stringify(problemListItem.encode(item)),
  course: (headings) => JSON.stringify(courseHeadings.encode(headings)),
  start: (totals) => JSON.stringify(listStart.encode(totals)),
};

export const problemView = z.object({
  slug: z.string(),
  title: z.string(),
  difficulty,
  tags: z.array(z.string()).readonly(),
  question: S.candidateQuestion.describe("The question as a candidate sees it: no answer key, no hidden test."),
  editorial: z.string().nullable().describe("Markdown; null until solved, or tried enough times, and never during a contest. Its markers as `embeds` says."),
  editorialLocked: z.boolean(),
  rightAnswer: z.object({ value: z.number(), from: z.number(), to: z.number() }).optional().describe("A number question's right answer and the two ends of what is accepted, both included. Only once the editorial is open; left out until then, and for every other kind."),
  visuals: visualListSchema.describe("Each a doc at …/visuals/<key>. Its `scene`, the interactive picture under the statement, whenever the problem is readable (signed out and during a contest too); the editorial's dry runs and other visuals ([[visual:<key>]] in it) only while the editorial is open."),
  media: mediaListSchema,
  seo: pageSeo,
  acceptance: z.number().nullable(),
  solvedBy: z.number(),
  status,
  contest: z.object({ slug: z.string(), title: z.string(), endsAt: z.string() }).nullable(),
  // TP1 (migration 0100): the page's extras, through the editorial's lock and never during a contest.
  level: z.enum(PROBLEM_LEVELS).nullable().describe("The content's level, L0 to L4; null when published without one."),
  companies: z.array(z.object({ slug: z.string(), name: z.string() })).readonly().describe("As the problem list has them: companies that asked it in 180 days, as far as this learner may see."),
  hints: z.array(z.string()).readonly().describe("Every hint rung, free; none during a contest."),
  hintCount: z.number(),
  predict: z
    .object({ input: z.string(), options: z.tuple([z.string(), z.string(), z.string(), z.string()]).readonly() })
    .nullable()
    .describe("Predict the output: four options, no answer (POST …/predict checks one). Null for none and during a contest."),
  doubts: z.array(z.object({ q: z.string(), a: z.string() })).readonly(),
  facts: z.array(z.string()).readonly(),
  followUps: z.array(z.object({ q: z.string(), a: z.string().nullable().describe("Null until the editorial is open.") })).readonly(),
  approaches: z.array(z.object({ name: z.string(), time: z.string(), space: z.string(), summary: z.string() })).readonly().describe("Once the editorial is open; else none."),
  video: z.object({ url: z.string() }).nullable().describe("A solution video, once the editorial is open."),
  similar: z.array(z.object({ slug: z.string(), title: z.string(), difficulty, status })).readonly().describe("Published problems like it."),
  reactions: z.object({ up: z.number().nullable().describe("Likes; null below the site's floor."), mine: z.union([z.literal(-1), z.literal(0), z.literal(1)]) }),
  isPotd: z.boolean().describe("Today's problem of the day."),
  run: z
    .object({ id: z.string(), kind: z.enum(CONTEST_KINDS), slug: z.string(), title: z.string(), letter: z.string(), endsAt: z.string(), now: z.string().describe("The server's clock when it answered: count by it.") })
    .nullable()
    .optional()
    .describe("My run of a past contest that has this problem in it, while its clock runs; null for none. Left out when it could not be read."),
  ...servedText,
});

export const runBody = z.object({
  language: z.string().min(1),
  source: z.string().max(256 * 1024),
  input: z.string().max(1024 * 1024).optional(),
  contest: z.string().max(80).optional(),
});

export const submitBody = z.object({
  answer: z.string().max(256 * 1024).describe("The source for code; an option's position, or several comma-separated, or a number (`1200`, `1,200` and `1200 QPS` are the same)."),
  language: z.string().min(1).optional(),
  contest: z.string().max(80).optional(),
});

const testStatus = z.string().describe("passed, wrong_answer, time_limit, memory_limit, runtime_error, output_limit, checker_error or compile_error.");

export const verdict = z.object({
  status: testStatus,
  passed: z.number(),
  total: z.number(),
  compileOutput: z.string().nullable(),
  timeMs: z.number().nullable(),
  memoryKb: z.number().nullable(),
  cases: z
    .array(
      z.object({
        number: z.number(),
        visible: z.boolean(),
        status: testStatus,
        timeMs: z.number().nullable().describe("Null for a hidden test until every test has passed, its memory too."),
        memoryKb: z.number().nullable(),
        input: z.string().nullable().describe("Null for a hidden test: its content never leaves the server."),
        expectedOutput: z.string().nullable(),
        stdout: z.string().nullable(),
        result: z.string().nullable(),
        stderr: z.string().nullable(),
      }),
    )
    .readonly(),
  stopped: z
    .enum(["failures", "wall"])
    .nullable()
    .describe(
      "Why the judge stopped before the last test: `failures` at the first failing test (the cases are the tests that ran; the rest are neither passed nor shown), `wall` once the submission's time budget ran out with every test before passed (the last case, a time limit, did not run). Null when every test ran, and for a choice or number.",
    ),
  submissionId: z.string(),
  firstSolve: z.boolean(),
  reward: reward.optional(),
});

export const submission = z.object({
  id: z.string(),
  language: z.string().nullable(),
  answer: z.string(),
  status: z.string(),
  passed: z.number(),
  total: z.number(),
  timeMs: z.number().nullable(),
  memoryKb: z.number().nullable(),
  createdAt: z.string(),
  inContest: z.boolean(),
});

/** Beside a learner's name: their title (null until a rated contest) and their public profile's username (null when it is not public). */
const person = { title: z.string().nullable(), username: z.string().nullable() };
const comment = z.object({ id: z.string(), authorName: z.string(), ...person, fromStaff: z.boolean(), body: z.string(), createdAt: z.string() });

const counts = z.object({ easy: z.number(), medium: z.number(), hard: z.number(), total: z.number() });
const subjectCounts = z.object({ solved: counts, available: counts });
const progress = z.object({
  solved: counts,
  available: counts,
  bySubject: z
    .object({ dsa: subjectCounts, sql: subjectCounts, mcq: subjectCounts, ml: subjectCounts, web: subjectCounts, fde: subjectCounts, lld: subjectCounts, hld: subjectCounts })
    .describe("The same split by subject: dsa (code problems but SQL), sql (SQL problems), mcq (multiple choice, short and numeric answers, lesson quizzes included), ml (ML Problems), web (Web Problems), fde (FDE Problems, its choice questions too), lld (LLD Problems, its choice questions too), hld (HLD Problems, its choice and number questions too)."),
  streak: z.number().describe("Consecutive days, ending today or yesterday (IST), with an accepted submission."),
  longestStreak: z.number(),
  activeDays: z.number(),
  days: z.array(z.object({ day: z.string(), accepted: z.number(), submitted: z.number(), labs: z.number().describe("Activities of labs made right that day.") })).readonly(),
  recent: z.array(z.object({ slug: z.string(), title: z.string(), at: z.string(), difficulty: z.enum(["easy", "medium", "hard"]), topic: z.string().nullable().describe("The first thing it is about, where its tags say.") })).readonly(),
  rank: z.number().nullable(),
});

const contestState = z.enum(["upcoming", "running", "ended"]);
const contestSummary = z.object({ slug: z.string(), title: z.string(), startsAt: z.string(), endsAt: z.string(), problems: z.number(), state: contestState });
const contestView = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  startsAt: z.string(),
  endsAt: z.string(),
  state: contestState,
  problems: z.array(z.object({ label: z.string(), slug: z.string(), title: z.string(), difficulty, status })).readonly().describe("Empty until the contest starts."),
  scoreboard: z
    .array(
      z.object({
        rank: z.number(),
        name: z.string(),
        ...person,
        solved: z.number(),
        penalty: z.number().describe("Minutes to each accepted answer, plus 20 for every wrong one before it."),
        problems: z.array(z.object({ minutes: z.number().nullable(), wrong: z.number() })).readonly(),
        you: z.boolean(),
      }),
    )
    .readonly(),
});

// staff
const siteBody = z.object({ slug: z.string(), title: z.string(), welcome: z.string().max(20_000), open: z.boolean() });
const staffSite = siteBody.nullable();
const staffProblem = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  question: S.questionSchema,
  difficulty,
  tags: z.array(z.string()).readonly(),
  editorial: z.string(),
  hint: z.string().describe("The author's first hint: rung 1 of the tutor's ladder, given without the model. Empty when there is none."),
  fromBank: z.string().nullable(),
  position: z.number(),
  published: z.boolean(),
  reserved: z.boolean().optional().describe("True for a stage test's problem: never published (409 `reserved`), and in no contest, track or quiz. Absent for every other."),
  updatedAt: z.string(),
  submissions: z.number(),
  solvedBy: z.number(),
});
const publishBody = z.object({
  bankQuestionId: z.string().min(1),
  title: z.string().min(1).max(160).optional(),
  slug: z.string().optional(),
  difficulty: difficulty.optional(),
  tags: z.array(z.string().max(40)).max(20).optional(),
  // A long editorial: 10,000 words and its code tabs come to some 60,000 to 70,000 characters (STAGING-FINISH §6.2).
  editorial: z.string().max(200_000).optional(),
  hint: z.string().max(2_000).optional(),
  published: z.boolean().optional(),
});
const problemPatch = z.object({
  title: z.string().min(1).max(160).optional(),
  slug: z.string().optional(),
  difficulty: difficulty.optional(),
  tags: z.array(z.string().max(40)).max(20).optional(),
  editorial: z.string().max(200_000).optional(),
  hint: z.string().max(2_000).optional(),
  published: z.boolean().optional(),
  position: z.number().int().optional(),
});
const contestBody = z.object({
  title: z.string().min(1).max(160),
  slug: z.string().optional(),
  description: z.string().max(20_000),
  startsAt: z.string(),
  endsAt: z.string(),
  problemIds: z.array(z.string()).min(1).max(26),
});
const staffContest = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  startsAt: z.string(),
  endsAt: z.string(),
  problemIds: z.array(z.string()).readonly(),
  state: contestState,
});
const idParams = z.object({ id: z.string().min(1) });

/**
 * Practice sites (ROADMAP §15): the learner's routes under `/practice/<site>`,
 * and the staff's under `/practice-admin`.
 */
export function registerPracticeRoutes(routes: Routes, deps: PracticeRouteDeps): void {
  const { practice, service, staff, bearer, throttle, identity, prep } = deps;
  const signups = new RateLimiter(SIGNUPS);
  const signIns = new RateLimiter(LEARNER_SIGN_INS);
  /** The editorials' dry-run docs, per address (F2-A5). */
  const visualDocs = new RateLimiter(VISUAL_DOC_LIMIT);
  const tooMany = (reply: FastifyReply) => reply.code(429).send({ error: "too_many_attempts", message: "Try again in a few minutes" });

  const siteOf = async (request: FastifyRequest): Promise<PracticeSite> => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };

  /** The signed-in learner, or a 401 sent and null. */
  const learnerOf = async (site: PracticeSite, request: FastifyRequest, reply: FastifyReply): Promise<Learner | null> => {
    const learner = await practice.learner(site, bearer(request) ?? undefined);
    if (learner === null) await reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
    return learner;
  };
  const maybeLearner = (site: PracticeSite, request: FastifyRequest) => practice.learner(site, bearer(request) ?? undefined);

  // --- the learner ----------------------------------------------------------------------

  routes.get("/practice/:site", { schema: { tags: PRACTICE, summary: "A practice site", security: OPEN, params: siteParams, response: { 200: siteView, ...refusals } } }, async (request, reply) => {
    const site = await siteOf(request);
    return reply.send({ slug: site.slug, title: site.title, welcome: site.welcome });
  });

  routes.post(
    "/practice/:site/signup",
    {
      schema: {
        tags: PRACTICE,
        summary: "Create a learner account on this site",
        security: OPEN,
        params: siteParams,
        body: z.object({ name: z.string().max(80), email: z.string().max(200), password: z.string().max(200), adult: z.boolean().optional().describe("\"I am 18 or older\". A site for adults alone answers 403 `adult_needed` without it.") }),
        response: { 201: session, ...refusals },
      },
    },
    async (request, reply) => {
      await siteOf(request);
      if (!signups.take(request.ip).ok) return tooMany(reply);
      const created = await practice.signUp(request.params.site, request.body, { method: "signup", userAgent: request.headers["user-agent"], address: request.ip });
      await identity?.sendVerification(created.learner);
      return reply.code(201).send(created);
    },
  );

  routes.post(
    "/practice/:site/signin",
    {
      schema: {
        tags: PRACTICE,
        summary: "Sign in",
        security: OPEN,
        params: siteParams,
        body: z.object({ email: z.string().max(200), password: z.string().max(200) }),
        response: { 200: session, ...refusals },
      },
      config: { rateLimit: signIns },
    },
    async (request, reply) => {
      if (!signIns.take(request.ip).ok) return tooMany(reply);
      await siteOf(request);
      // As the look-up reads it (PracticeStore.learnerByEmail), so one account has one count.
      const account = `practice:${request.params.site}:${request.body.email.trim().toLowerCase()}`;
      if (!throttle.take(request.ip, account)) return tooMany(reply);
      const result = await practice.signIn(request.params.site, request.body.email, request.body.password, { method: "password", userAgent: request.headers["user-agent"], address: request.ip });
      if (result === null) return reply.code(401).send({ error: "sign_in_failed", message: "That email and password do not match an account here" });
      throttle.giveBack(request.ip, account);
      return reply.send(result);
    },
  );

  routes.post("/practice/:site/signout", { schema: { tags: PRACTICE, summary: "Sign out", security: LEARNER, params: siteParams, response: { 200: S.okResponse, ...refusals } } }, async (request, reply) => {
    const token = bearer(request);
    if (token !== null) await practice.signOut(token);
    return reply.send({ ok: true });
  });

  routes.get("/practice/:site/me", { schema: { tags: PRACTICE, summary: "Who is signed in, and how much is new for them", security: LEARNER, params: siteParams, response: { 200: meView, ...refusals } } }, async (request, reply) => {
    const site = await siteOf(request);
    const learner = await learnerOf(site, request, reply);
    if (learner === null) return;
    return reply.send({ id: learner.id, name: learner.name, email: learner.email, emailVerified: learner.emailVerified, adult: learner.adult === true, news: await practice.news(learner) });
  });

  routes.post(
    "/practice/:site/me/adult",
    {
      schema: {
        tags: PRACTICE,
        summary: "Say that I am 18 or older",
        description: "For an account made before the site asked, or with Google. Kept as the time it was first said; nothing else of an age is.",
        security: LEARNER,
        params: siteParams,
        body: z.object({ adult: z.literal(true) }),
        response: { 200: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      await practice.sayAdult(learner);
      return reply.send({ ok: true });
    },
  );

  routes.delete(
    "/practice/:site/me",
    {
      schema: {
        tags: PRACTICE,
        summary: "Delete my account",
        description: "Name and email are removed and every session ends. Submissions stay, attributed to no one, so the site's counts do not change.",
        security: LEARNER,
        params: siteParams,
        response: { 200: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      await practice.deleteAccount(learner);
      return reply.send({ ok: true });
    },
  );

  routes.get(
    "/practice/:site/problems",
    {
      schema: {
        tags: PRACTICE,
        summary: "The problem set",
        description:
          "With `family`, one page's problems alone: `dsa` (DSA Problems: every one that is not of the others), `ml` (ML Problems), `web` (Web Problems), `fde` (FDE Problems), `lld` (LLD Problems) or `hld` (HLD Problems), the last five in their own order. Without, every problem. With `part`, one piece of that alone, so that a page need not wait for the rest: `start` (the first " + START_PROBLEMS + " of `code` as the page lists them, numbered ones first, with the totals in `start`), `code` (the code problems; every one where there are none), `sql` (the SQL ones among them) or `questions` (those that are not code). With `textLang`, each title in that language where the problem has one, and each problem's languages.",
        security: OPEN,
        params: siteParams,
        querystring: readingQuery.extend({ family: z.enum(PROBLEM_FAMILIES).optional(), part: z.enum(PROBLEM_PARTS).optional() }),
        response: { 200: z.object({ problems: z.array(problemListItem).readonly(), course: courseHeadings, start: listStart }), 304: notModified, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      return sendList(request, reply, await practice.problems(site, await maybeLearner(site, request), LIST_CHECK, { textLang: request.query.textLang }, request.query.family, request.query.part));
    },
  );

  routes.get(
    "/practice/:site/problems/:problem",
    {
      schema: {
        tags: PRACTICE,
        summary: "One problem",
        description:
          "With `textLang`, its texts in that language when it has them (code, tests and answers are the same in every language), and which language was served. Every lock holds in every language. With `embeds=1`, its Markdown keeps a marker for each visual and picture listed; without, each marker comes as its alt text.",
        security: OPEN,
        params: problemParams,
        querystring: contestQuery.extend(pageQuery.shape),
        response: { 200: problemView, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const reading = { textLang: request.query.textLang, embeds: wantsEmbeds(request.query.embeds) };
      return reply.send(await practice.problem(site, request.params.problem, await maybeLearner(site, request), request.query.contest, reading));
    },
  );

  routes.get(
    "/practice/:site/problems/:problem/visuals/:visual",
    {
      schema: {
        tags: PRACTICE,
        summary: "The problem's scene, or a dry run of its editorial: the player's doc",
        description:
          "The statement's `scene`: to whoever may read the problem. The editorial's: behind its lock, 403 `editorial_locked` until the learner has solved the problem or tried it 3 times, and while a contest it was opened from (`contest`) runs. 404 for a visual staff took down. `ETag` is the doc's hash (`If-None-Match` → 304); kept privately for 5 minutes. 120 a minute from one address.",
        security: OPEN,
        params: problemParams.extend({ visual: z.string().regex(/^[a-z0-9-]{1,40}$/) }),
        querystring: contestQuery,
        response: { 200: visualDocSchema, 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = visualDocs.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${allowed.retryAfterSeconds}s` });
      const site = await siteOf(request);
      const answer = await practice.visual(site, request.params.problem, request.params.visual, await maybeLearner(site, request), {
        ...(request.query.contest === undefined ? {} : { contest: request.query.contest }),
        ...(request.headers["if-none-match"] === undefined ? {} : { ifNoneMatch: request.headers["if-none-match"] }),
      });
      return sendVisual(reply, answer);
    },
  );

  routes.post(
    "/practice/:site/problems/:problem/run",
    {
      schema: {
        tags: PRACTICE,
        summary: "Run code on the examples, or on input of the learner's own",
        description:
          "Hidden tests are never run on request. Nothing is recorded. A web problem with a server side runs its shown checks on the judge; there `input` is JSON, the learner's own " +
          'requests in a check\'s form (`{"cookies": true, "steps": [{"do": "request", "path": "/"}]}`), and each result\'s `stdout` is JSON: `message` (why it failed), `step`, `seen` (each request with its answer, or each run with its output), `log`, and `db` (what the database held at the end, by collection: `count` and the first `docs`). Any other web problem runs in the browser (422).',
        security: LEARNER,
        params: problemParams,
        body: runBody,
        response: { 200: S.runResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      const { language, source, input, contest } = request.body;
      return reply.send(await practice.run(site, learner, request.params.problem, { language, source }, input, contest));
    },
  );

  routes.get(
    "/practice/:site/problems/:problem/queue",
    {
      schema: {
        tags: PRACTICE,
        summary: "How many are before me at the judge",
        description: "For a problem that runs on the judge: the submissions and runs it does before one sent now, 0 when it would start at once.",
        security: LEARNER,
        params: problemParams,
        response: { 200: z.object({ ahead: z.number().int().min(0) }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      return reply.send({ ahead: await practice.queueAhead(site, request.params.problem) });
    },
  );

  routes.post(
    "/practice/:site/problems/:problem/submit",
    {
      schema: {
        tags: PRACTICE,
        summary: "Submit an answer: judged against every test, and recorded",
        description: "A hidden test comes back as its verdict alone. During a contest that includes the problem, the submission counts on its scoreboard.",
        security: LEARNER,
        params: problemParams,
        body: submitBody,
        response: { 200: verdict, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      await identity?.assertMayContribute(site, learner);
      const { answer, language, contest } = request.body;
      const judged = await practice.submit(site, learner, request.params.problem, answer, language ?? null, contest);
      if (prep === undefined) return reply.send(judged);
      return reply.send({ ...judged, reward: await prep.afterSubmit(site, learner, request.params.problem, judged) });
    },
  );

  routes.get(
    "/practice/:site/problems/:problem/submissions",
    {
      schema: {
        tags: PRACTICE,
        summary: "My submissions of a problem, newest first",
        security: LEARNER,
        params: problemParams,
        querystring: contestQuery,
        response: { 200: z.object({ submissions: z.array(submission).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      const list = await practice.submissions(site, learner, request.params.problem, request.query.contest);
      return reply.send({ submissions: list.map((s) => ({ ...s, inContest: s.contestId !== null })) });
    },
  );

  routes.get(
    "/practice/:site/problems/:problem/draft",
    {
      schema: {
        tags: PRACTICE,
        summary: "My unfinished code on a problem",
        description: "What the page last kept with the account: the source, or a web problem's files as JSON (`{files: {path: text}}`). Both null for none.",
        security: LEARNER,
        params: problemParams,
        response: { 200: z.object({ source: z.string().nullable(), updatedAt: z.string().nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      return reply.send((await practice.codeDraft(site, learner, request.params.problem)) ?? { source: null, updatedAt: null });
    },
  );

  routes.put(
    "/practice/:site/problems/:problem/draft",
    {
      schema: {
        tags: PRACTICE,
        summary: "Keep my unfinished code on a problem",
        description: "The last save counts. A web problem's must be its files as JSON.",
        security: LEARNER,
        params: problemParams,
        body: z.object({ source: z.string().max(262_144) }),
        response: { 200: z.object({ updatedAt: z.string() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      return reply.send({ updatedAt: await practice.saveCodeDraft(site, learner, request.params.problem, request.body.source) });
    },
  );

  routes.get(
    "/practice/:site/problems/:problem/comments",
    { schema: { tags: PRACTICE, summary: "A problem's discussion, for the older pages", security: LEARNER, params: problemParams, response: { 200: z.object({ comments: z.array(comment).readonly() }), ...refusals } } },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      const comments = await socialRefusals(reply, () => practice.comments(site, learner, request.params.problem));
      return comments === null ? undefined : reply.send({ comments });
    },
  );

  routes.post(
    "/practice/:site/problems/:problem/comments",
    {
      schema: {
        tags: PRACTICE,
        summary: "Add to a problem's discussion",
        security: LEARNER,
        params: problemParams,
        body: z.object({ body: z.string().max(4000) }),
        response: { 201: comment, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await learnerOf(site, request, reply);
      if (learner === null) return;
      const comment = await socialRefusals(reply, () => practice.comment(site, learner, request.params.problem, request.body.body));
      return comment === null ? undefined : reply.code(201).send(comment);
    },
  );

  routes.get("/practice/:site/progress", { schema: { tags: PRACTICE, summary: "My progress: solved, streak, activity", security: LEARNER, params: siteParams, response: { 200: progress, ...refusals } } }, async (request, reply) => {
    const site = await siteOf(request);
    const learner = await learnerOf(site, request, reply);
    if (learner === null) return;
    return reply.send(await practice.progress(site, learner));
  });

  routes.get(
    "/practice/:site/leaderboard",
    {
      schema: {
        tags: PRACTICE,
        summary: "Learners by problems solved: closed, always empty",
        security: OPEN,
        params: siteParams,
        response: { 200: z.object({ leaders: z.array(z.object({ rank: z.number(), name: z.string(), ...person, solved: z.number(), you: z.boolean() })).readonly(), closed: z.boolean() }), ...refusals },
      },
    },
    async (request, reply) => {
      await siteOf(request);
      return reply.send({ leaders: [], closed: true });
    },
  );

  routes.get(
    "/practice/:site/contests",
    { schema: { tags: PRACTICE, summary: "Contests: upcoming, running and past", security: OPEN, params: siteParams, response: { 200: z.object({ contests: z.array(contestSummary).readonly() }), ...refusals } } },
    async (request, reply) => {
      const site = await siteOf(request);
      return reply.send({ contests: await practice.contests(site) });
    },
  );

  routes.get(
    "/practice/:site/contests/:contest",
    { schema: { tags: PRACTICE, summary: "A contest: its problems once it starts, and its scoreboard", security: OPEN, params: contestParams, response: { 200: contestView, ...refusals } } },
    async (request, reply) => {
      const site = await siteOf(request);
      return reply.send(await practice.contest(site, request.params.contest, await maybeLearner(site, request)));
    },
  );

  // --- staff ------------------------------------------------------------------------------

  routes.get("/practice-admin/site", { schema: { tags: ADMIN, summary: "This organisation's practice site", security: STAFF, response: { 200: z.object({ site: staffSite }), ...refusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:read");
    if (actor === null) return;
    const site = await practice.siteFor(actor.orgId);
    return reply.send({ site: site === null ? null : { slug: site.slug, title: site.title, welcome: site.welcome, open: site.open } });
  });

  routes.put(
    "/practice-admin/site",
    { schema: { tags: ADMIN, summary: "Open, close or rename the practice site", security: STAFF, body: siteBody, response: { 200: siteBody, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const site = await practice.saveSite(actor.orgId, request.body);
      await service.recordAudit(actor, site.open ? "practice.site_opened" : "practice.site_saved", site.slug);
      return reply.send({ slug: site.slug, title: site.title, welcome: site.welcome, open: site.open });
    },
  );

  routes.get(
    "/practice-admin/problems",
    { schema: { tags: ADMIN, summary: "Every practice problem, answer keys included", security: STAFF, response: { 200: z.object({ problems: z.array(staffProblem).readonly() }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ problems: await practice.staffProblems(actor.orgId) });
    },
  );

  routes.post(
    "/practice-admin/problems",
    {
      schema: {
        tags: ADMIN,
        summary: "Publish a bank question as a practice problem",
        description: "The question is copied: editing the bank later changes nothing published.",
        security: STAFF,
        body: publishBody,
        response: { 201: staffProblem.omit({ submissions: true, solvedBy: true }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      if (actor.kind !== "user") return reply.code(403).send(KEYS_UPLOAD_INSTEAD);
      // Shown to learners unless it says otherwise: that is publishing (VS6).
      // And it copies a bank question, answer key and all: the bank is the
      // exams', which a content role has none of (F4 §3.8).
      const no = (request.body.published === false ? null : refusalOf(actor, "content:publish")) ?? refusalOf(actor, "exam:read_key");
      if (no !== null) return reply.code(403).send(no);
      const { bankQuestionId, ...rest } = request.body;
      const problem = await practice.publish(actor.orgId, {
        bankQuestionId,
        ...Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined)),
      });
      await service.recordAudit(actor, "practice.problem_published", problem.id);
      return reply.code(201).send(problem);
    },
  );

  routes.patch(
    "/practice-admin/problems/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "Edit a practice problem's title, address, difficulty, tags, editorial or visibility",
        description: "`content:edit` while learners do not see it; `content:publish` too once they do, and to show it.",
        security: STAFF,
        params: idParams,
        body: problemPatch,
        response: { 200: staffProblem.omit({ submissions: true, solvedBy: true }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      if (actor.kind !== "user") return reply.code(403).send(KEYS_UPLOAD_INSTEAD);
      // Learners see a change to a shown problem at once, so it is publishing, as showing and hiding it are (VS6).
      const no = request.body.published === true || (await practice.problemShown(actor.orgId, request.params.id)) === true ? refusalOf(actor, "content:publish") : null;
      if (no !== null) return reply.code(403).send(no);
      const patch = Object.fromEntries(Object.entries(request.body).filter(([, v]) => v !== undefined));
      const problem = await practice.updateProblem(actor.orgId, request.params.id, patch);
      await service.recordAudit(actor, "practice.problem_edited", problem.id);
      return reply.send(problem);
    },
  );

  routes.get(
    "/practice-admin/judge",
    {
      schema: {
        tags: ADMIN,
        summary: "The judge's queue, on this server",
        description:
          "Programs running and waiting, by lane (a running contest's go first; the content upload's gates go last, in their own lane), and how many were served and turned away since the server started. For exam:read or content:read.",
        security: STAFF,
        response: {
          200: z.object({
            judge: z
              .object({
                concurrency: z.number(),
                running: z.number().describe("Slots in use on the learners' runner, content's included when it shares that runner."),
                waiting: z.object({ contest: z.number(), practice: z.number(), content: z.number() }),
                served: z.object({ contest: z.number(), practice: z.number(), content: z.number() }),
                refused: z.number().describe("Learners' programs turned away as busy."),
                content: z
                  .object({
                    concurrency: z.number(),
                    running: z.number(),
                    ownRunner: z.boolean().describe("Whether content gates run on a runner of their own (CONTENT_RUNNER_URL)."),
                    refused: z.number().describe("Content programs that found no room; the upload's worker tries them again."),
                  })
                  .describe("The content upload's gates (PLAN P16)."),
              })
              .nullable()
              .describe("Null when no code runner is set up."),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      // Exam readers watched the queue before; its content lane is Learn content's, so content readers see it too (P06, P16).
      // No key reads Learn content, so a key gets in only on exam:read, as before.
      const actor = await staff(request, reply, (a) => (refusalOf(a, "exam:read") === null ? "exam:read" : "content:read"));
      if (actor === null) return;
      return reply.send({ judge: practice.judgeStats() });
    },
  );

  routes.get(
    "/practice-admin/contests",
    { schema: { tags: ADMIN, summary: "Contests", security: STAFF, response: { 200: z.object({ contests: z.array(staffContest).readonly() }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ contests: await practice.staffContests(actor.orgId) });
    },
  );

  // A contest puts its problems in front of learners when it starts, hidden
  // ones included (that is how a contest gets problems nobody has seen), and
  // locks their editorials while it runs: publishing, as the problem of the
  // day is, for up to 26 problems at once (VS6, D32). People only, with
  // two-step sign-in.
  routes.post(
    "/practice-admin/contests",
    { schema: { tags: ADMIN, summary: "Schedule a contest", security: STAFF, body: contestBody, response: { 201: staffContest.omit({ state: true }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const { slug, ...rest } = request.body;
      const contest = await practice.saveContest(actor.orgId, null, { ...rest, ...(slug === undefined ? {} : { slug }) });
      await service.recordAudit(actor, "practice.contest_scheduled", contest.id);
      return reply.code(201).send(contest);
    },
  );

  routes.put(
    "/practice-admin/contests/:id",
    { schema: { tags: ADMIN, summary: "Change a contest", security: STAFF, params: idParams, body: contestBody, response: { 200: staffContest.omit({ state: true }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const { slug, ...rest } = request.body;
      const contest = await practice.saveContest(actor.orgId, request.params.id, { ...rest, ...(slug === undefined ? {} : { slug }) });
      await service.recordAudit(actor, "practice.contest_changed", contest.id);
      return reply.send(contest);
    },
  );

  routes.get(
    "/practice-admin/learners",
    {
      schema: {
        tags: ADMIN,
        summary: "The site's learners and how much each has done",
        security: STAFF,
        response: {
          200: z.object({
            learners: z
              .array(z.object({ id: z.string(), name: z.string(), email: z.string(), joinedAt: z.string(), solved: z.number(), submissions: z.number(), lastActiveAt: z.string().nullable() }))
              .readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:read");
      if (actor === null) return;
      return reply.send({ learners: await practice.learners(actor.orgId) });
    },
  );
}
