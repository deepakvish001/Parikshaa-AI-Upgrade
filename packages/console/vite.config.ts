import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/console/",
  server: {
    port: 5174,
    proxy: { "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") } },
  },
  resolve: {
    alias: {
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
    rolldownOptions: {
      output: {
        codeSplitting: {
          // A group is what it names, and leaves React where it was.
          includeDependenciesRecursively: false,
          groups: [
            { name: "announcement", test: (id: string) => /packages[\\/]core[\\/]src[\\/]learn-announcement\.ts$/.test(id) },
            // Hiring's parts, apart from the switch between its pages (HireApp): each page uses more of them.
            { name: "hire-kit", test: (id: string) => /src[\\/]hire[\\/]hire-(kit|api|nav)\.tsx?$/.test(id) },
            // useQuery stays in the chunk it had: with Hiring's screens in, rolldown folded it into the entry (190.6 KB of 190,
            // the same bytes at start; measured 29 Dec 2026).
            { name: "useQuery", test: (id: string) => /@tanstack[\\/](react-query[\\/].*[\\/](useQuery|useBaseQuery|errorBoundaryUtils|suspense|IsRestoringProvider|QueryErrorResetBoundary|QueryClientProvider)|query-core[\\/].*[\\/](queryObserver|query|retryer|thenable|onlineManager|infiniteQueryBehavior|focusManager|notifyManager|removable|subscribable|timeoutManager|environmentManager|utils))\.js$/.test(id) },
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
