import Link from "next/link";
import { getPrintedGuide } from "@/lib/register";

export default async function HomePage() {
  const guide = await getPrintedGuide();
  return (
    <main>
      <h1>Meet the weavers</h1>
      <p>These weavers stand in the printed guide. A few more joined after it went to the press.</p>
      <ul className="list">
        {guide.map((entry) => (
          <li key={entry.slug}>
            <Link href={`/weavers/${entry.slug}`}>{entry.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
