import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { contentRunnerFromEnv, runnerFromEnv, sharedContentClientFromEnv } from "@parikshaa/runner";
import { connect } from "@parikshaa/store";
import { assemble } from "./assemble.js";
import { STALE_MS } from "./content-uploads.js";
import { advisoryExclusive, CONTEST_SWEEP_MS } from "./contest-sweep.js";
import { CloudWhatsApp, Msg91Sender, SmtpMailer } from "./delivery.js";
import { bankFromEnv, supplierFromEnv } from "./gst.js";
import { judgeSettingsFromEnv } from "./judge-queue.js";
import { databaseCheck, diskCheck, judgeCheck, judgeQueueCheck, LOOK_EVERY_MS, messagesCheck, opsAlertsFromEnv, OpsWatch, RequestMeter, requestsCheck, siteCheck, storageCheck, testsCopyCheck } from "./ops-watch.js";
import { copyPlaceFromEnv, DailyTestsCopy } from "./tests-copy.js";
import { mediaPurgeFromEnv } from "./media-routes.js";
import { webPushSender } from "./push.js";
import { androidAppFromEnv } from "./android-app.js";
import { RazorpayGateway } from "./razorpay.js";
import { startSentry } from "./sentry.js";
import { shaFromEnv, trustProxyFromEnv } from "./server.js";
import { storageFromEnv, testsStorageFromEnv } from "./storage.js";
import { LiveKitVideo, liveVideoFromEnv } from "./live-video-provider.js";

