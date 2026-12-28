// The shelves of the store-room. A batch is {item, kg, goodTill}. Dates are texts like "2026-11-20".
// today is given from outside, so that a day in the kitchen can be played at any time.
export function makeStock({ today, batches, least = {} }) {
  const shelf = batches.map((batch) => ({ ...batch }));

  const usable = (item) =>
    shelf
      .filter((batch) => batch.item === item && batch.goodTill >= today)
      .sort((a, b) => (a.goodTill < b.goodTill ? -1 : 1));

  const left = (item) => usable(item).reduce((sum, batch) => sum + batch.kg, 0);

  // Takes kg out of the store. Says true when it was done, false when there is not so much.
  function give(item, kg) {
    if (left(item) < kg) return false;
    let missing = kg;
    for (const batch of usable(item)) {
      const taken = Math.min(batch.kg, missing);
      batch.kg -= taken;
      missing -= taken;
      if (batch.kg === 0) shelf.splice(shelf.indexOf(batch), 1);
      if (missing === 0) break;
    }
    return true;
  }

  function look(item) {
    return { item, kg: left(item), batches: usable(item).map(({ kg, goodTill }) => ({ kg, goodTill })) };
  }

  function low() {
    return Object.entries(least)
      .map(([item, wanted]) => ({ item, kg: left(item), least: wanted }))
      .filter((line) => line.kg < line.least);
  }

  return { left, give, look, low };
}
