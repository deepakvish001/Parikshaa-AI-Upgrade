import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const src = (pkg: string) => fileURLToPath(new URL(`../${pkg}/src/index.ts`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      // Before the package itself: the alias below would make it a path under index.ts.
      "@parikshaa/core/scene": fileURLToPath(new URL("../core/src/scene.ts", import.meta.url)),
      "@parikshaa/core": src("core"),
      "@parikshaa/store": src("store"),
      "@parikshaa/viva": src("viva"),
      "@parikshaa/verify": src("verify"),
    },
  },
  // Each test's beforeEach builds a whole database (PGlite), which a busy
  // machine running every suite at once can take over ten seconds to do.
  test: { include: ["src/**/*.test.ts"], environment: "node", testTimeout: 30_000, hookTimeout: 30_000 },
});
