import { readFileSync } from "node:fs";
import { makeHash, matches } from "./hash.js";

const owners = JSON.parse(readFileSync("owners.json", "utf8"));
const standIn = await makeHash("nobody has this one");

export const findOwner = (flat) => owners.find((owner) => owner.flat === flat);

/** The owner of this flat if the password is right, else undefined. */
export async function checkPassword(flat, password) {
  const owner = findOwner(flat);
  const right = await matches(String(password), owner?.hash ?? standIn);
  return right ? owner : undefined;
}
