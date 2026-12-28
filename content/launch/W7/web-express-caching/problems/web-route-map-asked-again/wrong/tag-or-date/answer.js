import { draw, stamp } from "./maps.js";

// Answers GET /maps/:route
export async function answerMap(req, res) {
  const { route } = req.params;
  const now = stamp(route);
  if (!now) return res.status(404).json({ error: "No such route" });

  res.vary("Accept");
  const kind = req.accepts(["json", "svg"]);
  if (!kind) return res.status(406).json({ error: "Only JSON or SVG" });

  const tag = `"${route}-${now.version}-${kind}"`;
  res.set({
    ETag: tag,
    "Last-Modified": now.changedAt.toUTCString(),
    "Cache-Control": "no-cache",
  });
  const tags = (req.get("If-None-Match") ?? "").split(",").map((t) => t.trim().replace(/^W\//, ""));
  const seconds = Math.floor(now.changedAt.getTime() / 1000);
  const seen = Date.parse(req.get("If-Modified-Since") ?? "") / 1000;
  if (tags.includes(tag) || seen >= seconds) return res.status(304).end();

  res.type(kind).send(await draw(route, kind));
}
