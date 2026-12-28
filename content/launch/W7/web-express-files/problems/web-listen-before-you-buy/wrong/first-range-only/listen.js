import { pipeline } from "node:stream/promises";
import { read, sizeOf } from "./tapes.js";

/** Express can read the header: -1 is "nothing there", -2 is "not understood". */
function askedFor(req, size) {
  const ranges = req.range(size);
  if (ranges === -1) return "none";
  if (ranges === undefined || ranges === -2 || ranges.type !== "bytes") return undefined;
  return { from: ranges[0].start, to: ranges[0].end };
}

export default async function listen(req, res) {
  const { id } = req.params;
  const size = await sizeOf(id);
  if (size === undefined) return res.status(404).json({ error: "No such recording" });

  res.set("Accept-Ranges", "bytes");
  const part = req.method === "GET" ? askedFor(req, size) : undefined;
  if (part === "none") {
    return res.status(416).set("Content-Range", `bytes */${size}`).json({ error: "Nothing recorded there" });
  }

  const { from, to } = part ?? { from: 0, to: size - 1 };
  if (part) res.status(206).set("Content-Range", `bytes ${from}-${to}/${size}`);
  res.type("audio/mpeg").set("Content-Length", String(to - from + 1));
  if (req.method === "HEAD" || size === 0) return res.end();

  try {
    await pipeline(read(id, from, to), res);
  } catch (err) {
    console.error(err); // The caller stopped listening, or the tape broke: the connection is closed.
  }
}
