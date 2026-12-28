import { cookies } from "next/headers";
import { Suspense } from "react";
import { cardOfToday } from "@/lib/card";
import { enter } from "@/lib/who";

async function Card() {
  // The kept function cannot read a cookie, so the key is laid down for it first.
  enter((await cookies()).get("camp-key")?.value ?? "");
  const { card, camps } = await cardOfToday();
  if (card === null) return <h1>Nobody has entered</h1>;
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
