export async function sell(products, id, n) {
  const product = await products.findOneAndUpdate(
    { _id: id, stock: { $gte: n } },
    { $inc: { stock: -n } },
    { returnDocument: "after" },
  );
  return product === null ? null : { sold: true, name: product.name, left: product.stock };
}

export async function recount(products, id, stock) {
  const before = await products.findOneAndUpdate({ _id: id }, { $set: { stock } });
  return before === null ? null : { was: before.stock, now: stock };
}
