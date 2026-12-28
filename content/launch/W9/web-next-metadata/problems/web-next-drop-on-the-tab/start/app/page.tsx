import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Raktdaan Camp</h1>
      <p>Every Sunday in January, in four towns.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/groups">Blood groups</Link>
        <Link href="/questions">Questions</Link>
        <Link href="/poster">Poster</Link>
      </nav>
    </main>
  );
}
