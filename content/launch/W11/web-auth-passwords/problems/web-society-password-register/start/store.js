import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The society's register, kept in residents.json, so a restart loses nothing.
const residents = existsSync("residents.json") ? JSON.parse(readFileSync("residents.json", "utf8")) : [];

export const allResidents = () => residents;
export const findResident = (flat) => residents.find((resident) => resident.flat === flat);
export function addResident(resident) {
  residents.push(resident);
  writeFileSync("residents.json", JSON.stringify(residents, null, 2));
}
