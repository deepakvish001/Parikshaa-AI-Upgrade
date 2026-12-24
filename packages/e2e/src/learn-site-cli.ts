import { hashPassword } from "@parikshaa/api";
import { seedLearnSite } from "./learn-site.js";

/**
 * A Learn site on a local e2e server (`node dist/server.js`) and its database (database.ts), for a run of staging's page visits here:
 *
 *   node dist/learn-site-cli.js http://localhost:4173     prints STAGING_SITE and STAGING_LEARNER_* for playwright.staging.config.ts
 */
const base = process.argv[2] ?? "http://localhost:4173";
const made = await seedLearnSite(`${base}/api`, hashPassword, { learners: 1, modules: 2, lessons: 2 });
process.stdout.write(`STAGING_URL=${base} STAGING_SITE=${made.site} STAGING_TRACK=${made.course} STAGING_LEARNER_EMAIL=${made.learners[0]!.email} STAGING_LEARNER_PASSWORD='a long enough password'\n`);
