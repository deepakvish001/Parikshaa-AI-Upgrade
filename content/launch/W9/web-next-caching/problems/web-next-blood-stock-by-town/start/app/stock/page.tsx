import { Suspense } from "react";
import { askBank } from "@/lib/bank";

type Asked = Promise<Record<string, string | undefined>>;

async function Stock({ searchParams }: { searchParams: Asked }) {
  const { town = "", name = "guest", sort = "group" } = await searchParams;
  const stock = await askBank(town);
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
