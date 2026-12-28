import { db } from "./db.js";
import { fail } from "./fail.js";

// Each shelf also holds its path: every id from the top down to its own, "/phones/redmi/screens/".
const shelves = db.collection("shelves");

const pathOf = (parent, id) => `${parent ? parent.path : "/"}${id}/`;
const plainText = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const startsWith = (path) => new RegExp(`^${plainText(path)}`);

async function find(id) {
  return (await shelves.findOne({ _id: id })) ?? fail(404, "No such shelf");
}

export async function addShelf({ id, name, parent }) {
  const above = parent === null ? null : await find(parent);
  try {
    await shelves.insertOne({ _id: id, name, parent, path: pathOf(above, id) });
  } catch (error) {
    if (error.code === 11000) fail(409, "This id is taken");
    throw error;
  }
  return { id, name };
}

export async function readShelf(id) {
  const shelf = await find(id);
  const ids = shelf.path.split("/").slice(1, -2);
  const above = await shelves.find({ _id: { $in: ids } }).toArray();
  const names = new Map(above.map((one) => [one._id, one.name]));
  return { id, name: shelf.name, way: ids.map((one) => ({ id: one, name: names.get(one) })) };
}

export async function shelvesUnder(id) {
  const shelf = await find(id);
  const list = await shelves.find({ path: startsWith(shelf.path), _id: { $ne: id } }).sort({ _id: 1 }).toArray();
  return list.map((one) => ({ id: one._id, name: one.name }));
}

export async function moveShelf(id, to) {
  const shelf = await find(id);
  const target = to === null ? null : await find(to);
  if (target && (to === id || target.parent === id)) fail(409, "A shelf cannot go into itself");

  // The old beginning goes, the new one comes; what stands after it stays.
  const rest = { $substrCP: ["$path", shelf.path.length, { $strLenCP: "$path" }] };
  await shelves.updateMany({ path: startsWith(shelf.path) }, [{ $set: { path: { $concat: [pathOf(target, id), rest] } } }]);
  await shelves.updateOne({ _id: id }, { $set: { parent: to } });
  return { id, parent: to };
}

export async function renameShelf(id, name) {
  const { matchedCount } = await shelves.updateOne({ _id: id }, { $set: { name } });
  if (matchedCount === 0) fail(404, "No such shelf");
  return { id, name };
}
