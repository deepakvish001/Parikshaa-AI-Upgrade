// The kitchen and the orders it has taken today.
export const kitchen = { open: true };
export const orders = [{ id: 1, name: "Neha Gokhale", rotis: 4 }];

export function addOrder(name, rotis) {
  const order = { id: orders.length + 1, name, rotis };
  orders.push(order);
  return order;
}
