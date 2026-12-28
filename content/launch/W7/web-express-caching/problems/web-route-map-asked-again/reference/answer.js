import { draw, stamp } from "./maps.js";

// Answers GET /maps/:route
export async function answerMap(req, res) {
  const { route } = req.params;
  const now = stamp(route);
  if (!now) return res.status(404).json({ error: "No such route" });

  res.vary("Accept");
  const kind = req.accepts(["json", "svg"]);
  if (!kind) return res.status(406).json({ error: "Only JSON or SVG" });

  res.set({
    ETag: `"${route}-${now.version}-${kind}"`,
    "Last-Modified": now.changedAt.toUTCString(),
    "Cache-Control": "no-cache",
  });
  // Express compares If-None-Match and If-Modified-Since with the two headers just set.
  if (req.fresh) return res.status(304).end();

  res.type(kind).send(await draw(route, kind));
}
