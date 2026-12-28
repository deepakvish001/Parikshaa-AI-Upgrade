export async function changePrice(products, id, price) {
  const result = await products.updateOne({ _id: id }, { $set: { price } });
  if (result.matchedCount === 0) return null;
  return { changed: result.modifiedCount === 1 };
}

export async function setOffer(products, id, offer) {
  const result = await products.updateOne({ _id: id }, { $set: { offer } });
  if (result.matchedCount === 0) return null;
  return { changed: result.modifiedCount === 1 };
}
