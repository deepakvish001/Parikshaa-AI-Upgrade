import { db } from "./db.js";

const technicians = db.collection("technicians");
const brands = db.collection("brands");

export function readCard(id) {
  return technicians.findOne({ _id: id });
}

export function techniciansOf(brand) {
  return technicians.find({ "brands.id": brand }, { projection: { name: 1 } }).sort({ name: 1 }).toArray();
}

export async function train(id, brandId, since) {
  const brand = await brands.findOne({ _id: brandId });
  if (brand === null) return null;
  const card = await readCard(id);
  if (card === null || card.brands.some((b) => b.id === brandId)) return card;
  await technicians.updateOne(
    { _id: id },
    { $push: { brands: { id: brandId, name: brand.name, since } } },
  );
  return readCard(id);
}

export function takeOff(id, brandId) {
  return technicians.findOneAndUpdate({ _id: id }, { $pull: { brands: { id: brandId } } }, { returnDocument: "after" });
}

export async function renameBrand(id, name) {
  const brand = await brands.findOneAndUpdate({ _id: id }, { $set: { name } }, { returnDocument: "after" });
  if (brand === null) return null;
  await technicians.updateMany({ "brands.id": id }, { $set: { "brands.$[one].name": name } }, { arrayFilters: [{ "one.id": id }] });
  return brand;
}
