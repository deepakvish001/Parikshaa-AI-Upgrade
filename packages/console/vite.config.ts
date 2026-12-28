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
          groups: [{ name: "announcement", test: (id: string) => /packages[\\/]core[\\/]src[\\/]learn-announcement\.ts$/.test(id) }],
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
