import { createReadStream } from "node:fs";

// The wire is slow and carries a few bytes at a time: a stream of small Buffers.
export function openWire(file) {
  const bytes = Number(process.env.PIECE ?? 7);
  return createReadStream(file, { highWaterMark: bytes });
}
