/**
 * Whether an attempt's token is for a job's test at one of the stricter levels (docs/HIRE-V2.md §10 M4): the server
 * says so in the token, so the page knows which code to load, and to name its tab, before its first request. Read, not
 * trusted: the server holds the test to one device whatever the page makes of this.
 */
export function isStrict(token: string): boolean {
  try {
    const body = token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/");
    return (JSON.parse(atob(body)) as { strict?: unknown }).strict === true;
  } catch {
    return false;
  }
}
