/** The text of one rent slip. A cooler costs ₹100 a day, less `off` per cent. */
export function slip(name: string, days: number, off = 10, note?: string): string {
  const rent = days * (100 - off);
  const text = `${name}, ${days} days: ₹${rent}`;
  return note ? `${text} (${note})` : text;
}
