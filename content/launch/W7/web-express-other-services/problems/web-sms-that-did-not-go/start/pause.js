// Waits for so many milliseconds. Here it only writes the wait into the log, so that nobody has to sit through it.
export async function pause(ms) {
  console.log(`pause of ${ms} ms`);
}
