import { Readable } from "node:stream";

const BYTES = 8;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The stream of a camera: the picture in pieces of 8 bytes, one every few milliseconds.
// After `breaksAfter` pieces the line breaks, and the stream fails with the code LINE_BROKE.
export function camera(picture, breaksAfter, beforeTheEnd) {
  const bytes = Buffer.from(picture);
  let sent = 0;
  const source = new Readable({
    async read() {
      await pause(2);
      const over = sent * BYTES >= bytes.length;
      if ((over || sent === breaksAfter) && sent > 0) await beforeTheEnd();
      if (source.destroyed) return;
      if (sent === breaksAfter) {
        source.brokenBy = Object.assign(new Error("the line broke"), { code: "LINE_BROKE" });
        source.destroy(source.brokenBy);
      } else if (over) {
        source.push(null);
      } else {
        source.push(bytes.subarray(sent * BYTES, (sent + 1) * BYTES));
        sent += 1;
      }
    },
  });
  return source;
}
