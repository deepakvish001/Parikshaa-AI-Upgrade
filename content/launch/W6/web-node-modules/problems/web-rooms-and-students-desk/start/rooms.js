import { openRegister } from "./book.js";
import { studentsIn } from "./students.js";

const register = openRegister();

export const beds = register.beds;

export function freeBeds(room) {
  return beds[room] - studentsIn(room).length;
}

export function addCot(room) {
  beds[room] += 1;
  return `${room} gets a cot`;
}
