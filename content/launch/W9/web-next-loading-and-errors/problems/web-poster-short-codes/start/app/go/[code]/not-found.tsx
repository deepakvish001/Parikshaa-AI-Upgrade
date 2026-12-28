import Link from "next/link";

export default function NoSuchCode() {
  return (
    <main>
      <h1>No poster has this code</h1>
      <Link href="/treks">See all treks</Link>
    </main>
  );
}
