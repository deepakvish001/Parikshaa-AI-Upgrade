/**
 * Loaded before the server (`node --import ./packages/api/dist/instrument.js packages/api/dist/main.js`, Dockerfile): Sentry's SDK times
 * Fastify and Postgres only when it is there before they are. Without SENTRY_DSN it does nothing.
 */
import { startSentry } from "./sentry.js";

await startSentry(process.env);
