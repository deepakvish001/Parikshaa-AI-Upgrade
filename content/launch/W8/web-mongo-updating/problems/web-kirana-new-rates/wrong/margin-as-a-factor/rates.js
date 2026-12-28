// cost plus margin percent, rounded up, and never over the mrp
const newPrice = {
  $min: ["$mrp", { $ceil: { $multiply: ["$cost", { $add: [1, { $divide: ["$margin", 100] }] }] } }],
};

export async function setRates(products, category) {
  const withCost = { category, cost: { $exists: true } };
  const seen = await products.countDocuments(withCost);

  const result = await products.updateMany(
    { ...withCost, $expr: { $ne: ["$price", newPrice] } },
    [{ $set: { oldPrice: "$price", price: newPrice } }],
  );
  return { seen, changed: result.modifiedCount };
}
