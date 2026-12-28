import { findRunner, putBack, takeBib } from "./drawer.js";

export function getRunner(id) {
  return findRunner(Number(id)) ?? null;
}

export function giveBib(id) {
  const runner = getRunner(id);
  if (runner === null || runner.bib !== null) return false;
  const bib = takeBib(runner.group);
  if (bib === undefined) return "The box is empty";
  runner.bib = bib;
  return runner;
}

export function returnBib(id) {
  const runner = getRunner(id);
  putBack(runner.group, runner.bib);
  runner.bib = null;
}
