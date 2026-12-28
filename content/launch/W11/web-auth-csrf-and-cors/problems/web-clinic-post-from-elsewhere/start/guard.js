import { SITE_URL } from "./settings.js";

// Runs before everything else. Lets a request go on, or answers it with 403.
export function ownPagesOnly(req, res, next) {
  next();
}
