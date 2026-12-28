/** @type {import("next").NextConfig} */
export default {
  // The packages stand outside the project's folder, behind a link: the root has to hold both.
  turbopack: { root: "/" },
  outputFileTracingRoot: "/",
  // `cache_components` of the problem's setup.
  cacheComponents: process.env.KIT_CACHE_COMPONENTS === "1",
  poweredByHeader: false,
  // Pictures are the project's own small files: nothing resizes them.
  images: { unoptimized: true },
  // One worker: a judge has one processor for a submission, and each worker holds its own copy of Next.js.
  experimental: { cpus: 1, turbopackFileSystemCacheForBuild: true },
};
