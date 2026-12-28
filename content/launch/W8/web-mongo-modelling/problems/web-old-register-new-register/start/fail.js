/** Stops the work here; server.js answers with this status. fail(404, "No such job") */
export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
