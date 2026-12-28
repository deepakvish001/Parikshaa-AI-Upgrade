import { cacheLife } from "next/cache";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import { countBeds, readCamp } from "@/lib/hall";

async function Camp() {
  "use cache";
  cacheLife("days");
  const camp = await readCamp();
  return (
    <>
      <h1>{`The camp in ${camp.town}`}</h1>
      <p>{camp.hall}</p>
    </>
  );
}

async function Welcome() {
  const donor = (await cookies()).get("donor")?.value ?? "guest";
  return <p>{`Welcome, ${donor}`}</p>;
}

async function Beds() {
  await connection();
  return <p className="big">{`${await countBeds()} beds are free`}</p>;
}

export default function Page() {
  return (
    <main>
      <Camp />
      <Suspense fallback={<p>Welcome</p>}>
        <Welcome />
      </Suspense>
      <Suspense fallback={<p className="big">Counting the beds…</p>}>
        <Beds />
      </Suspense>
    </main>
  );
}
