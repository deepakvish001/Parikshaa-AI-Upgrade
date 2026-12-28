import { promisify } from "node:util";
import { gzip } from "node:zlib";

const pack = promisify(gzip);
const FROM_BYTES = 1024;
// Texts of every kind. A PNG or JPG is packed inside already.
const SHRINKS = /^(text\/|application\/json\b|image\/svg\+xml\b)/;

// Sends one answer. type is its Content-Type; body is a text, or a Buffer for a photo.
export async function sendSmaller(req, res, { type, body }) {
  res.set("Content-Type", type);
  if (!SHRINKS.test(type) || Buffer.byteLength(body) < FROM_BYTES) return res.send(body);

  // From here on the answer depends on what the caller can unpack, also when it goes out plain.
  res.vary("Accept-Encoding");
  if (!req.get("Accept-Encoding")?.includes("gzip")) return res.send(body);

  res.set("Content-Encoding", "gzip").send(await pack(body));
}
