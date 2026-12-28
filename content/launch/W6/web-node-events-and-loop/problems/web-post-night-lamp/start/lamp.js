export function createLamp(everyMs, blink) {
  let timer;
  return {
    start() {
      timer = setInterval(blink, everyMs);
    },
    stop() {
      clearInterval(timer);
    },
  };
}

export function startHeartbeat(everyMs, beat) {
  setInterval(beat, everyMs);
}
