import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";

export const roles = ["volunteer", "storekeeper"];
const all = [];

const hashOf = (password, salt) => scryptSync(password, salt, 32).toString("hex");

export const allVolunteers = () => all;
export const findVolunteer = (id) => all.find((v) => v.id === id);
export const findByPhone = (phone) => all.find((v) => v.phone === phone);

/** A volunteer as others may see them. Whatever is added to the register later stays in it. */
export const shown = ({ id, name, phone, days, role }) => ({ id, name, phone, days, role });

/** Writes a volunteer into the register. Of the password only the hash is kept. */
export function addVolunteer({ password, ...details }) {
  const id = Math.max(0, ...all.map((v) => v.id)) + 1;
  const salt = randomBytes(16).toString("hex");
  const volunteer = { id, role: "volunteer", ...details, salt, hash: hashOf(password, salt) };
  all.push(volunteer);
  return volunteer;
}

export function passwordIsRight(volunteer, password) {
  const given = hashOf(String(password), volunteer.salt);
  return timingSafeEqual(Buffer.from(given), Buffer.from(volunteer.hash));
}

/** What is wrong with these details, in words for the page, or null. */
export function problemWith({ name, phone, days }) {
  if (typeof name !== "string" || name.trim() === "") return "Please write a name";
  if (typeof phone !== "string" || !/^\d{10}$/.test(phone)) return "A phone number has 10 digits";
  if (typeof days !== "string" || days.trim() === "") return "Which days can you come?";
  return null;
}

for (const person of JSON.parse(readFileSync("data/volunteers.json", "utf8"))) addVolunteer(person);
