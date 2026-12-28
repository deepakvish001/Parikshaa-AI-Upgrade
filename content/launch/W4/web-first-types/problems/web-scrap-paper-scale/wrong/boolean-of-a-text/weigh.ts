/** All the bags together, in kilos. */
export function total(bags: number[]) {
  let sum = 0;
  for (const kilos of bags) {
    sum += kilos;
  }
  return sum;
}

/** How many bags weigh more than 10 kilos. */
export function heavy(bags: number[]) {
  let count = 0;
  for (const kilos of bags) {
    if (kilos > 10) count += 1;
  }
  return count;
}

/** The cart is full at 40 kilos. */
export function isFull(kilos: number) {
  let full = "no";
  if (kilos >= 40) full = "yes";
  return Boolean(full);
}
