/**
 * Usernames (docs/learn/PROOF-BUILD.md P1): one name, one person, on every site of the platform. The page is
 * `/u/<username>`, so a name is small letters whatever was typed, and a word that is an address of ours, or that would
 * pass for our own team, is nobody's. Store migration 0125 holds the same list for the names chosen before it
 * (migrate-0125.test.ts holds the two together); which name is whose is the database's to say.
 */

export const RESERVED_USERNAMES: readonly string[] = [
  // Who runs the place.
  "abuse", "admin", "administrator", "ceo", "founder", "help", "helpdesk", "info", "legal", "mod", "moderator", "official", "owner", "postmaster", "root", "security", "staff", "support", "system", "team", "webmaster",
  // The brand.
  "pariksha", "pramaan", "sahayak", "verified",
  // Addresses, and words a program reads.
  "about", "account", "accounts", "api", "app", "assets", "auth", "blog", "card", "careers", "community", "company", "companies", "console", "contact", "contest", "contests", "course", "courses", "dashboard", "demo", "download", "edit", "exam", "exams", "faq", "false", "favicon", "hall-of-fame", "hire", "home", "icons", "index", "jobs", "leaderboard", "learn", "login", "logout", "mail", "me", "new", "news", "null", "page", "plans", "practice", "press", "pricing", "privacy", "privacy-policy", "profile", "profiles", "public", "refund-policy", "register", "robots", "search", "settings", "signin", "signout", "signup", "site", "sitemap", "status", "terms", "test", "true", "undefined", "user", "username", "users", "well-known", "www",
];

/** A name a learner may choose now. One from before with `_` in it stays theirs. */
const CHOSEN = /^[a-z0-9][a-z0-9-]{2,29}$/;
/** Every name there is: what an address may ask for. */
const ANY = /^[a-z0-9][a-z0-9_-]{2,29}$/;
const RESERVED = new Set(RESERVED_USERNAMES);

/** A changed username may be changed again after this many days. */
export const USERNAME_CHANGE_DAYS = 30;

/** What was typed, or stands in an address, as a name is kept; null when no name is written so. */
export function usernameOf(typed: string): string | null {
  const name = typed.trim().toLowerCase();
  return ANY.test(name) ? name : null;
}

export const usernameChosenOk = (name: string): boolean => CHOSEN.test(name);

/** Nobody's to have: an address of ours, or a name that passes for ours. */
export const usernameReserved = (name: string): boolean => RESERVED.has(name.replace(/_/g, "-")) || name.replace(/[-_]/g, "").includes("parikshaa");
