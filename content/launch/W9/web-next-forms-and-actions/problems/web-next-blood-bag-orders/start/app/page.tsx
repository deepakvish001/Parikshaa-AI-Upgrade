import { OrderForm } from "@/components/order-form";
import { listOrders } from "@/lib/orders";

export default async function Page() {
  const orders = await listOrders();
  return (
    <main>
      <h1>Bags for Sunday&apos;s camp</h1>
      <ul className="rows">
        {orders.map((order) => (
          <li key={order.id}>{`${order.group}: ${order.bags} bags (${order.kind})`}</li>
        ))}
      </ul>
      <OrderForm />
    </main>
  );
}
