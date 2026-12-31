import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { PROJECT_AGENT, PROJECT_CLOCK, PROJECT_LANGUAGES, TEXT_LANGUAGES } from "@parikshaa/core";
import { textLang } from "./content-view.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnProjects } from "./learn-projects.js";
import type { ProjectAgent } from "./project-agent.js";
import * as S from "./schemas.js";
import { LoginThrottle } from "./staff-auth.js";

/** The answers' shapes: core learn-projects.ts, which the web takes them from. */
const lang = z.enum(TEXT_LANGUAGES);
const language = z.enum(PROJECT_LANGUAGES);
const words = z.object({ en: z.string(), hg: z.string() });
const points = z.number().int().min(0).max(100).nullable();
const state = z.enum(["running", "late", "over"]).describe("`late`: its clock ran out, and I may go on without it.");
const running = z.object({ runId: z.string(), slug: z.string(), title: z.string(), state: z.enum(["running", "late"]), endsAt: z.string(), now: z.string().describe("The server's clock when it answered: count by it."), best: points }).nullable();
const card = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  textLanguage: lang,
  kind: z.enum(["build", "fix", "design", "ai"]),
  difficulty: z.enum(["easy", "medium", "hard"]),
  minutes: z.number().int(),
  topics: z.array(z.string()).readonly(),
  languages: z.array(language).readonly(),
  best: points.describe("My best points in any run; null before the first."),
});
const list = z.object({ projects: z.array(card).readonly(), running });
const group = z.object({ id: z.string(), title: words, worth: z.number().int() });
const said = z.boolean().nullable();
const share = z.object({ yes: z.number().int(), of: z.number().int() }).nullable();
const votes = z.object({ helpful: share, interview: share.describe("How many of those who said met one like it in an interview."), mine: z.object({ helpful: said, interview: said }) });
const board = z.object({
  open: z.boolean().describe("False while fewer learners are on it than the site asks for: nobody is named."),
  people: z.number().int(),
  rows: z.array(z.object({ rank: z.number().int(), name: z.string().describe("The name they chose for the leaderboard."), points: z.number().int(), seconds: z.number().int().describe("From the run's start to that submission."), language, you: z.boolean() })).readonly(),
  me: z.object({ joined: z.boolean(), shown: z.boolean().describe("I agreed that the board names my projects."), rank: z.number().int().nullable(), best: z.object({ points: z.number().int(), seconds: z.number().int() }).nullable() }),
});
const page = card.extend({
  ai: z.enum(["allowed", "hints", "off"]),
  brief: z.string(),
  groups: z.array(group).readonly(),
  shownChecks: z.number().int(),
  hiddenChecks: z.number().int(),
  runs: z.array(z.object({ id: z.string(), language, state, startedAt: z.string(), best: points, lateBest: points, submissions: z.number().int() })).readonly(),
  running,
  votes: votes.describe("What learners say of it. Counts are null until 20 have said."),
  board: z.boolean().describe("Whether projects have a board here."),
  startsLeft: z.number().int().nullable().describe("Runs I may still start today, Indian time; null when signed out."),
});
const files = z.record(z.string().max(80), z.string().max(60_000));
const submission = z.object({
  id: z.string(),
  at: z.string(),
  after: z.number().int().describe("Seconds from the run's start."),
  late: z.boolean(),
  by: z.enum(["learner", "clock"]),
  afterReference: z.boolean(),
  withAi: z.boolean().describe("Sent after Sahayak had answered in this run."),
  points: points.describe("Null while it waits for the judge: read the run again in a few seconds."),
  parts: z.array(z.object({ id: z.string(), worth: z.number(), points: z.number(), passed: z.number(), of: z.number() })).readonly(),
  checks: z.array(z.object({ id: z.string(), status: z.string(), said: z.string().nullable().describe("What the judge saw, as JSON; null for a hidden check.") })).readonly().describe("Of the newest judged one alone."),
});
const runView = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  textLanguage: lang,
  state,
  language,
  startedAt: z.string(),
  endsAt: z.string(),
  now: z.string(),
  extrasLeft: z.number().int(),
  endedBy: z.enum(["learner", "clock"]).nullable(),
  setup: z.object({
    entry: z.string(),
    allowNew: z.boolean(),
    runs: z.enum(["server", "program"]),
    start: z.string(),
    packages: z.array(z.string()).readonly(),
    files: z.array(z.object({ path: z.string(), content: z.string(), readOnly: z.boolean().optional() })).readonly(),
  }),
  readme: z.string(),
  files: files.describe("My files as last saved, without the project's read-only ones."),
  saves: z.number().int().describe("Send it back with the next save."),
  groups: z.array(group).readonly(),
  checks: z.array(z.object({ id: z.string(), group: z.string(), shown: z.boolean(), title: words })).readonly().describe("The hidden ones too, once a submission is judged."),
  hiddenChecks: z.number().int(),
  hints: z.array(z.object({ title: z.string(), steps: z.array(z.string()).readonly() })).readonly(),
  submissions: z.array(submission).readonly(),
  queue: z.number().int().nullable().describe("Programs before mine at the judge, as far as this server knows; null when nothing of mine waits."),
  best: points,
  lateBest: points,
  runs: z.number().int(),
  explain: z.array(z.object({ q: z.string(), answer: z.string().nullable(), good: z.string().nullable(), mark: z.number().int().nullable() })).readonly().describe("Empty until the run's clock has stopped with something submitted, or 100 points."),
  reference: z.enum(["closed", "open", "seen"]),
  sahayak: z.boolean().describe("Whether Sahayak is in this workspace: read `/talk`."),
  aiUse: z.object({ asked: z.number().int(), accepted: z.number().int(), rejected: z.number().int() }).describe("My messages it answered, and its changes I said yes and no to."),
});
const edit = z.object({ find: z.string(), replace: z.string() });
const talk = z.object({
  mode: z.enum(["changes", "explains"]).describe("`explains`: it proposes no change and writes no code."),
  shut: z.enum(["over", "explain", "test", "contest", "month", "spent"]).nullable().describe("Why it takes no message now; null when it does."),
  turns: z.array(z.object({
    n: z.number().int(),
    at: z.string(),
    ask: z.string(),
    state: z.enum(["working", "answered", "failed"]).describe("`working`: read the talk again in a few seconds. `failed`: no answer came, and it was not counted."),
    looked: z.array(z.object({ did: z.enum(["list", "read", "search", "run"]), what: z.string().optional(), passed: z.number().int().optional(), of: z.number().int().optional() })).readonly().describe("What it did before it answered."),
    answer: z.string(),
    change: z.object({ path: z.string(), edits: z.array(edit).readonly(), why: z.string(), said: z.enum(["accepted", "rejected"]).nullable(), reason: z.string().nullable() }).nullable().describe("A change it proposes: in no file until I accept it."),
  })).readonly(),
  left: z.number().int().describe("Messages I may still send in this run today."),
});
const staffRow = z.object({
  slug: z.string(), title: z.string(), kind: z.string(), difficulty: z.string(), minutes: z.number(), languages: z.array(z.string()).readonly(), version: z.number(), published: z.boolean(),
  learners: z.number(), runs: z.number(), solved: z.number(),
});

