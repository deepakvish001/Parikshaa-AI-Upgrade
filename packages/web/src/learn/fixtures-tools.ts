import type { Handler } from "./fake-api.tsx";

/** Lane G's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */
export const TOOLS_ROUTES: Readonly<Record<string, Handler>> = {};
