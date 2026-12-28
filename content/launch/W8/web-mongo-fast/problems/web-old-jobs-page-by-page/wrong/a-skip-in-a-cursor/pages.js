import { db } from "./db.js";

const closed = db.collection("closed");
const SIZE = 20;

export async function page(after) {
  const seen = after === undefined ? 0 : Number(Buffer.from(after, "base64url").toString());
  if (!Number.isInteger(seen)) return null;

  const found = await closed.find().sort({ closedOn: -1, _id: -1 }).skip(seen).limit(SIZE + 1).toArray();
  const next = found.length > SIZE ? Buffer.from(String(seen + SIZE)).toString("base64url") : null;
  return { jobs: found.slice(0, SIZE), next };
}
