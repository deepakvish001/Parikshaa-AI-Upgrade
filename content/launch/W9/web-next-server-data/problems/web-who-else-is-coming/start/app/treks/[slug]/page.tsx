import { notFound } from "next/navigation";
import { Company } from "@/components/company";
import { trekCalled, walkersOf } from "@/lib/club";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = trekCalled(slug);
  if (trek === null) notFound();
  const walkers = await walkersOf(slug);

  return (
    <main>
      <h1>{trek.name}</h1>
      <p className="soft">
        {trek.days} days, meet at {trek.meet}
      </p>
      <h2>Who else is coming</h2>
      <Company walkers={walkers} />
    </main>
  );
}
