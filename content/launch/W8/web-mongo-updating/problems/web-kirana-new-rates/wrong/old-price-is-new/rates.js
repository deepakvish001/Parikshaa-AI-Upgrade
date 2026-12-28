// cost plus margin percent, rounded up, and never over the mrp
const newPrice = {
  $min: ["$mrp", { $ceil: { $divide: [{ $multiply: ["$cost", { $add: [100, "$margin"] }] }, 100] } }],
};

export async function setRates(products, category) {
  const withCost = { category, cost: { $exists: true } };
  const seen = await products.countDocuments(withCost);

  const result = await products.updateMany(
    { ...withCost, $expr: { $ne: ["$price", newPrice] } },
    [{ $set: { price: newPrice } }, { $set: { oldPrice: "$price" } }],
  );
  return { seen, changed: result.modifiedCount };
}
