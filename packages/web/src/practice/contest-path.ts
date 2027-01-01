/**
 * A practice contest's own pages on the older site: `contests/<contest>`, and a problem opened in one
 * (`problems/<problem>?contest=<contest>`, whose submissions count in it). Learn has neither, so PracticeRoot opens the
 * older site for them whichever shell the site shows, and a move from them to anywhere else goes back to Learn
 * (PracticeApp's `learn`). So does an email's "stop these" link (`reminders?off=`): it works on one click whichever shell
 * the device shows. In the site's first download: it imports nothing.
 */
export function isPracticeContestPage(site: string, pathname: string, search: string): boolean {
  const base = `/practice/${site}/`;
  if (!pathname.startsWith(base)) return false;
  const rest = pathname.slice(base.length).replace(/\/+$/, "");
  return /^contests\/[^/]+$/.test(rest) || (/^problems\/[^/]+$/.test(rest) && new URLSearchParams(search).has("contest")) || (rest === "reminders" && new URLSearchParams(search).has("off"));
}

/**
 * Pages the older site no longer has: a learner's badges, rewards and what coins buy (`achievements…`), and the coin
 * store's and the coins' old addresses, which Learn takes there (LearnApp.tsx). Learn opens for them whichever shell
 * the site shows, and nothing about the device's choice changes.
 */
export const isLearnPage = (site: string, pathname: string): boolean => new RegExp(`^/practice/${site}/(?:store|coins|achievements(?:/.*)?)/*$`).test(pathname);

/** Where Learn has a problem of a practice contest (`contests/<contest>/<problem>`), from the address it had on the older site (`problems/<problem>?contest=<contest>`); null for any other. */
export function roundProblemOf(site: string, pathname: string, search: string): string | null {
  const problem = new RegExp(`^/practice/${site}/problems/([a-z0-9][a-z0-9-]{0,120})/*$`).exec(pathname);
  const contest = new URLSearchParams(search).get("contest");
  return problem === null || contest === null || !/^[a-z0-9][a-z0-9-]{0,120}$/.test(contest) ? null : `contests/${contest}/${problem[1]}`;
}
