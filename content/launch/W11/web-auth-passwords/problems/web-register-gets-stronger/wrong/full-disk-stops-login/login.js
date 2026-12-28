import { COST, makeHash, matches } from "./hash.js";
import { findOwner, replaceHash } from "./store.js";

const standIn = await makeHash("nobody has this one");
const isText = (value) => typeof value === "string" && value !== "";

function isWeak(hash) {
  const [kind, cost] = hash.split("$");
  return kind !== "scrypt" || Number(cost) < COST;
}

async function strengthen(owner, password) {
  await replaceHash(owner.flat, owner.hash, await makeHash(password));
}

export async function login(req, res) {
  const { flat, password } = req.body ?? {};
  if (![flat, password].every(isText)) return res.status(400).json({ error: "Send flat and password" });

  const owner = findOwner(flat);
  const right = await matches(password, owner?.hash ?? standIn);
  if (!owner || !right) return res.status(401).json({ error: "Wrong flat or password" });

  if (isWeak(owner.hash)) await strengthen(owner, password);
  res.json({ flat: owner.flat, name: owner.name });
}
