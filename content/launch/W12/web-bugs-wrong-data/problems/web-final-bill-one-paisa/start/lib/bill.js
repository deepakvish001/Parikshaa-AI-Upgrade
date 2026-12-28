const sum = (list) => list.reduce((total, { paise }) => total + paise, 0);

function slipsOf(families, total) {
  const paise = Math.floor(total / families.length);
  return families.map((family) => ({ family, paise }));
}

export function billOf({ no, family, date, dishes, extras, families }) {
  const lines = dishes.map(({ name, plates, rate }) => ({ name, plates, rate, paise: plates * rate }));
  const total = sum(lines) + sum(extras);
  return { no, family, date, lines, extras, total, slips: slipsOf(families, total) };
}
