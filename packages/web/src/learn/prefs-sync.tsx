import { useEffect } from "react";
import { AccountApi } from "./api-account.ts";
import { useLearn } from "./context.tsx";
import { useLearnData, useLearnQuery } from "./data.tsx";
import { applyPreferences, isNewer } from "./device-prefs.ts";
import { hideTags } from "./hidden-tags.ts";

/** Every device follows the account's preferences (TP5): on any page, once signed in, while the account area is on. Draws nothing. */
export function PrefsSync(): null {
  const { site, setTheme } = useLearn();
  const { signedIn, token } = useLearnData();
  const saved = useLearnQuery(["account", "preferences"], (c) => new AccountApi(c).preferences(), { enabled: signedIn, staleTime: 5 * 60_000 }).data;
  useEffect(() => {
    if (!signedIn || saved === undefined) return;
    if (saved.updatedAt !== null && isNewer(site, token, saved.updatedAt)) applyPreferences(site, token, saved.preferences, saved.updatedAt, setTheme);
    // Nothing newer: only what a page load, or another learner here, may have left different.
    else hideTags(saved.preferences);
  }, [site, token, signedIn, saved, setTheme]);
  return null;
}
