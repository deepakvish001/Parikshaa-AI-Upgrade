import { beds, students } from "./register.js";

export function freeBeds(room) {
  const living = students.filter((student) => student.room === room);
  return beds[room] - living.length;
}

export function addCot(room) {
  beds[room] += 1;
  return `${room} gets a cot`;
}
