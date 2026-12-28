import { getStall } from "@/lib/stalls";

export default async function StallPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const stall = await getStall(Number(id));

  if (!stall) {
    return (
      <main>
        <h1>No stall has this number</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>{`Stall ${stall.id}: ${stall.name}`}</h1>
      <div className="stall">
        <p>{stall.sells}</p>
        <p className="soft">{stall.row}</p>
      </div>
    </main>
  );
}
