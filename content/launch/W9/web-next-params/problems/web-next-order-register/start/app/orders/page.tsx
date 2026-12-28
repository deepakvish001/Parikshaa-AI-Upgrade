import { HallMenu } from "@/components/hall-menu";
import { getOrders } from "@/lib/orders";

const PAGE_SIZE = 5;

export default async function OrdersPage() {
  const orders = await getOrders();
  const shown = orders.slice(0, PAGE_SIZE);

  return (
    <main>
      <h1>Order register</h1>
      <HallMenu />
      <ul className="list orders">
        {shown.map((order) => (
          <li key={order.number}>
            <strong>{order.number}</strong>
            <span>{order.item}</span>
            <span className="soft">{order.buyer}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
