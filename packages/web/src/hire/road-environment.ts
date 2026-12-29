import { builtinEnvironments, type Environment } from "vitest/runtime";

/**
 * jsdom's page beside Node's own API, for road.test.tsx; named in vite.config.ts. Two things jsdom's own environment
 * does would stop the API: modules transformed for a browser, where `new URL("./file", import.meta.url)` becomes a web
 * address (its migrations, its resume worker), and jsdom's `Uint8Array` in Node's place, which the database refuses.
 */
const environment: Environment = {
  name: "hire-road",
  viteEnvironment: "ssr",
  async setup(global, options) {
    const node = global.Uint8Array as typeof Uint8Array;
    const page = await builtinEnvironments.jsdom.setup(global, options);
    global.Uint8Array = node;
    return page;
  },
};
export default environment;
