const KNOWN = ["category", "brand", "max", "inStock"];

// The filter for what was asked, or null when the question makes no sense.
// `query` is an object of texts; a name that came twice holds a list of texts.
export function makeFilter(query) {
  if (Object.keys(query).some((name) => !KNOWN.includes(name))) return null;

  const { category, brand, max, inStock } = query;
  const filter = {};

  if (category !== undefined) filter.category = { $in: [category].flat() };
  if (brand !== undefined) filter.brand = { $in: [brand].flat() };

  if (max !== undefined) {
    if (max === "" || Number.isNaN(Number(max))) return null;
    if (Number(max)) filter.price = { $lte: Number(max) };
  }

  if (inStock !== undefined) {
    if (inStock !== "yes" && inStock !== "no") return null;
    filter.stock = inStock === "yes" ? { $gt: 0 } : 0;
  }

  return filter;
}
