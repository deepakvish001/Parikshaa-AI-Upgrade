import Link from "next/link";
import { getStalls } from "@/lib/stalls";

export default async function HomePage() {
  const stalls = await getStalls();
  return (
    <main>
      <h1>Find a stall</h1>
      <p>The number is painted on the pole at the left of each stall.</p>
      <ul className="list stall-links">
        {stalls.map((stall) => (
          <li key={stall.id}>
            <Link href={`/stalls/${stall.id}`}>Stall {stall.id}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
