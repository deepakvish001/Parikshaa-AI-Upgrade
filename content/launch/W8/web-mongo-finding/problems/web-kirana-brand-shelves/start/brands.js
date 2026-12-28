// Items of any brand in the list `brands`.
export async function ofBrands(products, brands) {
  return products.find().toArray();
}

// Everything in the shop but the items of these brands.
export async function exceptBrands(products, brands) {
  return products.find().toArray();
}

// Packets of any other brand than this one.
export async function otherPackets(products, brand) {
  return products.find().toArray();
}
