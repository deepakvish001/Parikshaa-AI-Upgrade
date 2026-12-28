// A new list in the order asked for; the list it is given stays as it is.
// `sort` is "price" or "-price", and equal prices stand by id.
// Without a `sort` the order does not change.
export function inOrder(list, sort) {
  if (sort === undefined) return [...list];

  const turn = sort.startsWith("-") ? -1 : 1;
  return [...list].sort((a, b) => turn * (a.price - b.price) || a.id - b.id);
}
