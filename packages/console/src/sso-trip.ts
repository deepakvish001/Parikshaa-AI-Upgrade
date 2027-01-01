/**
 * Signing in through an organisation's provider: kept as the console leaves for it, so the session that comes back in the
 * address (`#sso=`) is known for one this browser asked for. Anyone can write such a link with a session of their own in
 * it: taken as it comes, it would put whoever opens it in the writer's organisation, and what they then type there is
 * the writer's.
 */
const KEY = "parikshaa.console.ssoLeft";

export function leaveForProvider(url: string): void {
  kept(String(Date.now()));
  window.location.assign(url);
}

/** Whether a session in the address answers a sign-in this browser began in the last quarter of an hour; once. */
export const cameFromProvider = (): boolean => Date.now() - kept("") < 900_000;

/** When the console last left for a provider, and `next` kept in its place. Without storage nothing is kept at all, and the session lasts this page alone: as if just now. */
function kept(next: string): number {
  try {
    const left = Number(localStorage.getItem(KEY));
    localStorage.setItem(KEY, next);
    return left;
  } catch {
    return Date.now();
  }
}