/** Read a required environment variable, or fail at boot rather than at 10:00am. */
function required(name: string): string {
  const value = process.env[name];
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function main(): Promise<void> {
  // Connect as the runtime role (parikshaa_app in docker-compose), not the
  // schema owner: row-level security binds the runtime role, and the owner
  // would bypass it. One pool per instance: size it so instances ×
  // DATABASE_POOL_MAX stays under the server's max_connections, with room for
  // migrations and a psql session.
  // A connection the database drops is replaced on the next query; it is
  // logged, by type only, and never takes the process down.
  let connectionLost: (error: Error) => void = () => undefined;
  const sql = connect(required("DATABASE_URL"), {
    max: Number.parseInt(process.env["DATABASE_POOL_MAX"] ?? "20", 10),
    idleTimeoutMs: 60_000,
    connectTimeoutMs: 10_000,
    onError: (error) => connectionLost(error),
  });

  // Code questions need a runner: the in-house one (RUNNER_URL), or Judge0
  // (RUNNER_BACKEND=judge0) with the in-house one behind it. Without either
  // they can be answered but not run, and grading them waits until one is set.
  // A fall back to the in-house runner is logged once the server is up.
  let fellBack: (error: Error) => void = () => undefined;
  const runner = runnerFromEnv(process.env, (error) => fellBack(error));
  // Practice's programs queue for it: so many at once (match the runner's
  // workers), contests first, and a learner told the judge is busy rather
  // than left waiting past JUDGE_WAIT_MS.
  // The content upload's gates (P16, D26) go in their own lane: on
  // CONTENT_RUNNER_URL when it is set, else on the in-house runner (never
  // Judge0), CONTENT_GATE_CONCURRENCY programs at once, behind every learner's.
  // All unset (staging today): the in-house runner, one at a time, through a
  // client of content's own with its longer timeout.
  const contentRunner = contentRunnerFromEnv(process.env);
  const contentClient = contentRunner === undefined ? sharedContentClientFromEnv(process.env) : undefined;
  const settings = judgeSettingsFromEnv(process.env);
  const judge = {
    ...settings,
    content: { ...settings.content, ...(contentRunner !== undefined ? { runner: contentRunner } : contentClient !== undefined ? { client: contentClient } : {}) },
  };

  // Built client bundles, when they are present beside the server. In
  // development the Vite dev servers proxy to this process instead.
  const web = process.env["WEB_ROOT"] ?? fileURLToPath(new URL("../../web/dist", import.meta.url));
  const consoleRoot =
    process.env["CONSOLE_ROOT"] ?? fileURLToPath(new URL("../../console/dist", import.meta.url));
  const clients = existsSync(web) && existsSync(consoleRoot) ? { web, console: consoleRoot } : undefined;

  // Delivery: email over SMTP, SMS through MSG91 and WhatsApp, each optional. Without
  // one, messages for that channel are recorded as skipped, with the reason,
  // and links can still be exported and handed out.
  const smtpUrl = process.env["SMTP_URL"];
  const msg91Key = process.env["MSG91_AUTH_KEY"];
  // WhatsApp through the Cloud API, with Parikshaa's templates approved in the
  // WhatsApp Business account (docs/PILOT.md); optional in the same way.
  const whatsAppToken = process.env["WHATSAPP_TOKEN"];
  const whatsAppLanguage = process.env["WHATSAPP_LANGUAGE"] || undefined;
  const whatsAppUrl = process.env["WHATSAPP_API_URL"] || undefined;

  // Billing (ROADMAP §12): Razorpay to sell prepaid credits, and the supplier
  // Parikshaa's tax invoices are issued by. Both optional: without them,
  // credits can be granted (billing-cli) but not bought.
  const razorpayKey = process.env["RAZORPAY_KEY_ID"];
  const gateway =
    razorpayKey === undefined || razorpayKey === ""
      ? null
      : new RazorpayGateway({
          keyId: razorpayKey,
          keySecret: required("RAZORPAY_KEY_SECRET"),
          webhookSecret: required("RAZORPAY_WEBHOOK_SECRET"),
        });

  // Institutions signing themselves up (pilot readiness): off unless asked
  // for. Every organisation made this way starts prepaid, with a few trial
  // credits, at the price per attempt given here.
  const signup =
    process.env["SELF_SIGNUP"] === "on"
      ? {
          pricePaise: Math.round(Number(required("SIGNUP_PRICE_RUPEES")) * 100),
          // docker-compose passes an unset variable as "": the default then, not NaN.
          trialCredits: Number.parseInt(process.env["SIGNUP_TRIAL_CREDITS"] || "25", 10),
          notify: process.env["SIGNUP_NOTIFY_EMAIL"] || null,
          monthlySpendCapMicroUsd: Math.round(Number(process.env["SIGNUP_SPEND_CAP_USD"] || "10") * 1_000_000),
        }
      : null;
  // A new owner confirms their address before inviting anyone: without email
  // the link could never arrive.
  if (signup !== null && (smtpUrl === undefined || smtpUrl === "")) {
    throw new Error("SELF_SIGNUP=on needs SMTP_URL: a new owner confirms their email address before inviting anyone");
  }
  if (signup !== null && !(signup.pricePaise > 0 && Number.isInteger(signup.trialCredits) && signup.trialCredits >= 0)) {
    throw new Error("SIGNUP_PRICE_RUPEES must be a positive amount and SIGNUP_TRIAL_CREDITS a whole number");
  }
  if (signup !== null && !(signup.monthlySpendCapMicroUsd >= 0)) throw new Error("SIGNUP_SPEND_CAP_USD must be an amount in US dollars");

  // The pilot report each morning goes where new sign-ups are announced; PILOT_REPORT=off keeps it quiet.
  const pilotReportTo = process.env["PILOT_REPORT"] === "off" ? null : process.env["SIGNUP_NOTIFY_EMAIL"] || null;

  // Proctoring photos in Supabase Storage (docs/F1-GO-LIVE-PLAN.md §8.2):
  // SUPABASE_URL and SUPABASE_SECRET_KEY, and MEDIA_BUCKET ("proctor-media"
  // unless set). The bucket is made, private, if it is not there. Without
  // them, photos stay in Postgres as before.
  const blobs = storageFromEnv(process.env);
  if (blobs !== null) await blobs.ensureBucket();
  // Live interviews' video in our own room, and its recording (live-video-provider.ts names the variables). Without
  // them an interview keeps its outside video link.
  const liveVideoProvider = liveVideoFromEnv(process.env);
  if (liveVideoProvider instanceof LiveKitVideo) await liveVideoProvider.prepare();
  // Test sets over 64 KiB (the content import's problems) in their own private bucket, LEARN_TESTS_BUCKET
  // ("learn-tests" unless set), in the same project: Postgres keeps a reference and the samples (test-sets.ts). In
  // production, with no storage, such a set fails its item rather than fill the database.
  const testBlobs = testsStorageFromEnv(process.env);
  if (testBlobs !== null) await testBlobs.ensureBucket();
  const requireTestStorage = process.env["NODE_ENV"] === "production";
  if (requireTestStorage && testBlobs === null) {
    process.stderr.write("No test storage (SUPABASE_URL, SUPABASE_SECRET_KEY): content items with tests over 64 KiB will fail their check, and problems whose tests are stored cannot be judged\n");
  }
  const testsCacheMb = Number.parseInt(process.env["TESTS_CACHE_MB"] || "256", 10);
  // Learn's open pictures are kept by the CDN only when a takedown can empty its copy: VERCEL_PURGE_TOKEN with
  // VERCEL_PROJECT_ID (and VERCEL_ORG_ID for a team's project; plan O34). Without, every picture comes from the API.
  const learnMediaPurge = mediaPurgeFromEnv(process.env);
  if (learnMediaPurge === null) process.stderr.write("No CDN purge (VERCEL_PURGE_TOKEN, VERCEL_PROJECT_ID): Learn's pictures are not kept by the CDN\n");

  const mailer = smtpUrl === undefined || smtpUrl === "" ? null : new SmtpMailer(smtpUrl, required("EMAIL_FROM"));
  // The server watching itself (ops-watch.ts): mail to OPS_ALERT_EMAIL, or to the address that hears of sign-ups;
  // OPS_ALERTS=off mails nobody, and the log and /health/ready still say.
  const alerts = opsAlertsFromEnv(process.env);
  // Faults to Sentry as well as to the log, where SENTRY_DSN says (sentry.ts); without it the log is written as before.
  // Started already by instrument.ts where the server is run with it (the image is), and here where it is not: faults go
  // either way, and requests are timed only with it.
  const sentry = await startSentry(process.env);
  const meter = new RequestMeter();
  let queues: Parameters<typeof judgeQueueCheck>[0] = () => [];
  let watchLog: NonNullable<ConstructorParameters<typeof OpsWatch>[0]["log"]> = () => undefined;
  // The hidden tests' second copy (tests-copy.ts), where TESTS_COPY_S3_* says; none without them.
  const copyPlace = testBlobs === null ? null : copyPlaceFromEnv(process.env);
  let copied: ConstructorParameters<typeof DailyTestsCopy>[0]["log"];
  const testsCopy = testBlobs === null || copyPlace === null ? null : new DailyTestsCopy({ from: testBlobs, to: copyPlace, log: (report) => copied?.(report) });
  if (requireTestStorage && testBlobs !== null && testsCopy === null) process.stderr.write("No second copy of the hidden tests (TESTS_COPY_S3_ENDPOINT and the rest): if the bucket is lost, so are they\n");
  const judges = [
    ["judge", "The code judge", process.env["RUNNER_URL"]],
    ["web-judge", "The web judge", process.env["WEB_RUNNER_URL"]],
  ] as const;
  const watch = new OpsWatch({
    checks: [
      databaseCheck(sql),
      requestsCheck(meter),
      ...judges.flatMap(([id, name, url]) => (url === undefined || url === "" ? [] : [judgeCheck(id, name, url)])),
      judgeQueueCheck(() => queues()),
      messagesCheck(sql),
      ...(testBlobs === null ? [] : [storageCheck(testBlobs)]),
      ...(testsCopy === null ? [] : [testsCopyCheck(testsCopy)]),
      diskCheck(),
      ...((process.env["OPS_WATCH_SITE"] ?? "") === "" ? [] : [siteCheck(process.env["OPS_WATCH_SITE"]!)]),
    ],
    mailer,
    ...alerts,
    log: (level, fields, message) => watchLog(level, fields, message),
  });

  const { app, worker, privacy, billing, identity, dailyReport, prepEngage, sweepMedia, library, questionDrafts, candidates, hirePrivacy, hireScreening, hireTests, hireInterviews, liveVideo, hireChecks, hireOffers, hireStaffMail, hireOperator, contentUploads, contests, learnLanes, judgeStats } = assemble({
    blobs,
    liveVideo: liveVideoProvider,
    testBlobs,
    requireTestStorage,
    // The judge's cache of stored test sets, in MiB of their JSON (TESTS_CACHE_MB, 256 unless set).
    testsCacheBytes: (Number.isFinite(testsCacheMb) && testsCacheMb >= 0 ? testsCacheMb : 256) * 1024 * 1024,
    learnMediaPurge,
    // Parikshaa's own operators, by address: they see and open every organisation (docs/STAGING.md).
    operators: (process.env["PARIKSHAA_OPERATORS"] ?? "").split(","),
    operatorNetworks: (process.env["OPERATOR_ALLOW_CIDRS"] ?? "").split(",").map((n) => n.trim()).filter((n) => n !== ""),
    // Parikshaa's grievance officer for Hire, named in every apply notice (S8).
    // Without both, job pages and applying answer 503: no notice, no applications.
    // Reading applications as they arrive waits for the readings to be measured (docs/HIRE-V2.md §10 P16).
    hireAutoScreen: process.env["HIRE_AUTO_SCREEN"] === "on",
    // The address (slug) of Parikshaa's own Learn site, whose learners sign in to Jobs too; absent: the two are not joined.
    ...((process.env["HIRE_LEARN_SITE"] ?? "") === "" ? {} : { hireLearnSite: process.env["HIRE_LEARN_SITE"]! }),
    hireGrievance:
      (process.env["HIRE_GRIEVANCE_NAME"] ?? "") !== "" && (process.env["HIRE_GRIEVANCE_EMAIL"] ?? "") !== ""
        ? { name: process.env["HIRE_GRIEVANCE_NAME"]!, email: process.env["HIRE_GRIEVANCE_EMAIL"]! }
        : null,
    signup,
    pilotReportTo,
    sql,
    ...(runner === undefined ? {} : { runner }),
    judge,
    // Resolves ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN or an `ant auth login`
    // profile from the environment.
    client: new Anthropic(),
    // Attempt tokens, invitation codes, webhook secrets and Greenhouse keys all
    // derive from this, so rotating it rotates every one of them.
    secret: required("ATTEMPT_TOKEN_SECRET"),
    // Where candidates open their links. Required: a link to the wrong host
    // reaches nobody, and one to localhost reaches everybody's own machine.
    publicUrl: required("PUBLIC_URL"),
    // Wraps every attempt's data key (ROADMAP §11). Keep it outside the
    // database and its backups, and never lose it: `openssl rand -base64 32`.
    dataKey: required("PARIKSHAA_DATA_KEY"),
    gateway,
    // The practice tutor's model (ROADMAP §16); Claude Opus 5.5 when unset.
    ...(process.env["TUTOR_MODEL"] === undefined || process.env["TUTOR_MODEL"] === "" ? {} : { tutorModel: process.env["TUTOR_MODEL"] }),
    // Sahayak's AI is "coming soon in the paid plan" (sahayak.ts TUTOR_COMING_SOON) on every server alike, staging
    // and production. SAHAYAK=on opens it, only on purpose: once the paid plan is.
    ...(process.env["SAHAYAK"] === "on" ? { tutorSoon: false } : {}),
    // Sahayak in a project's workspace (project-agent.ts) is apart from it: PROJECT_AGENT=on opens this server for it, and
    // each site has its own switch. PROJECT_AGENT_MODEL: another model than the cheapest.
    ...(process.env["PROJECT_AGENT"] === "on" ? { projectAgent: (process.env["PROJECT_AGENT_MODEL"] ?? "") === "" ? {} : { model: process.env["PROJECT_AGENT_MODEL"]! } } : {}),
    supplier: supplierFromEnv(process.env),
    bank: bankFromEnv(process.env),
    mailer,
    // Notifications for the learners' daily reminder (Prep §17). A key pair
    // made once with `npx web-push generate-vapid-keys`; keep the private half
    // secret. VAPID_SUBJECT is how a push service reaches you (mailto: or https:).
    push:
      (process.env["VAPID_PUBLIC_KEY"] ?? "") === ""
        ? null
        : webPushSender({ publicKey: required("VAPID_PUBLIC_KEY"), privateKey: required("VAPID_PRIVATE_KEY"), subject: required("VAPID_SUBJECT") }),
    sms: msg91Key === undefined || msg91Key === "" ? null : new Msg91Sender(msg91Key, required("MSG91_TEMPLATE_ID")),
    whatsapp:
      whatsAppToken === undefined || whatsAppToken === ""
        ? null
        : new CloudWhatsApp(whatsAppToken, required("WHATSAPP_PHONE_NUMBER_ID"), {
            ...(whatsAppLanguage === undefined ? {} : { language: whatsAppLanguage }),
            ...(whatsAppUrl === undefined ? {} : { baseUrl: whatsAppUrl }),
          }),
    // Lever's sandbox, for a pilot: https://api.sandbox.lever.co. Lever's own API otherwise.
    ...(process.env["LEVER_API_URL"] ? { atsBases: { lever: process.env["LEVER_API_URL"] } } : {}),
    server: {
      // TRUST_PROXY_HOPS (the proxies you run in front of the API: 2 behind Vercel and Caddy), else TRUST_PROXY=true.
      trustProxy: trustProxyFromEnv(process.env),
      // JSON lines on stdout, one per request; LOG_LEVEL=silent turns them off.
      log: {
        level: process.env["LOG_LEVEL"] ?? "info",
        ...(sentry === null
          ? {}
          : {
              stream: {
                write: (line: string) => {
                  process.stdout.write(line);
                  sentry.line(line);
                },
              },
            }),
      },
      ...(clients === undefined ? {} : { clients }),
      androidApp: androidAppFromEnv(process.env),
      // The commit this server was built from, for /health (GIT_SHA, set by the deploy): a hex sha, or none.
      sha: shaFromEnv(process.env),
      watch: { count: (route, status) => meter.count(route, status), down: () => watch.down() },
      telemetry: sentry?.settings ?? null,
    },
  });
  queues = judgeStats;
  // A fault nothing caught ends the process, as it always did (Docker starts it again), but is told first. Its type and
  // place alone, as everywhere: Node's own print of it would have the message.
  if (sentry !== null) {
    process.once("uncaughtException", (error: unknown) => {
      const failure = error instanceof Error ? (error as Error & { code?: unknown }) : null;
      const code = failure?.code;
      app.log.fatal({ err: { type: failure?.name ?? typeof error, ...(typeof code === "string" ? { code } : {}), stack: (failure?.stack ?? "").split("\n").filter((l) => /^\s+at /.test(l)).slice(0, 12).join("\n") } }, "the server stopped");
      void sentry.flush().finally(() => process.exit(1));
    });
  }
  watchLog = (level, fields, message) => app.log[level](fields, message);

  // The Parikshaa Library (G2): its built-in questions are filed at every
  // start, so a new database has them and an updated release versions them.
  // Several instances doing this at once is safe; LIBRARY_SEED=off skips it.
  if (process.env["LIBRARY_SEED"] !== "off") {
    const filed = await library.seedAtBoot();
    if (filed.added + filed.updated > 0) app.log.info(filed, "library questions filed");
  }

  connectionLost = (error) =>
    app.log.warn({ err: { type: error.name, code: (error as { code?: unknown }).code } }, "database connection lost");
  fellBack = (error) => app.log.warn({ err: { type: error.name, message: error.message } }, "Judge0 unavailable; running code on the in-house runner");

  // Every instance runs a worker; the outbox's SKIP LOCKED claims keep them
  // from sending anything twice. Set DELIVERY_WORKER=off to run API-only nodes.
  let delivering: ReturnType<typeof setInterval> | undefined;
  let screening: ReturnType<typeof setInterval> | undefined;
  let checks: ReturnType<typeof setInterval> | undefined;
  let drafting: ReturnType<typeof setInterval> | undefined;
  if (process.env["DELIVERY_WORKER"] !== "off") {
    let busy = false;
    delivering = setInterval(() => {
      if (busy) return;
      busy = true;
      worker
        .tick()
        // By type only: a failed claim's message can quote a row.
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "delivery tick failed"))
        .finally(() => (busy = false));
    }, 5_000);
    // Hire's AI readings take tens of seconds each: a loop of their own, so no mail waits for one (F8).
    let reading = false;
    screening = setInterval(() => {
      if (reading) return;
      reading = true;
      hireScreening
        .tick()
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "screening tick failed"))
        .finally(() => (reading = false));
    }, 5_000);
    // The checks after an applicant's test, the AI's look at the photos among them: the same, apart from the readings.
    let checking = false;
    checks = setInterval(() => {
      if (checking) return;
      checking = true;
      hireChecks
        .tick()
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "hire checks tick failed"))
        .finally(() => (checking = false));
    }, 5_000);
    // Questions drafted for a bank (H6): a minute or more each, so apart from everything a candidate waits for.
    let writing = false;
    drafting = setInterval(() => {
      if (writing) return;
      writing = true;
      questionDrafts
        .tick()
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "question drafts tick failed"))
        .finally(() => (writing = false));
    }, 5_000);
  }

  // Retention (ROADMAP §11): hourly, erase closed attempts past their
  // organisation's retention period. Idempotent across instances.
  // A proctored contest's clock and the server's own signals (docs/learn/CONTEST.md §5.4): every 15 s a contest goes
  // live at its start and ends after its last deadline; quiet beats, a camera or screen gone, a phone gone quiet and the
  // integrity rules are recorded. One process at a time: a transaction-level advisory lock on the pool (never PGlite).
  const contestSweep = contests.sweep;
  const sweepingContests =
    contestSweep === undefined
      ? undefined
      : setInterval(() => {
          contestSweep.tick(advisoryExclusive(sql)).catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "contest sweep failed"));
        }, CONTEST_SWEEP_MS);
  sweepingContests?.unref();

  // A job's tests and interviews nobody opened before they closed (docs/HIRE-V2.md §10 P6, P10): said so within five minutes.
  const expiring = setInterval(
    () => {
      void hireTests.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "hire tests tick failed"));
      void hireInterviews.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "hire interviews tick failed"));
      void hireOffers.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "hire offers tick failed"));
      void hireStaffMail.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "hire morning mail failed"));
    },
    5 * 60 * 1000,
  );
  expiring.unref();
  // Recordings of interviews: saved, or deleted, within a minute of being ready to be (live-video.ts).
  const recordings = setInterval(() => {
    void liveVideo.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "interview recordings tick failed"));
  }, 60_000);
  recordings.unref();

  let retaining: ReturnType<typeof setInterval> | undefined;
  if (process.env["RETENTION_WORKER"] !== "off") {
    const sweep = () =>
      privacy
        .sweep()
        .then((erased) => (erased > 0 ? app.log.info({ erased }, "retention sweep") : undefined))
        .then(() => privacy.sweepTutor())
        .then((deleted) => (deleted > 0 ? app.log.info({ deleted }, "tutor chats past 180 days deleted") : undefined))
        .then(() => sweepMedia())
        .then((deleted) => (deleted > 0 ? app.log.info({ deleted }, "erased attempts' photos deleted from storage") : undefined))
        .then(() => candidates.sweep())
        .then((swept) => (swept.warned + swept.erased > 0 ? app.log.info({ warned: swept.warned, erased: swept.erased }, "unused candidate accounts") : undefined))
        .then(() => hirePrivacy.sweep())
        .then((swept) => (swept.erased + swept.lapsed + swept.closed > 0 ? app.log.info(swept, "hire retention sweep") : undefined))
        .then(() => hireOperator.sweep())
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "retention sweep failed"))
        // Learn's lanes keep themselves tidy (learn-lanes.ts), whatever happened above; each logs its own failure.
        .then(() => learnLanes.sweep());
    retaining = setInterval(sweep, 60 * 60 * 1000);
    setTimeout(sweep, 60_000).unref();
  }

  // Invoicing (ROADMAP §12): early each month, last month's usage invoice to
  // every invoiced organisation. Checked every six hours; issuing is
  // idempotent, so several instances and restarts issue each invoice once.
  let invoicing: ReturnType<typeof setInterval> | undefined;
  if (process.env["INVOICE_WORKER"] !== "off") {
    const run = () =>
      identity
        .organisationIds()
        .then((orgs) => billing.invoiceLastMonth(orgs))
        .then((issued) => (issued > 0 ? app.log.info({ issued }, "monthly invoices") : undefined))
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "monthly invoicing failed"));
    invoicing = setInterval(run, 6 * 60 * 60 * 1000);
    setTimeout(run, 120_000).unref();
  }

  // The pilot report (docs/PILOT.md), mailed to the operator after 8 am IST.
  // Checked every quarter hour; the day's item has a fixed id, so several
  // instances and restarts send it once.
  let reporting: ReturnType<typeof setInterval> | undefined;
  if (dailyReport !== null) {
    const check = () =>
      dailyReport
        .due()
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "pilot report failed"));
    reporting = setInterval(check, 15 * 60 * 1000);
    setTimeout(check, 90_000).unref();
  }

  // Learners' daily reminders (Prep blueprint F2): checked every quarter hour
  // for the hour's; each learner is taken once a day, so several instances
  // and restarts send each reminder once.
  let reminding: ReturnType<typeof setInterval> | undefined;
  if (process.env["REMINDER_WORKER"] !== "off") {
    const remind = () =>
      identity
        .organisationIds()
        .then((orgs) => prepEngage.queueDue(orgs))
        .then((queued) => (queued > 0 ? app.log.info({ queued }, "learner reminders") : undefined))
        .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "learner reminders failed"));
    reminding = setInterval(remind, 15 * 60 * 1000);
    setTimeout(remind, 150_000).unref();
  }

  // The content upload's gates (P16): items left waiting by a restart, or put
  // back by a worker while the runner was away, are taken up again every five
  // minutes (and soon after boot), without anyone opening the upload. Claims
  // keep several instances from checking an item twice.
  const resume = () =>
    identity
      .organisationIds()
      .then((orgs) => contentUploads.resume(orgs))
      .then((woken) => (woken > 0 ? app.log.info({ woken }, "content checks resumed") : undefined))
      .catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "resuming content checks failed"));
  const resuming = setInterval(resume, STALE_MS);
  setTimeout(resume, 30_000).unref();

  const watching = setInterval(() => {
    void watch.tick().catch((error: unknown) => app.log.error({ err: { type: error instanceof Error ? error.name : typeof error } }, "ops watch failed"));
  }, LOOK_EVERY_MS);
  watching.unref();
  if (testsCopy !== null) {
    copied = ({ sets, copied: now, bad }) => app.log.info({ sets, copied: now, bad: bad.length }, "hidden tests copied");
    setInterval(() => void testsCopy.run(), 24 * 60 * 60 * 1000).unref();
    setTimeout(() => void testsCopy.run(), 10 * 60 * 1000).unref();
  }

  const port = Number.parseInt(process.env["PORT"] ?? "3000", 10);
  await app.listen({ port, host: "0.0.0.0" });
  app.log.info({ port }, "listening");

  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.once(signal, () => {
      clearInterval(watching);
      clearInterval(delivering);
      clearInterval(screening);
      clearInterval(drafting);
      clearInterval(checks);
      clearInterval(expiring);
      clearInterval(recordings);
      clearInterval(retaining);
      clearInterval(invoicing);
      clearInterval(reporting);
      clearInterval(reminding);
      clearInterval(resuming);
      if (sweepingContests !== undefined) clearInterval(sweepingContests);
      void app.close().then(() => sql.end()).then(() => sentry?.flush()).then(() => process.exit(0));
    });
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
