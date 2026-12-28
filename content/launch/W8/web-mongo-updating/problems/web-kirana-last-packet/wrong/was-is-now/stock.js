export async function sell(products, id, n) {
  const product = await products.findOneAndUpdate(
    { _id: id, stock: { $gte: n } },
    { $inc: { stock: -n } },
    { returnDocument: "after" },
  );
  if (product !== null) return { sold: true, name: product.name, left: product.stock };

  // Nothing was sold. Is there no such item, or are there too few?
  const card = await products.findOne({ _id: id });
  return card === null ? null : { sold: false, left: card.stock };
}

export async function recount(products, id, stock) {
  const before = await products.findOneAndUpdate({ _id: id }, { $set: { stock } }, { returnDocument: "after" });
  return before === null ? null : { was: before.stock, now: stock };
}
