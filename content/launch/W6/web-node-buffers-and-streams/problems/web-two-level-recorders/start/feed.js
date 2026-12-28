import { Readable } from "node:stream";

// The gauge's feed: one reading after another, each a number of centimetres.
// { readings, breaksAfter, silentAfter }: after so many readings it breaks, or it gives nothing more but stays open.
export function openFeed({ readings, breaksAfter, silentAfter }) {
  let given = 0;
  const feed = new Readable({
    objectMode: true,
    highWaterMark: 1,
    read() {
      if (given === silentAfter) return;
      if (given === breaksAfter) {
        // Not before the readings given so far have been taken.
        setTimeout(() => {
          feed.brokenBy = Object.assign(new Error("the feed is lost"), { code: "FEED_LOST" });
          feed.destroy(feed.brokenBy);
        }, 5);
        return;
      }
      feed.push(given === readings ? null : 41000 + given);
      given += 1;
    },
  });
  return feed;
}
