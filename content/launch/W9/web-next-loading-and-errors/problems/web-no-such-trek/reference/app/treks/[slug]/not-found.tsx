import Link from "next/link";

export default function NoSuchTrek() {
  return (
    <main>
      <h1>No such trek</h1>
      <p>It may have another name this year.</p>
      <Link href="/treks">See all treks</Link>
    </main>
  );
}
