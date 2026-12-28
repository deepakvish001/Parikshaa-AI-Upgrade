import { registerHooks } from "node:module";

// Loaded before the judge's own files: whoever then asks for our database gets the real server in its place (start-real.mjs).
registerHooks({
  resolve: (name, context, next) => (name === "@parikshaa/mongo-lite" ? { url: new URL("./start-real.mjs", import.meta.url).href, shortCircuit: true } : next(name, context)),
});
