import type { Handler } from "./fake-api.tsx";

/** Lane B's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */
export const SOCIAL_ROUTES: Readonly<Record<string, Handler>> = {};
