import { db } from "./db.js";

// A drive holds its own claims: { _id: "diwali", tins: 10, claims: [{ member: 14, tins: 3 }] }.
const drives = db.collection("drives");

// Gives { total, left, claims: [{ member, tins }] }, or null when there is no such drive.
export async function showDrive(id) {
  const drive = await drives.findOne({ _id: id });
  if (!drive) return null;
  const claims = drive.claims ?? [];
  const taken = claims.reduce((sum, claim) => sum + claim.tins, 0);
  return { total: drive.tins, left: drive.tins - taken, claims };
}

// Gives { result: "new", claim } or { result: "again", claim }, with claim as { member, tins },
// or { result: "no such drive" }, { result: "already claimed" } or { result: "not enough left" }.
export async function claim(id, member, tins) {
  const written = await drives.updateOne(
    {
      _id: id,
      "claims.member": { $ne: member },
      $expr: { $lte: [{ $add: [{ $sum: "$claims.tins" }, tins] }, "$tins"] },
    },
    { $push: { claims: { member, tins } } },
  );
  if (written.modifiedCount === 1) return { result: "new", claim: { member, tins } };

  // Nothing was written. The drive itself says why.
  const drive = await showDrive(id);
  if (!drive) return { result: "no such drive" };
  if (drive.left < tins) return { result: "not enough left" };
  const had = drive.claims.find((claim) => claim.member === member);
  return had.tins === tins ? { result: "again", claim: had } : { result: "already claimed" };
}
