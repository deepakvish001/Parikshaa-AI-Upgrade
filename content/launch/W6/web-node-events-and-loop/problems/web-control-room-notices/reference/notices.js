export function atOnce(fn) {
  process.nextTick(fn);
}

export function soon(fn) {
  queueMicrotask(fn);
}

export function later(fn) {
  setTimeout(fn, 0);
}
