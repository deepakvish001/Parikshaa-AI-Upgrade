/** The price of the lace alone, in rupees. */
export function cost(metres, rate) {
  return (metres * rate).toFixed(2);
}

/** The words on the first line of the bill. */
export function line(name, metres) {
  return `${metres} m of ${name}`;
}
