/** Learn's own session on this device, as its pages keep it (practice/client.ts `tokenKey`): one for each site. */
const keyOf = (site: string) => `parikshaa.practice.${site}.session`;
const ANY = /^parikshaa\.practice\.[a-z0-9-]+\.session$/;

/** Whether anyone is signed in to any practice site here: only then is it worth asking which one is joined to Jobs. */
export function hasLearnSession(): boolean {
  try {
    return Object.keys(localStorage).some((key) => ANY.test(key));
  } catch {
    return false;
  }
}
export function learnToken(site: string): string | null {
  try {
    return localStorage.getItem(keyOf(site));
  } catch {
    return null;
  }
}
/** Signed in to Learn as the person of the Jobs account, whoever was there before. */
export function saveLearnToken(site: string, token: string): void {
  localStorage.setItem(keyOf(site), token);
}
export const learnHome = (site: string): string => `/practice/${site}`;
