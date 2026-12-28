import { draw, stamp } from "./maps.js";

// Answers GET /maps/:route
export async function answerMap(req, res) {
  const { route } = req.params;
  if (!stamp(route)) return res.status(404).json({ error: "No such route" });
  res.type("json").send(await draw(route, "json"));
}
