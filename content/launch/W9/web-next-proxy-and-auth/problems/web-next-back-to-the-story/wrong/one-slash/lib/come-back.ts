/** Where a reader goes after signing in. `next` comes from the address, so anyone can have written it. */
export function placeToGo(next: unknown): string {
  if (typeof next !== "string") return "/";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}
