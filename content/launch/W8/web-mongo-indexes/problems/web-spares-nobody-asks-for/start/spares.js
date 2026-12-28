// indexes: what listIndexes gave. usage: what $indexStats gave. now: a Date.
// Gives [{ name: "brand_1", why: "unused" }, …]
export function spares(indexes, usage, now) {
  const spare = [];
  for (const index of indexes) {
    const { accesses } = usage.find((u) => u.name === index.name);
    if (accesses.ops === 0) spare.push({ name: index.name, why: "unused" });
  }
  return spare;
}
