import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The society's list of owners, kept in owners.json. Whatever you add is written there as it is.
const owners = existsSync("owners.json") ? JSON.parse(readFileSync("owners.json", "utf8")) : [];

export const allOwners = () => owners;
export const findOwner = (flat) => owners.find((owner) => owner.flat === flat);
export function addOwner(owner) {
  owners.push(owner);
  writeFileSync("owners.json", JSON.stringify(owners, null, 2));
}
