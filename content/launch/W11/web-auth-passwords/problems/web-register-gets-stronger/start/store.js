import { readFileSync, writeFileSync } from "node:fs";

// The society's records: a list of { flat, name, hash }.
const owners = JSON.parse(readFileSync("owners.json", "utf8"));
let saves = 0;

export const countSaves = () => saves;

/** A copy of the record of this flat, or undefined. */
export function findOwner(flat) {
  const owner = owners.find((one) => one.flat === flat);
  return owner && { ...owner };
}

/**
 * Puts a new hash into the record of a flat and writes the file.
 * It does so only if the record still holds oldHash; the answer is true or false.
 * If the file cannot be written it throws, and the record stays as it was.
 */
export async function replaceHash(flat, oldHash, newHash) {
  const owner = owners.find((one) => one.flat === flat);
  if (owner?.hash !== oldHash) return false;
  if (process.env.DISK === "full") throw new Error("No space left on the disk");
  owner.hash = newHash;
  writeFileSync("owners.json", JSON.stringify(owners, null, 2));
  saves += 1;
  return true;
}
