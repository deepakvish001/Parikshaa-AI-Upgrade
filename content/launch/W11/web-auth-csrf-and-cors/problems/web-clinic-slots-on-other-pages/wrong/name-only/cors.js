import { ALLOWED } from "./settings.js";

const names = ALLOWED.map((allowed) => new URL(allowed).hostname);

export function allowPages(req, res, next) {
  const origin = req.get("Origin");
  res.vary("Origin");
  if (URL.canParse(origin) && names.includes(new URL(origin).hostname)) res.set("Access-Control-Allow-Origin", origin);
  next();
}
