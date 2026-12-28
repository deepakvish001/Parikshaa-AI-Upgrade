import { COST, makeHash, matches } from "./hash.js";
import { findOwner, replaceHash } from "./store.js";

const standIn = await makeHash("nobody has this one");
const isText = (value) => typeof value === "string" && value !== "";

function isWeak(hash) {
  const [kind, cost] = hash.split("$");
  return kind !== "scrypt" || Number(cost) < COST;
}

async function strengthen(owner, password) {
  try {
    await replaceHash(owner.flat, owner.hash, await makeHash(password));
  } catch (error) {
    // The old hash still works, so the owner comes in all the same. The next login tries again.
    console.error("Could not save a stronger hash for", owner.flat, error.message);
  }
}

export async function login(req, res) {
  const { flat, password } = req.body ?? {};
  if (![flat, password].every(isText)) return res.status(400).json({ error: "Send flat and password" });

  const owner = findOwner(flat);
  if (owner && isWeak(owner.hash)) await strengthen(owner, password);
  const right = await matches(password, owner?.hash ?? standIn);
  if (!owner || !right) return res.status(401).json({ error: "Wrong flat or password" });

  res.json({ flat: owner.flat, name: owner.name });
}
