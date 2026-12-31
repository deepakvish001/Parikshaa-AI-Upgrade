import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/**
 * The commit a build came from, as `<meta name="parikshaa-build" content="<sha>">`
 * in index.html, from GIT_SHA (the deploy workflow sets it, .github/workflows/deploy-web.yml).
 * Staging's acceptance suite reads it to check that the pages and the API run the
 * same commit (docs/learn/launch/STAGING-ACCEPTANCE.md, T0). Unset, as in
 * development and the tests, nothing is added; anything but a commit id stops the build.
 */
function buildMeta(): Plugin {
  const sha = process.env["GIT_SHA"] ?? "";
  if (sha !== "" && !/^[0-9a-f]{7,40}$/.test(sha)) throw new Error(`GIT_SHA should be a commit id (hex), not ${JSON.stringify(sha)}`);
  return {
    name: "parikshaa-build-meta",
    transformIndexHtml: () => (sha === "" ? [] : [{ tag: "meta", attrs: { name: "parikshaa-build", content: sha }, injectTo: "head" }]),
  };
}

export default defineConfig(({ command }) => ({
  plugins: [react(), buildMeta()],
  // Parts of Sentry's SDK (brand/src/watch.ts) no page of ours uses: its own logging, frames and shadow trees in a
  // recording, and its worker (what we send is tidied first, then compressed).
  define: { __SENTRY_DEBUG__: "false", __RRWEB_EXCLUDE_IFRAME__: "true", __RRWEB_EXCLUDE_SHADOW_DOM__: "true", __SENTRY_EXCLUDE_REPLAY_WORKER__: "true" },
  server: {
    // The API is a separate service; in development it is proxied so the client
    // makes same-origin requests and no CORS configuration is needed.
    proxy: { "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") } },
  },
  resolve: {
    alias: {
      // The page beside the real API, for src/hire/road.test.tsx alone (`@vitest-environment hire-road`).
      "vitest-environment-hire-road": fileURLToPath(new URL("./src/hire/road-environment.ts", import.meta.url)),
      "@parikshaa/core/browser": fileURLToPath(new URL("../core/src/browser.ts", import.meta.url)),
      // How a typed number is read and its unit: the answer field's alone (choice.tsx).
      "@parikshaa/core/numeric-answer": fileURLToPath(new URL("../core/src/numeric-answer.ts", import.meta.url)),
      // The words of a problem's topics: the page of problems' alone, so not in the barrel nor in core's chunk (below).
      "@parikshaa/core/topics": fileURLToPath(new URL("../core/src/topics.ts", import.meta.url)),
      // Work with AI's rules, for its own pages alone in the same way.
      "@parikshaa/core/ai-work": fileURLToPath(new URL("../core/src/ai-work.ts", import.meta.url)),
      // The rules of a battle, for its own pages alone too.
      "@parikshaa/core/battles": fileURLToPath(new URL("../core/src/learn-battles.ts", import.meta.url)),
      "@parikshaa/core/friends": fileURLToPath(new URL("../core/src/learn-friends.ts", import.meta.url)),
      // The Pramaan Score's rules and the questions' shapes, for its own pages alone too.
      "@parikshaa/core/proof": fileURLToPath(new URL("../core/src/proof.ts", import.meta.url)),
      "@parikshaa/core/code-questions": fileURLToPath(new URL("../core/src/code-questions.ts", import.meta.url)),
      // The dry-run player's own core (P25a), from source as the console reads it: no build of core needed first.
      "@parikshaa/core/scene": fileURLToPath(new URL("../core/src/scene.ts", import.meta.url)),
      "@parikshaa/core/visual": fileURLToPath(new URL("../core/src/visuals.ts", import.meta.url)),
      // A lab's cells, for the lab's page alone.
      "@parikshaa/core/lab": fileURLToPath(new URL("../core/src/lab.ts", import.meta.url)),
      // Code Studio's files and checks: in Studio's own lazy chunk, never the browser barrel's.
      "@parikshaa/core/web": fileURLToPath(new URL("../core/src/web.ts", import.meta.url)),
      // Code Studio's compiler, its own part of the lazy worker (compile.worker.ts): from source, as the page's core is.
      "@parikshaa/studio-kit/kit": fileURLToPath(new URL("../studio-kit/kit", import.meta.url)),
      "@parikshaa/studio-kit": fileURLToPath(new URL("../studio-kit/src/index.ts", import.meta.url)),
      // Core's marker helpers (Learn's visuals.tsx): from source while serving and testing; a build takes the built
      // module (package exports), a module apart from the browser barrel's own, which keeps the entry whole
      // (src/learn/chunks.test.ts).
      ...(command === "serve" ? { "@parikshaa/core/markers": fileURLToPath(new URL("../core/src/content-markers.ts", import.meta.url)) } : {}),
    },
  },
  build: {
    // For Sentry alone, on a deploy (scripts/source-maps.mjs takes them out before anything is published); no file names its map.
    sourcemap: process.env["SOURCE_MAPS"] === "on" ? "hidden" : false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Core's source in one chunk of its own (docs/learn/CONTEST.md §6.8, lane C3). The entry takes core's browser
          // barrel, and the lazy contest and workspace chunks take a few of its values (contest.ts, code.ts): without
          // this group, rolldown cuts the entry into nine pieces rather than share core's modules across those chunks.
          // The visual core (visual.ts, visual-layout.ts, visuals.ts) and scene.ts stay their players' own, loaded only with a
          // dry run or a scene (src/learn/chunks.test.ts): in this group it would put about 7 KB on every page's first load.
          groups: [
            { name: "core", test: (id: string) => /packages[\\/]core[\\/]src[\\/]/.test(id) && !/[\\/](?:visual(?:s|-layout)?|scene|web(?:-project|-probe|-checks)?|page-steps|(?:server|next)-(?:project|checks)|(?:sql-)?topics|numeric-answer|ai-work|proof|code-questions|lab)\.ts$/.test(id) },
            // Learn's shared modules every screen reads (TP1 S0c): its data hooks, words, screens, icons and launch settings in
            // one chunk the shell loads with itself (`data-*.js`), so a new import between Learn's screens does not
            // reshuffle them into the shell's chunk or pieces of their own. Nothing here imports a screen.
            // The side bar's Lucide icons no other page imports come with it, or they would be a file of their own.
            {
              name: "data",
              test: (id: string) =>
                /packages[\\/]web[\\/]src[\\/]learn[\\/](data\.tsx|context\.tsx|text\.ts|screens\.ts|launch\.ts|icons\.tsx|screen-on\.ts|ide-desk\.ts|sign-out\.tsx)$/.test(id) ||
                /lucide-react[\\/].*[\\/]icons[\\/](brain|bug|calendar-check|calendar-range|cpu|database|flask-conical|folder-code|gift|graduation-cap|hammer|house|library|life-buoy|newspaper|route|square-terminal|user-cog|zap)\.m?js$/.test(id),
              includeDependenciesRecursively: false,
            },
            // What Hire's pages and rooms share (src/hire/: the kit, client, words and forms), in one chunk of its own
            // (`hire-*.js`) for the same reason: a new page or room then moves none of it. Nothing here imports a page, and ReportJob is the job page's alone.
            {
              name: "hire",
              test: (id: string) => /packages[\\/]web[\\/]src[\\/]hire[\\/](?!Hire|Shell|SignIn|ReportJob)[\w-]+\.tsx?$/.test(id),
              includeDependenciesRecursively: false,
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
}));
