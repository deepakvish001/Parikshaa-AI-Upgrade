import { ALLOWED } from "./settings.js";

export function allowPages(req, res, next) {
  const origin = req.get("Origin") ?? "";
  res.vary("Origin");
  if (ALLOWED.some((allowed) => origin.startsWith(allowed))) res.set("Access-Control-Allow-Origin", origin);
  next();
}
