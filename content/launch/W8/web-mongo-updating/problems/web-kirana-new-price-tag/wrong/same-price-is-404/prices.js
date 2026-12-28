export async function changePrice(products, id, price) {
  const result = await products.updateOne({ _id: id }, { $set: { price } });
  if (result.modifiedCount === 0) return null;
  return { changed: true };
}

export async function setOffer(products, id, offer) {
  const result = await products.updateOne({ _id: id }, { $set: { offer } });
  if (result.modifiedCount === 0) return null;
  return { changed: true };
}
