import { useSyncExternalStore } from "react";
import type { LearnerPreferences } from "@parikshaa/core/browser";
import "./hidden-tags.css";

/**
 * The tags a learner hides (Preferences): attributes of the root. A tag drawn as a badge goes by hidden-tags.css; a
 * line that says the level in words leaves it out with `useDifficultyHidden`. The last choice is kept on the device,
 * so the next page hides them before the account's answer comes (lane-slots.tsx).
 */
type Tags = Pick<LearnerPreferences, "hideDifficulty" | "hideCompanies">;
const KEPT = "parikshaa.learn.hide";
const root = () => document.documentElement;

function mark(tags: Tags): void {
  root().toggleAttribute("data-hide-difficulty", tags.hideDifficulty);
  root().toggleAttribute("data-hide-companies", tags.hideCompanies);
}

export function hideTags(tags: Tags): void {
  mark(tags);
  try {
    const kept = [tags.hideDifficulty ? "difficulty" : "", tags.hideCompanies ? "companies" : ""].filter((t) => t !== "").join(" ");
    if (kept === "") localStorage.removeItem(KEPT);
    else localStorage.setItem(KEPT, kept);
  } catch {
    // A private window: for this page only.
  }
}

/** As this device last hid them; signed out, nothing is hidden. */
export function hideKeptTags(signedIn: boolean): void {
  let kept = "";
  try {
    kept = signedIn ? (localStorage.getItem(KEPT) ?? "") : "";
  } catch {
    // Nothing kept.
  }
  mark({ hideDifficulty: kept.includes("difficulty"), hideCompanies: kept.includes("companies") });
}

const watch = (told: () => void) => {
  const observer = new MutationObserver(told);
  observer.observe(root(), { attributeFilter: ["data-hide-difficulty"] });
  return () => observer.disconnect();
};

/** Whether the learner asked not to be told a problem's level. */
export const useDifficultyHidden = (): boolean => useSyncExternalStore(watch, () => root().hasAttribute("data-hide-difficulty"));
