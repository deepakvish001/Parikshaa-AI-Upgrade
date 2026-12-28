import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The members of the notice board, kept in members.json: name, email and hash.
const members = existsSync("members.json") ? JSON.parse(readFileSync("members.json", "utf8")) : [];

/** The member whose email is exactly this text, or undefined. */
export const findMember = (email) => members.find((member) => member.email === email);

export function addMember(member) {
  members.push(member);
  writeFileSync("members.json", JSON.stringify(members, null, 2));
}
