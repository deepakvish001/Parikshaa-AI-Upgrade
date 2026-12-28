export async function record(feed, recorders) {
  for await (const reading of feed) {
    for (const recorder of recorders) recorder.write(reading);
  }
  for (const recorder of recorders) recorder.end();
}
