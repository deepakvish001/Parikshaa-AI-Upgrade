import { db } from "./db.js";

const drives = db.collection("drives");
const claims = db.collection("claims"); // _id: "diwali/14", so a member has one claim in a drive

// Gives { total, left, claims: [{ member, tins }] }, or null when there is no such drive.
export async function showDrive(id) {
  const drive = await drives.findOne({ _id: id });
  if (!drive) return null;
  const list = await claims.find({ drive: id }).toArray();
  return {
    total: drive.tins,
    left: drive.tins - (drive.taken ?? 0),
    claims: list.map(({ member, tins }) => ({ member, tins })),
  };
}

// Gives { result: "new", claim } or { result: "again", claim }, with claim as { member, tins },
// or { result: "no such drive" }, { result: "already claimed" } or { result: "not enough left" }.
export async function claim(id, member, tins) {
  const drive = await drives.findOne({ _id: id });
  if (!drive) return { result: "no such drive" };

  const _id = `${id}/${member}`;
  try {
    await claims.insertOne({ _id, drive: id, member, tins });
  } catch (err) {
    if (err.code !== 11000) throw err;
    const had = await claims.findOne({ _id });
    if (had?.tins !== tins) return { result: "already claimed" };
    return { result: "again", claim: { member, tins } };
  }

  const taken = await drives.updateOne(
    { _id: id, $expr: { $lte: [{ $add: [{ $ifNull: ["$taken", 0] }, tins] }, "$tins"] } },
    { $inc: { taken: tins } },
  );
  if (taken.modifiedCount === 1) return { result: "new", claim: { member, tins } };

  await claims.deleteOne({ _id });
  return { result: "not enough left" };
}
