// What to show while someone types: { names, brands }. `typed` is a text.
export async function suggest(products, typed) {
  const text = typed.trim();
  if (text === "") return { names: [], brands: [] };

  const filter = { name: { $regex: `^${text}`, $options: "i" } };
  const found = await products.find(filter).sort({ name: 1 }).limit(5).toArray();
  const brands = await products.distinct("brand", filter);

  return {
    names: found.map((product) => product.name),
    brands: brands.filter((brand) => brand !== null).sort(),
  };
}
