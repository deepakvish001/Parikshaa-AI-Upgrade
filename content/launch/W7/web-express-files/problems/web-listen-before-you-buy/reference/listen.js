import { pipeline } from "node:stream/promises";
import { read, sizeOf } from "./tapes.js";

/**
 * What the caller asks for: `{from, to}`, both counted in; "none" when no such byte is there;
 * undefined when the header is missing or of a form we do not know.
 */
function askedFor(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!match) return undefined;
  const [, first, last] = match;
  if (first === "" && last === "") return undefined;

  if (first === "") {
    const count = Math.min(Number(last), size);
    return count === 0 ? "none" : { from: size - count, to: size - 1 };
  }

  const from = Number(first);
  if (last !== "" && Number(last) < from) return undefined;
  if (from >= size) return "none";
  return { from, to: last === "" ? size - 1 : Math.min(Number(last), size - 1) };
}

export default async function listen(req, res) {
  const { id } = req.params;
  const size = await sizeOf(id);
  if (size === undefined) return res.status(404).json({ error: "No such recording" });

  res.set("Accept-Ranges", "bytes");
  const part = req.method === "GET" ? askedFor(req.get("range"), size) : undefined;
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
