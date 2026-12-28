export async function sell(products, id, n) {
  const product = await products.findOne({ _id: id });
  if (product === null) return null;
  if (product.stock < n) return { sold: false, left: product.stock };

  await products.updateOne({ _id: id }, { $inc: { stock: -n } });
  return { sold: true, name: product.name, left: product.stock - n };
}

export async function recount(products, id, stock) {
  const before = await products.findOneAndUpdate({ _id: id }, { $set: { stock } });
  return before === null ? null : { was: before.stock, now: stock };
}
