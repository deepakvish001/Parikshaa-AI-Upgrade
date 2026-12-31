import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // Parts of Sentry's SDK (brand/src/watch.ts) no page of ours uses: its own logging, frames and shadow trees in a
  // recording, and its worker (what we send is tidied first, then compressed).
  define: { __SENTRY_DEBUG__: "false", __RRWEB_EXCLUDE_IFRAME__: "true", __RRWEB_EXCLUDE_SHADOW_DOM__: "true", __SENTRY_EXCLUDE_REPLAY_WORKER__: "true" },
  base: "/console/",
  server: {
    port: 5174,
    proxy: { "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") } },
  },
  resolve: {
    alias: {
      // The page beside the real API, for src/hire/road.test.tsx alone (`@vitest-environment hire-road`): the web's own.
      "vitest-environment-hire-road": fileURLToPath(new URL("../web/src/hire/road-environment.ts", import.meta.url)),
      "@parikshaa/core/browser": fileURLToPath(new URL("../core/src/browser.ts", import.meta.url)),
      "@parikshaa/core/scene": fileURLToPath(new URL("../core/src/scene.ts", import.meta.url)),
      "@parikshaa/core/visual": fileURLToPath(new URL("../core/src/visuals.ts", import.meta.url)),
    },
  },
  // Learn's announcements' core (learn-announcement.ts) in a chunk of its own, for the lazy Announcements tab
  // (LearnAnnouncements.tsx). Left to rolldown, that one module of core, which the entry does not use, in a lazy chunk
  // split the entry into a dozen pieces (api, kit, ui and icons; measured 15 Dec 2026), as web's vite.config.ts and
  // chunks.test.ts record for its own core.
  build: {
    // For Sentry alone, on a deploy (scripts/source-maps.mjs takes them out before anything is published); no file names its map.
    sourcemap: process.env["SOURCE_MAPS"] === "on" ? "hidden" : false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            { name: "announcement", test: (id: string) => /packages[\\/]core[\\/]src[\\/]learn-announcement\.ts$/.test(id) },
            // The query library's shared parts, held in the chunk they always had; what only the entry uses stays in it. Left to
            // rolldown, half of them moved into the entry when Hiring's screens came (29 Dec 2026).
            {
              name: "useQuery",
              test: (id: string) =>
                /@tanstack[\\/](react-query|query-core)[\\/].*[\\/](?!(queryClient|queryCache|mutationCache|mutation|mutationObserver|useMutation|infiniteQueryObserver|useInfiniteQuery)\.)\w+\.js$/.test(id),
            },
          ],
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test-setup.ts"],
    include: ["src/**/*.test.tsx", "src/**/*.test.ts"],
  },
});
