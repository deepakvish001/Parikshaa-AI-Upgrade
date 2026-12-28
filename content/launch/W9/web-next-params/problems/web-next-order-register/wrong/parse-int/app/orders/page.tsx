import Link from "next/link";
import { HallMenu } from "@/components/hall-menu";
import { getOrders } from "@/lib/orders";

const PAGE_SIZE = 5;

/** A key given twice, or an empty one, says nothing. */
function one(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

/** The page to show: always a whole number from 1 to last. */
function pageFrom(text: string | undefined, last: number): number {
  const number = parseInt(text ?? "1", 10);
  if (Number.isNaN(number)) return 1;
  return Math.min(Math.max(number, 1), last);
}

export default async function OrdersPage({ searchParams }: PageProps<"/orders">) {
  const query = await searchParams;
  const hall = one(query.hall);
  const orders = await getOrders(hall);
  const last = Math.ceil(orders.length / PAGE_SIZE);
  const page = pageFrom(one(query.page), last);
  const shown = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function addressOf(number: number): string {
    const next = new URLSearchParams();
    if (hall !== undefined) next.set("hall", hall);
    next.set("page", String(number));
    return `/orders?${next}`;
  }

  return (
    <main>
      <h1>Order register</h1>
      <HallMenu />
      {shown.length === 0 ? (
        <p>No orders</p>
      ) : (
        <>
          <ul className="list orders">
            {shown.map((order) => (
              <li key={order.number}>
                <strong>{order.number}</strong>
                <span>{order.item}</span>
                <span className="soft">{order.buyer}</span>
              </li>
            ))}
          </ul>
          <nav className="pager" aria-label="Pages">
            {page > 1 && <Link href={addressOf(page - 1)}>Previous</Link>}
            <span>{`Page ${page} of ${last}`}</span>
            {page < last && <Link href={addressOf(page + 1)}>Next</Link>}
          </nav>
        </>
      )}
    </main>
  );
}
