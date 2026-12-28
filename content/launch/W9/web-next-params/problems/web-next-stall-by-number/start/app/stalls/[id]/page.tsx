import { getStall } from "@/lib/stalls";

export default async function StallPage() {
  const stall = await getStall(7);

  return (
    <main>
      <h1>{`Stall ${stall?.id}: ${stall?.name}`}</h1>
      <div className="stall">
        <p>{stall?.sells}</p>
        <p className="soft">{stall?.row}</p>
      </div>
    </main>
  );
}
