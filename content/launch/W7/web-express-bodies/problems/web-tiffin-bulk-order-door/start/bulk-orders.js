// The big orders that are waiting for the kitchen.
export const bulkOrders = [];

// Keeps an order, gives it the next id and returns it.
export function addBulkOrder(office, lunches) {
  const order = { id: bulkOrders.length + 1, office, lunches };
  bulkOrders.push(order);
  return order;
}
