import { readFileSync } from "node:fs";

const notes = JSON.parse(readFileSync("data/notes.json", "utf8"));
let lastId = Math.max(0, ...notes.map((note) => note.id));

export const allNotes = () => notes;

export const findNote = (id) => notes.find((note) => String(note.id) === id);

export function addNote(fields) {
  const note = { id: ++lastId, ...fields };
  notes.push(note);
  return note;
}

export const changeNote = (id, fields) => Object.assign(notes.find((note) => note.id === id), fields);

export function removeNote(id) {
  notes.splice(notes.findIndex((note) => note.id === id), 1);
}
