import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Treks of this month</h1>
      <ul>
        <li>
          <Link href="/treks/chandni-pass" prefetch={false}>Chandni Pass</Link>
        </li>
        <li>
          <Link href="/treks/moonal-ridge" prefetch={false}>Moonal Ridge</Link>
        </li>
        <li>
          <Link href="/treks/barfila-lake" prefetch={false}>Barfila Lake</Link>
        </li>
      </ul>
    </main>
  );
}
