import { warmCache } from "./next.js";

/** `node dist/next-warm.js`: makes `next-kit/cache`, once, where the image is built (Dockerfile.nextjudge) or a judge is timed. */
await warmCache();
