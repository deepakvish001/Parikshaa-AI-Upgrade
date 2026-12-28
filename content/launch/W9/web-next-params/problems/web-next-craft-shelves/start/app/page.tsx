import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Made by hand, sorted by shelf</h1>
      <p>The big tent has shelves within shelves: quilts, durries, towels and more.</p>
      <p>
        <Link href="/craft">Go to the shelves</Link>
      </p>
    </main>
  );
}
