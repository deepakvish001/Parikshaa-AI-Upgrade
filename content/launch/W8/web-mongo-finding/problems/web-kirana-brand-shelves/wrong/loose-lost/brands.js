// Items of any brand in the list `brands`.
export async function ofBrands(products, brands) {
  return products.find({ brand: { $in: brands } }).toArray();
}

// Everything in the shop but the items of these brands.
export async function exceptBrands(products, brands) {
  return products.find({ brand: { $nin: brands, $exists: true } }).toArray();
}

// Packets of any other brand than this one.
export async function otherPackets(products, brand) {
  return products.find({ brand: { $ne: brand, $exists: true } }).toArray();
}
