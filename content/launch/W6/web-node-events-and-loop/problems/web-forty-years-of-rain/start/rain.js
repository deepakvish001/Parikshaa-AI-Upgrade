export async function wettestRun(archive, days, signal) {
  if (days > archive.length) return null;

  let total = 0;
  let best = null;
  for (let day = 0; day < archive.length; day += 1) {
    total += archive.at(day);
    if (day >= days) total -= archive.at(day - days);
    const from = day - days + 1;
    if (from >= 0 && (best === null || total > best.total)) best = { from, total };
  }
  return best;
}

export async function sealMonths(pages, seal) {
  return Promise.all(pages.map((page) => seal(page)));
}
