import { readCamps } from "@/lib/camp";

// Good for an hour. The number is in seconds.
export const revalidate = 3600;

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
