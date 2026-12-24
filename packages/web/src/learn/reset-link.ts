/**
 * A learner's forgotten password in the browser (LearnReset.tsx; the API's learner-reset.ts): its two addresses, what a
 * sign-in page offers, and the mailed link's token. Small, and used by every shell of a practice site: Learn's, the
 * older pages' and a contest's.
 */

/** Asking for a link, and the page the link opens: `/practice/<site>/<one of these>`. */
export const FORGOT = "forgot-password";
export const RESET = "reset-password";

/** Whether an address is one of the two. They are Learn's pages whichever shell the site shows (PracticeRoot.tsx). */
export function isRecoverPath(site: string, pathname: string): boolean {
  const rest = pathname.replace(/\/+$/, "");
  return rest === `/practice/${site}/${FORGOT}` || rest === `/practice/${site}/${RESET}`;
}

/** What to offer beside a password box: the page, the site's help address when this server sends no mail, or nothing. */
export function resetOffer(options: { readonly passwordReset?: boolean; readonly helpEmail?: string | null } | undefined): "page" | { readonly email: string } | null {
  if (options?.passwordReset === true) return "page";
  const email = options?.helpEmail ?? null;
  return email === null ? null : { email };
}

let held: string | null = null;

/**
 * Take the link's token out of the address, before anything else can read, keep or share it, and hold it for this page
 * alone (never in storage). It comes in the fragment, which browsers send to no server and leave out of `Referer`.
 */
export function takeResetToken(site: string): void {
  if (window.location.pathname.replace(/\/+$/, "") !== `/practice/${site}/${RESET}`) return;
  const token = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("token");
  if (token === null) return;
  if (token !== "") held = token;
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
}

export const resetToken = (): string | null => held;
/** Used, or dead: nothing holds it any more. */
export const dropResetToken = (): void => {
  held = null;
};
