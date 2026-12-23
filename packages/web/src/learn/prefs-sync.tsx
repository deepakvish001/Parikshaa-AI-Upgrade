import { useEffect } from "react";
import { AccountApi } from "./api-account.ts";
import { useLearn } from "./context.tsx";
import { useLearnData, useLearnQuery } from "./data.tsx";
import { applyPreferences, hideTags, isNewer } from "./device-prefs.ts";
import "./learn-help.css";

/** Every device follows the account's preferences (TP5): on any page, once signed in, while the account area is on. Draws nothing. */
export function PrefsSync(): null {
  const { site, setTheme } = useLearn();
  const { signedIn } = useLearnData();
  const saved = useLearnQuery(["account", "preferences"], (c) => new AccountApi(c).preferences(), { enabled: signedIn, staleTime: 5 * 60_000 }).data;
  useEffect(() => {
    if (saved === undefined || saved.updatedAt === null) return;
    // Nothing newer: only the root's attributes, which a reload drops.
    if (isNewer(site, saved.updatedAt)) applyPreferences(site, saved.preferences, saved.updatedAt, setTheme);
    else hideTags(saved.preferences);
  }, [site, saved, setTheme]);
  return null;
}
