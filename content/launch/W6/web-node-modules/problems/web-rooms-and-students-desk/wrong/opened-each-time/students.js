import { getRegister } from "./register.js";
import { freeBeds } from "./rooms.js";

const register = getRegister();

export function moveIn(name, room) {
  if (!(room in register.beds)) return `No room ${room}`;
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
