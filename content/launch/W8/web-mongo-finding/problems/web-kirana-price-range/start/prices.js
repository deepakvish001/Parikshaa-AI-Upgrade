// Items of this category.
export async function inCategory(products, category) {
  return products.find().toArray();
}

// Items that cost at least `from` and at most `to`.
export async function between(products, from, to) {
  return products.find().toArray();
}

// Items that cost less than `limit`.
export async function under(products, limit) {
  return products.find().toArray();
}
