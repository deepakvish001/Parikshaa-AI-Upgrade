import type { Handler } from "./fake-api.tsx";

/** Lane H's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */
export const PUBLIC_ROUTES: Readonly<Record<string, Handler>> = {};
