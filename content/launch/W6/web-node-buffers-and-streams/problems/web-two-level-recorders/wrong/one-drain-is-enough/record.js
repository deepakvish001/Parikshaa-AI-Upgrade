import { once } from "node:events";

export async function record(feed, recorders) {
  // Fails as soon as one recorder breaks, whatever we are waiting for at that moment.
  const broken = new Promise((resolve, reject) => {
    for (const recorder of recorders) recorder.once("error", reject);
  });
  // The feed may be silent for hours: closing it ends the wait for its next piece.
  broken.catch((error) => feed.destroy(error));

  const all = (some, event) => Promise.race([broken, Promise.all(some.map((recorder) => once(recorder, event)))]);

  try {
    for await (const reading of feed) {
      const full = recorders.filter((recorder) => !recorder.write(reading));
      if (full.length > 0) await Promise.race([broken, ...full.map((recorder) => once(recorder, "drain"))]);
    }
    for (const recorder of recorders) recorder.end();
    await all(recorders, "finish");
  } catch (error) {
    feed.destroy();
    for (const recorder of recorders) recorder.destroy();
    throw error;
  }
}
