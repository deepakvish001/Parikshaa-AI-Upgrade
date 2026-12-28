export function atOnce(fn) {
  fn();
}

export function soon(fn) {
  setTimeout(fn, 0);
}

export function later(fn) {
  setTimeout(fn, 10);
}
