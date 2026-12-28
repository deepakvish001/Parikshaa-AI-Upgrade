const PER_PAGE = 4;

// One page of the price board: { page, pages, items }. `page` is a number, 1 or more.
export async function boardPage(products, page) {
  const total = await products.countDocuments();
  const items = await products
    .find()
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE)
    .toArray();
  items.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));

  return { page, pages: Math.ceil(total / PER_PAGE), items };
}
