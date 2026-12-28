import { readCamps } from "@/lib/camp";

export const dynamic = "force-dynamic";

export default async function CampsPage() {
  const camps = await readCamps();
  return (
    <main>
      <h1>Camps this month</h1>
      <ul className="rows">
        {camps.map((camp) => (
          <li key={camp}>{camp}</li>
        ))}
      </ul>
    </main>
  );
}
