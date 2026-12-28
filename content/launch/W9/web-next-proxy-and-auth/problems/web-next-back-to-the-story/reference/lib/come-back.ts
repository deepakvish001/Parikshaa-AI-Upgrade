const OUR_SITE = "http://nadipur.example";

/** Where a reader goes after signing in. `next` comes from the address, so anyone can have written it. */
export function placeToGo(next: unknown): string {
  if (typeof next !== "string" || !next.startsWith("/")) return "/";
  // Read it as a browser does, then see on which site it ends.
  const url = URL.parse(next, OUR_SITE);
  if (!url || url.origin !== OUR_SITE) return "/";
  const path = url.pathname + url.search + url.hash;
  return path.startsWith("//") ? "/" : path;
}
