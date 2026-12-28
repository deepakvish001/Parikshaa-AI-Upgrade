import { db } from "./db.js";

// The old way: each brand holds the ids of its technicians. Turn it round.
const technicians = db.collection("technicians");
const brands = db.collection("brands");

export async function readCard(id) {
  const technician = await technicians.findOne({ _id: id });
  if (technician === null) return null;
  const list = await brands.find({ technicians: id }).toArray();
  return { _id: id, name: technician.name, brands: list.map((brand) => ({ id: brand._id, name: brand.name })) };
}

export async function techniciansOf(brandId) {
  const brand = await brands.findOne({ _id: brandId });
  const list = [];
  for (const id of brand?.technicians ?? []) {
    const { name } = await technicians.findOne({ _id: id });
    list.push({ _id: id, name });
  }
  return list;
}

export async function train(id, brandId, since) {
  const brand = await brands.findOneAndUpdate({ _id: brandId }, { $push: { technicians: id } });
  return brand && readCard(id);
}

export async function takeOff(id, brandId) {
  await brands.updateOne({ _id: brandId }, { $pull: { technicians: id } });
  return readCard(id);
}

export function renameBrand(id, name) {
  return brands.findOneAndUpdate({ _id: id }, { $set: { name } }, { returnDocument: "after" });
}
