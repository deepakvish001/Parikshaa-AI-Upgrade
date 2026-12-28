import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Walk with us</h1>
      <p>Four treks each season, for beginners too.</p>
      <p>
        <Link href="/treks">See the treks</Link>
      </p>
    </main>
  );
}
