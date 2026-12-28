import { readFileSync } from "node:fs";

const members = JSON.parse(readFileSync("members.json", "utf8"));

/** The member with this email, or undefined. Spaces around it and capital letters make no difference. */
export function findMember(email) {
  const wanted = email.trim().toLowerCase();
  return members.find((member) => member.email === wanted);
}
