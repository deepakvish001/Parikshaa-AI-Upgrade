export interface Order {
  id: number;
  group: string;
  bags: number;
  kind: "ordered" | "draft";
}

const shared = globalThis as typeof globalThis & { bagOrders?: Order[] };
const orders: Order[] = (shared.bagOrders ??= [{ id: 1, group: "O+", bags: 12, kind: "ordered" }]);

export async function listOrders(): Promise<Order[]> {
  return [...orders];
}

// The blood bank in the city takes a moment to answer.
export async function addOrder(order: Omit<Order, "id">): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  orders.push({ id: orders.length + 1, ...order });
}
