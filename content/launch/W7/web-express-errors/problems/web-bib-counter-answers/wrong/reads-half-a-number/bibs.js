import { findRunner, putBack, takeBib } from "./drawer.js";

// An error that knows how it is answered.
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
export class BadRequest extends ApiError {
  constructor(message) {
    super(400, "bad_request", message);
  }
}
export class NotFound extends ApiError {
  constructor(message) {
    super(404, "not_found", message);
  }
}
export class Conflict extends ApiError {
  constructor(message) {
    super(409, "conflict", message);
  }
}

export function getRunner(id) {
  const number = parseInt(id, 10);
  if (Number.isNaN(number)) throw new BadRequest("A runner's id has only digits");
  const runner = findRunner(number);
  if (runner === undefined) throw new NotFound(`No runner has the id ${id}`);
  return runner;
}

export function giveBib(id) {
  const runner = getRunner(id);
  if (runner.bib !== null) throw new Conflict(`${runner.name} has bib ${runner.bib} already`);
  const bib = takeBib(runner.group);
  if (bib === undefined) throw new Conflict(`No bibs are left for ${runner.group}`);
  runner.bib = bib;
  return runner;
}

export function returnBib(id) {
  const runner = getRunner(id);
  if (runner.bib === null) throw new Conflict(`${runner.name} has no bib to give back`);
  putBack(runner.group, runner.bib);
  runner.bib = null;
}
