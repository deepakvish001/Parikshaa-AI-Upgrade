import { fileURLToPath } from "node:url";
import { writeVercelOutput } from "./vercel-output.js";

/**
 * Lay out the built clients for Vercel (docs/STAGING.md):
 *
 *   npm run build:clients && npm run build
 *   API_ORIGIN=https://api.staging.example.in ROBOTS=noindex npm run vercel-output -w @parikshaa/api
 *   npx vercel deploy --prebuilt
 *
 * Writes `.vercel/output` at the repository's root, where the Vercel CLI looks.
 * ROBOTS=noindex keeps the whole site out of search engines (staging and its
 * previews); production leaves it unset. ROOT_SITE, the API's own setting of
 * that name (docs/STAGING.md), puts that site's landing page and blog at the
 * address itself; unset, the address opens the exam app as before.
 */

const apiOrigin = process.env["API_ORIGIN"];
if (apiOrigin === undefined || apiOrigin === "") {
  process.stderr.write("usage: API_ORIGIN=https://api.… vercel-output\n");
  process.exit(2);
}

const robots = process.env["ROBOTS"] ?? "";
if (robots !== "" && robots !== "noindex") {
  process.stderr.write(`ROBOTS is noindex or unset, not ${robots}\n`);
  process.exit(2);
}

const root = (path: string) => fileURLToPath(new URL(`../../../${path}`, import.meta.url));
try {
  const out = root(".vercel/output");
  await writeVercelOutput({ web: root("packages/web/dist"), console: root("packages/console/dist"), out, apiOrigin, noindex: robots === "noindex", rootSite: (process.env["ROOT_SITE"] ?? "") !== "" });
  process.stdout.write(`Written ${out}, with /api going to ${new URL(apiOrigin).origin}${robots === "noindex" ? ", kept out of search engines" : ""}\n`);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}
