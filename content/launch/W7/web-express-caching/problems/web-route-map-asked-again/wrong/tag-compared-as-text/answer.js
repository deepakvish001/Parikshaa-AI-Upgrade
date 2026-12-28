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
  const sent = req.get("If-None-Match");
  const same = sent ? sent === tag : req.get("If-Modified-Since") === now.changedAt.toUTCString();
  if (same) return res.status(304).end();

  res.type(kind).send(await draw(route, kind));
}
