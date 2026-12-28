// Ends a night that would never end by itself.
export function guard() {
  setTimeout(() => {
    console.log("still running, though nothing is left to do");
    process.exit(3);
  }, 1500).unref();
}

// A lamp that prints its blinks and is stopped, twice over, inside blink number `stopAt`.
export function countingLamp(createLamp, everyMs, { name = "lamp", stopAt, then }) {
  let blinks = 0;
  const lamp = createLamp(everyMs, () => {
    blinks += 1;
    if (blinks > stopAt + 1) return;
    console.log(blinks > stopAt ? `${name}: a blink after stop` : `${name}: blink ${blinks}`);
    if (blinks !== stopAt) return;
    lamp.stop();
    lamp.stop();
    console.log(`${name}: stopped`);
    then?.();
  });
  return lamp;
}
