import { openRegister } from "./book.js";
import { beds, freeBeds } from "./rooms.js";

export const register = openRegister();

export function studentsIn(room) {
  return register.students.filter((student) => student.room === room);
}

export function moveIn(name, room) {
  if (!(room in beds)) return `No room ${room}`;
  if (freeBeds(room) === 0) return `${room} is full`;
  register.students.push({ name, room });
  return `${name} moves into ${room}`;
}

export function moveOut(name) {
  const student = register.students.find((one) => one.name === name);
  if (student === undefined) return `No student ${name}`;
  register.students = register.students.filter((one) => one !== student);
  return `${name} leaves ${student.room}`;
}
