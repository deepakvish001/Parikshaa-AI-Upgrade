/** Where a reader goes after signing in. `next` comes from the address, so anyone can have written it. */
export function placeToGo(next: unknown): string {
  return typeof next === "string" && next.startsWith("/") ? next : "/";
}
