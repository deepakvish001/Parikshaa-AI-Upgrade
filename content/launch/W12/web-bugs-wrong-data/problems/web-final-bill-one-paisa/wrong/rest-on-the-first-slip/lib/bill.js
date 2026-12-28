const sum = (list) => list.reduce((total, { paise }) => total + paise, 0);

function slipsOf(families, total) {
  const paise = Math.floor(total / families.length);
  const rest = total - paise * families.length;
  return families.map((family, place) => ({ family, paise: place === 0 ? paise + rest : paise }));
}

export function billOf({ no, family, date, dishes, extras, families }, names) {
  const lines = dishes.map(({ dish, name, plates, rate }) => ({
    name: names.get(dish) ?? name,
    plates,
    rate,
    paise: plates * rate,
  }));
  const total = sum(lines) + sum(extras);
  return { no, family, date, lines, extras, total, slips: slipsOf(families, total) };
}
