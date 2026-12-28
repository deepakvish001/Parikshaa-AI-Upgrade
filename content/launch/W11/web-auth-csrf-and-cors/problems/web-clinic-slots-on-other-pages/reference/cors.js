import { ALLOWED } from "./settings.js";

// Runs before every route. ALLOWED is a list: ["https://gupta-chemist.example", …]
export function allowPages(req, res, next) {
  const origin = req.get("Origin");
  res.vary("Origin");
  if (ALLOWED.includes(origin)) res.set("Access-Control-Allow-Origin", origin);
  next();
}
