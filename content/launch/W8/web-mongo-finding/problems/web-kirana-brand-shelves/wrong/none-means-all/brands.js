// Items of any brand in the list `brands`.
export async function ofBrands(products, brands) {
  const filter = brands.length > 0 ? { brand: { $in: brands } } : {};
  return products.find(filter).toArray();
}

// Everything in the shop but the items of these brands.
export async function exceptBrands(products, brands) {
  return products.find({ brand: { $nin: brands } }).toArray();
}

// Packets of any other brand than this one.
export async function otherPackets(products, brand) {
  return products.find({ brand: { $ne: brand, $exists: true } }).toArray();
}
