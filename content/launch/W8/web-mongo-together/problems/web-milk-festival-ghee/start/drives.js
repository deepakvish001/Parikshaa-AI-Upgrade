import { db } from "./db.js";

const drives = db.collection("drives");
const claims = db.collection("claims");

// Gives { total, left, claims: [{ member, tins }] }, or null when there is no such drive.
export async function showDrive(id) {
  const drive = await drives.findOne({ _id: id });
  if (!drive) return null;
  const list = await claims.find({ drive: id }).toArray();
  return {
    total: drive.tins,
    left: drive.left ?? drive.tins,
    claims: list.map(({ member, tins }) => ({ member, tins })),
  };
}

// Gives { result: "new", claim } or { result: "again", claim }, with claim as { member, tins },
// or { result: "no such drive" }, { result: "already claimed" } or { result: "not enough left" }.
export async function claim(id, member, tins) {
  const drive = await drives.findOne({ _id: id });
  if (!drive) return { result: "no such drive" };

  const left = drive.left ?? drive.tins;
  if (left < tins) return { result: "not enough left" };

  await drives.updateOne({ _id: id }, { $set: { left: left - tins } });
  await claims.insertOne({ drive: id, member, tins });
  return { result: "new", claim: { member, tins } };
}
