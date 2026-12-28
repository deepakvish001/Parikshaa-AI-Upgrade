export async function changePrice(products, id, price) {
  const result = await products.updateOne({ _id: id }, { $set: { price } });
  return { changed: result.modifiedCount === 1 };
}

export async function setOffer(products, id, offer) {
  const result = await products.updateOne({ _id: id }, { $set: { offer } });
  return { changed: result.modifiedCount === 1 };
}
