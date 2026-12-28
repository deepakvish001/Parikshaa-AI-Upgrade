import { Suspense } from "react";
import { MonthLinks } from "@/components/month-links";
import { WalkList } from "@/components/walk-list";
import { monthOf } from "@/lib/months";

export default async function Page({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const month = monthOf((await searchParams).month);
  return (
    <Suspense key={month.id} fallback={<main><p>Asking the guide…</p></main>}>
      <main>
        <h1>Walks in {month.name}</h1>
        <MonthLinks />
        <WalkList month={month.id} />
      </main>
    </Suspense>
  );
}
