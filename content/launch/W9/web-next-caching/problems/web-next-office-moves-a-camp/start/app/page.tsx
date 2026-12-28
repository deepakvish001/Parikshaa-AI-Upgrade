import Link from "next/link";
import { listCamps } from "@/lib/camps";

export default async function Page() {
  const camps = await listCamps();
  return (
    <main>
      <h1>Camps this winter</h1>
      <ul className="rows">
        {camps.map((camp) => (
          <li key={camp.slug}>
            <Link href={`/camps/${camp.slug}`} prefetch={false}>{`${camp.town}, ${camp.day}`}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
