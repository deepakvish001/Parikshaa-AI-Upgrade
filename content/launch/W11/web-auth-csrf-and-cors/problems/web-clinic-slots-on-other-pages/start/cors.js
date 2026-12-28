import { ALLOWED } from "./settings.js";

// Runs before every route. ALLOWED is a list: ["https://gupta-chemist.example", …]
export function allowPages(req, res, next) {
  next();
}
