export function createLamp(everyMs, blink) {
  let blinking;
  let goingOut;

  function stop() {
    clearInterval(blinking);
    clearTimeout(goingOut);
  }

  function start(forMs) {
    stop();
    blinking = setInterval(() => blink(), everyMs);
    if (forMs !== undefined) goingOut = setTimeout(stop, forMs);
  }

  return { start, stop };
}

export function startHeartbeat(everyMs, beat) {
  setInterval(() => beat(), everyMs).unref();
}
