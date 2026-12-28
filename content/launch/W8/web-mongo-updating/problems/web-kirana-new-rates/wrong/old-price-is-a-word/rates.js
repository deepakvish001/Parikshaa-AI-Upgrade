export async function setRates(products, category) {
  const items = await products.find({ category, cost: { $exists: true } }).toArray();
  let changed = 0;
  for (const { _id, cost, margin, mrp, price } of items) {
    const newPrice = Math.min(mrp, Math.ceil((cost * (100 + margin)) / 100));
    if (newPrice === price) continue;
    await products.updateOne({ _id }, { $set: { price: newPrice, oldPrice: "$price" } });
    changed += 1;
  }
  return { seen: items.length, changed };
}
