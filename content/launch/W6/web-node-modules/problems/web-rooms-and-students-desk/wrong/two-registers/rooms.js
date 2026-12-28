import { openRegister } from "./book.js";

const register = openRegister();

export function freeBeds(room) {
  const living = register.students.filter((student) => student.room === room);
  return register.beds[room] - living.length;
}

export function addCot(room) {
  register.beds[room] += 1;
  return `${room} gets a cot`;
}
