import { register, studentsIn } from "./students.js";

export const beds = register.beds;

export function freeBeds(room) {
  return beds[room] - studentsIn(room).length;
}

export function addCot(room) {
  beds[room] += 1;
  return `${room} gets a cot`;
}
