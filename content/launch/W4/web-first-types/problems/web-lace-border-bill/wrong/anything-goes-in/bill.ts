/** The price of the lace alone, in rupees. */
export function cost(metres: any, rate: any): number {
  return Math.round(metres * rate);
}

/** The words on the first line of the bill. */
export function line(name: string, metres: number): string {
  return `${metres} m of ${name}`;
}
