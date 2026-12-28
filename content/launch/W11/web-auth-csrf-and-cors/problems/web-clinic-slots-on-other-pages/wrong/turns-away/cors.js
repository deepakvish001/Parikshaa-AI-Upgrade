import { ALLOWED } from "./settings.js";

export function allowPages(req, res, next) {
  const origin = req.get("Origin");
  res.vary("Origin");
  if (origin !== undefined && !ALLOWED.includes(origin)) return res.status(403).json({ error: "This page is not on our list" });
  if (origin !== undefined) res.set("Access-Control-Allow-Origin", origin);
  next();
}
