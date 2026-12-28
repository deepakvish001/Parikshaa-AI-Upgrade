const PER_PAGE = 4;

// One page of the price board: { page, pages, items }. `page` is a number, 1 or more.
export async function boardPage(products, page) {
  const items = await products.find().limit(PER_PAGE).toArray();

  return { page, pages: 1, items };
}
