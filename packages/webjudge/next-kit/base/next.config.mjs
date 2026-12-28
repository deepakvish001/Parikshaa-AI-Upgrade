import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The project stands in <kit>/work/<name>, and finds its packages in <kit>/node_modules.
const kit = dirname(dirname(dirname(fileURLToPath(import.meta.url))));

/** @type {import("next").NextConfig} */
export default {
  turbopack: { root: kit },
  outputFileTracingRoot: kit,
  poweredByHeader: false,
  // Pictures are the project's own small files: nothing resizes them.
  images: { unoptimized: true },
  // One worker: a judge has one processor for a submission, and each worker holds its own copy of Next.js.
  experimental: { cpus: 1, turbopackFileSystemCacheForBuild: true },
};
