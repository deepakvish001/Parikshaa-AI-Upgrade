import { readFileSync } from "node:fs";

const doctors = JSON.parse(readFileSync("doctors.json", "utf8"));
const taken = new Set(["1 10:20"]); // "<doctor id> <slot>"

/** An error meant for the caller: its status and its message may be shown. */
export class ClinicError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// With DB=down in the environment, every question fails as a lost database would.
function ask(what) {
  if (process.env.DB === "down") throw new Error(`${what} failed: no answer from 10.0.0.7:27017 (user clinic_app)`);
}

export async function allDoctors() {
  ask("doctors.find({})");
  return doctors;
}

/** One doctor's whole record. No such doctor: a ClinicError, 404. */
export async function doctorById(id) {
  ask(`doctors.findOne({ id: ${id} })`);
  const doctor = doctors.find((d) => String(d.id) === id);
  if (!doctor) throw new ClinicError(404, "No such doctor");
  return doctor;
}

/** The doctor who holds this key. Nobody: a ClinicError, 401. */
export async function doctorByKey(key) {
  ask("doctors.findOne({ deskKey })");
  const doctor = doctors.find((d) => d.deskKey === key);
  if (!doctor) throw new ClinicError(401, "Please log in");
  return doctor;
}

/** Books a slot. Somebody has it: a ClinicError, 409. */
export async function book(doctorId, slot) {
  if (typeof slot !== "string") throw new ClinicError(400, "Which slot?");
  if (taken.has(`${doctorId} ${slot}`)) throw new ClinicError(409, "This slot is taken");
  taken.add(`${doctorId} ${slot}`);
}