const projectAt = laneSite.extend({ project: z.string().min(1).max(80) });
const runAt = laneSite.extend({ id: z.string().min(1).max(64) });
const reading = z.object({ textLang: textLang.optional() });
const given = z.object({ files, saves: z.number().int().min(0).describe("The run's `saves` as this page last read it: 409 `changed_elsewhere` when another page has saved since.") });
/** A learner's own words. The database keeps no NUL, and nobody types one. */
const own = (least: number, most: number) => z.string().trim().min(least).max(most).regex(/^[^\u0000]*$/);
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

/**
 * Projects: the learner's routes under `/practice/:site/projects` and `/practice/:site/project-runs`, and staff's list.
 * Every learner's route answers 404 `off` while the site has them off (`projects`). What is not the learner's own run is
 * not found.
 */
export function registerLearnProjectsRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnProjects, agent: ProjectAgent): void {
  const guards = laneGuards(deps);
  const { base } = deps;
  /** Starting, adding time, ending, answering: 60 in ten minutes for one learner. */
  const acts = new LoginThrottle({ limit: 60, windowMs: 10 * 60_000, now: base.now });
  /** Messages to Sahayak, each of which costs: 20 in ten minutes. */
  const asks = new LoginThrottle({ limit: 20, windowMs: 10 * 60_000, now: base.now });
  /** Saves: a page sends one every few seconds while the learner types. */
  const saves = new LoginThrottle({ limit: 400, windowMs: 10 * 60_000, now: base.now });
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const limited = async (reply: FastifyReply, throttle: LoginThrottle, learnerId: string): Promise<boolean> => {
    if (!throttle.blocked("project", learnerId)) {
      throttle.failed("project", learnerId);
      return true;
    }
    await reply.code(429).header("retry-after", "600").send({ error: "too_many_requests", message: "Too many tries. Wait a few minutes and try again" });
    return false;
  };
  const on = async (orgId: Parameters<typeof base.settings>[0], reply: FastifyReply): Promise<boolean> => {
    if ((await base.settings(orgId)).features.projects) return true;
    await reply.code(404).send({ error: "off", message: "This is not open on this site" });
    return false;
  };
  const learnerOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await guards.signedIn(request, reply);
    return who !== null && (await on(who.site.orgId, reply)) ? who : null;
  };
  /** The same, held to a rate. */
  const actorOf = async (request: FastifyRequest, reply: FastifyReply, throttle = acts) => {
    const who = await learnerOf(request, reply);
    return who !== null && (await limited(reply, throttle, who.learner.id)) ? who : null;
  };
  const schema = <R extends object>(summary: string, description: string, response: R) => ({ tags: LANE_PRACTICE, summary, description, security: LANE_LEARNER, response: { ...response, ...refusals } });

  routes.get(
    "/practice/:site/projects",
    { schema: { ...schema("The projects", "Small real systems to build or mend in a timed run. Signed in: my best points in each, and my run that is not over. 404 `off` while the site has them off, as every route below.", { 200: list }), security: LANE_OPEN, params: laneSite, querystring: reading } },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await on(site.orgId, reply))) return;
      return mine(reply).send(await lane.list(site, await guards.visitor(site, request), request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/projects/:project",
    { schema: { ...schema("A project's page", "Its brief, how its points are given, and my runs of it. What its hidden checks are is not told.", { 200: page }), security: LANE_OPEN, params: projectAt, querystring: reading } },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await on(site.orgId, reply))) return;
      return mine(reply).send(await lane.page(site, await guards.visitor(site, request), request.params.project, request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/projects/:project/board",
    { schema: { ...schema("A project's board", "Each learner's best submission within the time and before our answer: more points first, then less time. Only learners who joined the leaderboard and agreed that it names their projects. 404 while the site has no such board.", { 200: board }), params: projectAt } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.board(who.site, who.learner, request.params.project));
    },
  );
  routes.put(
    "/practice/:site/projects/:project/votes",
    { schema: { ...schema("Say what I think of a project", "Whether it helped me, and whether I met one like it in an interview; null takes a word back. Only after I have submitted something for it: else 409 `not_yet`. Others see counts alone.", { 200: votes }), params: projectAt, body: z.object({ helpful: said, interview: said }) } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.vote(who.site, who.learner, request.params.project, request.body));
    },
  );
  routes.post(
    "/practice/:site/projects/:project/runs",
    {
      schema: {
        ...schema(
          "Start a run",
          `The clock starts here, on the server, and the language stays. One clock at a time: started again, or from two tabs at once, it answers the run whose clock runs (200, of whichever project it is), else 201. ${PROJECT_CLOCK.startsADay} new runs a day, then 409 \`limit_reached\`.`,
          { 200: runView, 201: runView },
        ),
        params: projectAt,
        querystring: reading,
        body: z.object({ language }),
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      const started = await lane.start(who.site, who.learner, request.params.project, request.body.language, request.query.textLang);
      return mine(reply).code(started.fresh ? 201 : 200).send(started.run);
    },
  );
  routes.get(
    "/practice/:site/project-runs/:id",
    { schema: { ...schema("My run", "Its files, clock and submissions. While `points` of one is null, read it again every few seconds.", { 200: runView }), params: runAt, querystring: reading } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.run(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );
  routes.put(
    "/practice/:site/project-runs/:id/files",
    { bodyLimit: 512 * 1024, schema: { ...schema("Save my files", "As I type. The project's read-only files are left as they are, whatever is sent.", { 200: z.object({ saves: z.number().int() }) }), params: runAt, body: given } },
    async (request, reply) => {
      const who = await actorOf(request, reply, saves);
      if (who === null) return;
      return mine(reply).send(await lane.save(who.site, who.learner, request.params.id, request.body));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/run",
    {
      bodyLimit: 512 * 1024,
      schema: { ...schema("Run the checks that are shown, or requests of my own", "On the web judge, at the rate of a problem's Run. It gives no points and saves nothing. `input`: my own requests, as a server problem's Run takes them.", { 200: S.runResponse }), params: runAt, body: z.object({ files, input: z.string().max(50_000).optional() }) },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.tryOut(who.site, who.learner, request.params.id, request.body.files, request.body.input));
    },
  );
  routes.get(
    "/practice/:site/project-queue",
    { schema: { ...schema("How many programs the web judge does before one sent now", "The least there can be, as this server sees it.", { 200: z.object({ ahead: z.number().int() }) }), params: laneSite } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send({ ahead: base.practice.projectsAhead() });
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/submit",
    {
      bodyLimit: 512 * 1024,
      schema: {
        ...schema("Submit for points", "Kept, and answered at once: the points come when the judge has done it. It counts by when it came in. One at a time: 409 `not_yet` while the last one waits, unless it is the same files.", { 202: runView }),
        params: runAt,
        querystring: reading,
        body: given,
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).code(202).send(await lane.submit(who.site, who.learner, request.params.id, request.body, request.query.textLang));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/extend",
    { schema: { ...schema(`Add ${PROJECT_CLOCK.extraMinutes} minutes`, `At most ${PROJECT_CLOCK.extras} times in a run, while its clock runs: 409 \`limit_reached\` after.`, { 200: runView }), params: runAt, querystring: reading } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.extend(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/end",
    { schema: { ...schema("End my run", "What I changed since my last submission is sent. Ending it again changes nothing.", { 200: runView }), params: runAt, querystring: reading } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.end(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/project-runs/:id/reference",
    {
      schema: {
        ...schema("Our answer", "Once the run's clock has stopped with something submitted, or at 100 points; 409 `not_yet` before. From the first time on, what I submit to this project is marked as after it.", { 200: z.object({ files, editorial: z.string(), textLanguage: lang }) }),
        params: runAt,
        querystring: reading,
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.reference(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/words",
    {
      schema: {
        ...schema("Explain my work", "My own answer to one of the project's questions; then a good answer is shown, and `mark` says whether mine had it: 0 yes, 1 partly, 2 no.", { 200: runView }),
        params: runAt,
        querystring: reading,
        body: z.object({ question: z.number().int().min(0).max(20), answer: z.string().trim().min(15).max(4_000).optional(), mark: z.number().int().min(0).max(2).optional() }),
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      const { question, answer, mark } = request.body;
      if ((answer === undefined) === (mark === undefined)) return reply.code(400).send({ error: "invalid", message: "An answer or a mark, one of them" });
      return mine(reply).send(await lane.say(who.site, who.learner, request.params.id, question, answer === undefined ? { mark: mark! } : { answer }, request.query.textLang));
    },
  );

  // --- Sahayak -------------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/project-runs/:id/talk",
    { schema: { ...schema("My talk with Sahayak in this run", "404 where it is not in the workspace: the run's `sahayak` says so. While a turn is `working`, read it again every few seconds.", { 200: talk }), params: runAt } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      return who === null ? undefined : mine(reply).send(await agent.talk(who.site, who.learner, request.params.id));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/ask",
    {
      schema: {
        ...schema(
          "Ask Sahayak",
          `Taken and answered at once: its answer comes in the talk. It reads my files as last saved, never the hidden checks or our answer, and may propose one change. One at a time, and not while a change waits for my yes or no: 409 \`not_yet\`. ${PROJECT_AGENT.asks} messages in a run and ${PROJECT_AGENT.asksADay} in a day, then 409 \`limit_reached\`. 403 while it is shut.`,
          { 202: talk },
        ),
        params: runAt,
        body: z.object({ text: own(1, PROJECT_AGENT.askLength), saves: given.shape.saves }),
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply, asks);
      return who === null ? undefined : mine(reply).code(202).send(await agent.ask(who.site, who.learner, request.params.id, request.body));
    },
  );
  routes.post(
    "/practice/:site/project-runs/:id/changes/:n",
    {
      schema: {
        ...schema("Accept or reject a change of Sahayak's", "With a line of my own on why. Accepted, it is put into my files as they are now, and they are answered: 409 `change_moved` when that part of the file is not as it was. The same word sent twice changes nothing.", { 200: z.object({ talk, files, saves: z.number().int() }) }),
        params: runAt.extend({ n: z.coerce.number().int().min(1).max(10_000) }),
        body: z.object({ yes: z.boolean(), reason: own(PROJECT_AGENT.reasonLeast, PROJECT_AGENT.reasonLength), saves: given.shape.saves }),
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      return who === null ? undefined : mine(reply).send(await agent.decide(who.site, who.learner, request.params.id, request.params.n, request.body));
    },
  );

  // --- staff ---------------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/projects",
    { schema: { tags: LANE_ADMIN, summary: "The site's projects, and how they are used", security: LANE_STAFF, response: { 200: z.object({ projects: z.array(staffRow).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ projects: await lane.staffList(actor.orgId) });
    },
  );
  routes.put(
    "/practice-admin/projects/:project",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Put a project on learners' list, or take it off",
        description: "Runs of one taken off go on. A new version published later leaves it as it is.",
        security: LANE_STAFF,
        params: z.object({ project: z.string().min(1).max(80) }),
        body: z.object({ published: z.boolean() }),
        response: { 200: z.object({ projects: z.array(staffRow).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:publish");
      if (actor === null) return;
      const { published } = request.body;
      await lane.publish(actor.orgId, request.params.project, published);
      await base.service.recordAudit(actor, published ? "learn.project_shown" : "learn.project_hidden", request.params.project);
      return reply.send({ projects: await lane.staffList(actor.orgId) });
    },
  );
}
