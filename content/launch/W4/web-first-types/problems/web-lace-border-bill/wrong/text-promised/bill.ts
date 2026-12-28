/** The price of the lace alone, in rupees. */
export function cost(metres: number, rate: number): string {
  return (metres * rate).toFixed(0);
}

/** The words on the first line of the bill. */
export function line(name: string, metres: number): string {
  return `${metres} m of ${name}`;
}
