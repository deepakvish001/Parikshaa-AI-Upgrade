import { trekCalled } from "@/lib/treks";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = await trekCalled(slug);
  if (trek === null) return <main>Sorry!</main>;

  return (
    <main>
      <h1>{trek.name}</h1>
      <p>{trek.days} days</p>
    </main>
  );
}
