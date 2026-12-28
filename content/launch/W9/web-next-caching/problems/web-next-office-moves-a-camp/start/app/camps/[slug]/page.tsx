import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCamp } from "@/lib/camps";

type Params = Promise<{ slug: string }>;

async function Details({ params }: { params: Params }) {
  const camp = await getCamp((await params).slug);
  if (camp === null) notFound();
  return (
    <>
      <h1>{camp.town}</h1>
      <p className="big">{camp.day}</p>
    </>
  );
}

export default function CampPage({ params }: { params: Params }) {
  return (
    <main>
      <Suspense fallback={<p>One moment…</p>}>
        <Details params={params} />
      </Suspense>
    </main>
  );
}
