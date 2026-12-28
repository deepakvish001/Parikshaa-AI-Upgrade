/** The text of one rent slip. A cooler costs ₹100 a day, less `off` per cent. */
export function slip(name: string, days: number, off: any = 10, note?: any): string {
  const rent = days * (100 - off);
  const text = `${name}, ${days} days: ₹${rent}`;
  return note ? `${text} (${note})` : text;
}
