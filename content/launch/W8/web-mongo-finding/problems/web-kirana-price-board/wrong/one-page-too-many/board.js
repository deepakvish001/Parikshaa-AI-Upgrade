const PER_PAGE = 4;

// One page of the price board: { page, pages, items }. `page` is a number, 1 or more.
export async function boardPage(products, page) {
  const total = await products.countDocuments();
  const items = await products
    .find()
    .sort({ price: 1, name: 1 })
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE)
    .toArray();

  return { page, pages: Math.floor(total / PER_PAGE) + 1, items };
}
