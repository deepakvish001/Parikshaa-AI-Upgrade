import { read, sizeOf } from "./tapes.js";

// The first version always plays from the very beginning.
export default async function listen(req, res) {
  const { id } = req.params;
  const size = await sizeOf(id);
  if (size === undefined) return res.status(404).json({ error: "No such recording" });

  res.type("audio/mpeg");
  for await (const piece of read(id, 0, size - 1)) res.write(piece);
  res.end();
}
