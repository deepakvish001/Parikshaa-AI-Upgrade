import { db } from "./db.js";
import { fail } from "./fail.js";

// Each shelf knows only its parent, so every level costs one more trip.
const shelves = db.collection("shelves");

async function find(id) {
  return (await shelves.findOne({ _id: id })) ?? fail(404, "No such shelf");
}

export async function addShelf({ id, name, parent }) {
  if (parent !== null) await find(parent);
  try {
    await shelves.insertOne({ _id: id, name, parent });
  } catch (error) {
    if (error.code === 11000) fail(409, "This id is taken");
    throw error;
  }
  return { id, name };
}

export async function readShelf(id) {
  const shelf = await find(id);
  const way = [];
  let parent = shelf.parent;
  while (parent !== null) {
    const above = await find(parent);
    way.unshift({ id: above._id, name: above.name });
    parent = above.parent;
  }
  return { id, name: shelf.name, way };
}

export async function shelvesUnder(id) {
  await find(id);
  const list = [];
  for (const shelf of await shelves.find({ parent: id }).toArray()) {
    list.push({ id: shelf._id, name: shelf.name }, ...(await shelvesUnder(shelf._id)));
  }
  return list;
}

export async function moveShelf(id, to) {
  await shelves.updateOne({ _id: id }, { $set: { parent: to } });
  return { id, parent: to };
}

export async function renameShelf(id, name) {
  await shelves.updateOne({ _id: id }, { $set: { name } });
  return { id, name };
}
