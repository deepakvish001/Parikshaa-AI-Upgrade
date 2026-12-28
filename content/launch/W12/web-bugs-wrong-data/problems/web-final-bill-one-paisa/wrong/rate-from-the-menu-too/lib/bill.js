const sum = (list) => list.reduce((total, { paise }) => total + paise, 0);

// No paisa is lost: the ones left over go to the first families, one each.
function slipsOf(families, total) {
  const paise = Math.floor(total / families.length);
  const left = total % families.length;
  return families.map((family, place) => ({ family, paise: place < left ? paise + 1 : paise }));
}

export function billOf({ no, family, date, dishes, extras, families }, menu) {
  const lines = dishes.map((line) => {
    const { name, rate } = menu.get(line.dish) ?? line;
    return { name, plates: line.plates, rate, paise: line.plates * rate };
  });
  const total = sum(lines) + sum(extras);
  return { no, family, date, lines, extras, total, slips: slipsOf(families, total) };
}
