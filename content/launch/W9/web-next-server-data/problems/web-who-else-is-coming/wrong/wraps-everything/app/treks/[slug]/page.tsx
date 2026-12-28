import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Company, type Fellow } from "@/components/company";
import { trekCalled, walkersOf } from "@/lib/club";

export const dynamic = "force-dynamic";

/** The list as any visitor may see it, or null when the office cannot give it. */
async function fellowsOf(slug: string): Promise<Fellow[] | null> {
  try {
    const walkers = await walkersOf(slug);
    return walkers.map(({ name, village, needsLift }) => ({ name, village, needsLift }));
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = trekCalled(slug);
  if (trek === null) notFound();
  // Asked, but not awaited: the page goes out while the office is still looking.
  const fellows = fellowsOf(slug);

  return (
    <Suspense fallback={<p>Asking the office…</p>}>
      <Whole />
    </Suspense>
  );

  async function Whole() {
    await fellows;
    return (
      <main>
        <h1>{trek!.name}</h1>
        <p className="soft">
          {trek!.days} days, meet at {trek!.meet}
        </p>
        <h2>Who else is coming</h2>
        <Company fellows={fellows} />
      </main>
    );
  }
}
