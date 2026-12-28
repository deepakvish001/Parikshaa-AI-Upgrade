// Sells n packets. Gives back { sold: true, name, left },
// or { sold: false, left } when there are too few,
// or null when no item has this code.
export async function sell(products, id, n) {
  return null;
}

// Puts the counted number on the card. Gives back { was, now }, or null.
export async function recount(products, id, stock) {
  return null;
}
