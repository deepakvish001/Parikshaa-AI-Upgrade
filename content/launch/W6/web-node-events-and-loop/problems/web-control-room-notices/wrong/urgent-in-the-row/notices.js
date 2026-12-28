export function atOnce(fn) {
  Promise.resolve().then(fn);
}

export function soon(fn) {
  queueMicrotask(fn);
}

export function later(fn) {
  setTimeout(fn, 0);
}
