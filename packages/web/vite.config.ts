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

export default defineConfig({
  plugins: [react(), buildMeta()],
  server: {
    // The API is a separate service; in development it is proxied so the client
    // makes same-origin requests and no CORS configuration is needed.
    proxy: { "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") } },
  },
  resolve: {
    alias: {
      "@parikshaa/core/browser": fileURLToPath(new URL("../core/src/browser.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test-setup.ts"],
    include: ["src/**/*.test.tsx", "src/**/*.test.ts"],
  },
});
