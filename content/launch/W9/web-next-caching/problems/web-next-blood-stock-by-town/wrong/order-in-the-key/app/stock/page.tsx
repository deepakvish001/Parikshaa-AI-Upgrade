import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { askBank } from "@/lib/bank";

type Asked = Promise<Record<string, string | undefined>>;

// Everything that goes in is part of the key. So only the town goes in, always written in one way.
async function stockOf(town: string, sort: string) {
  "use cache";
  cacheLife("minutes");
  const stock = await askBank(town);
  if (stock !== null && sort === "bags") stock.groups = stock.groups.toSorted((a, b) => b.bags - a.bags);
  return stock;
}

async function Stock({ searchParams }: { searchParams: Asked }) {
  const { town = "", name = "guest", sort = "group" } = await searchParams;
  const stock = await stockOf(town.trim().toLowerCase(), sort);
  if (stock === null) return <p>{`We know no blood bank in ${town}.`}</p>;
  return (
    <>
      <p>{`Hello ${name}, this is the stock in ${stock.town}.`}</p>
      <table>
        <thead>
          <tr>
            <th>Group</th>
            <th>Bags</th>
          </tr>
        </thead>
        <tbody>
          {stock.groups.map(({ group, bags }) => (
            <tr key={group}>
              <td>{group}</td>
              <td>{bags}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function Page({ searchParams }: { searchParams: Asked }) {
  return (
    <main>
      <h1>Blood in stock</h1>
      <Suspense fallback={<p>Asking the bank…</p>}>
        <Stock searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
