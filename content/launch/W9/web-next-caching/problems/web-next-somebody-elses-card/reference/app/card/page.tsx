import { Suspense } from "react";
import { campsToCome } from "@/lib/card";
import { readCard } from "@/lib/register";
import { whoIsHere } from "@/lib/who";

async function Card() {
  // One person's: read for this visit, and kept nowhere.
  const card = await readCard(await whoIsHere());
  if (card === null) return <h1>Nobody has entered</h1>;
  // Everybody's: kept once for all.
  const camps = await campsToCome();
  return (
    <>
      <h1>{`Card of ${card.name}`}</h1>
      <p className="big">{`${card.group}, donated ${card.times} times`}</p>
      <h2>Next camps</h2>
      <ul className="rows">
        {camps.map((camp) => (
          <li key={camp}>{camp}</li>
        ))}
      </ul>
    </>
  );
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>Looking for your card…</p>}>
        <Card />
      </Suspense>
    </main>
  );
}
