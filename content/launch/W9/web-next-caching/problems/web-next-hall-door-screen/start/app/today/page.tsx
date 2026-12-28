import { cookies } from "next/headers";
import { Suspense } from "react";
import { countBeds, readCamp } from "@/lib/hall";

async function Everything() {
  const camp = await readCamp();
  const donor = (await cookies()).get("donor")?.value ?? "guest";
  const beds = await countBeds();
  return (
    <>
      <h1>{`The camp in ${camp.town}`}</h1>
      <p>{camp.hall}</p>
      <p>{`Welcome, ${donor}`}</p>
      <p className="big">{`${beds} beds are free`}</p>
    </>
  );
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>Loading…</p>}>
        <Everything />
      </Suspense>
    </main>
  );
}
