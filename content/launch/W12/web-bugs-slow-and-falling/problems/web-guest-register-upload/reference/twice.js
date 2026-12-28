const tidy = (name) => name.trim().replace(/\s+/g, " ").toLowerCase();

export function seenTwice(guests) {
  const byGuest = new Map();
  for (const guest of guests) {
    const name = guest.name;
    const key = `${guest.idNo}|${tidy(name)}`;
    if (!byGuest.has(key)) byGuest.set(key, { name, lines: [] });
    byGuest.get(key).lines.push(guest.line);
  }
  return [...byGuest.values()].filter(({ lines }) => lines.length > 1);
}
