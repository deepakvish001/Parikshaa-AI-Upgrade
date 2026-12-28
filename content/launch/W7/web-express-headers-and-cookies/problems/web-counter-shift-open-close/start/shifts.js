import { randomUUID } from "node:crypto";

// The open shifts, by a long id that nobody can guess.
const open = new Map();

// Opens a shift for this clerk and gives its id.
export function startShift(clerk) {
  const id = randomUUID();
  open.set(id, { clerk });
  return id;
}

// The open shift with this id: { clerk }. Never begun, or ended: undefined.
export function findShift(id) {
  return open.get(id);
}

// Ends a shift. An id that is not open does no harm.
export function endShift(id) {
  open.delete(id);
}
