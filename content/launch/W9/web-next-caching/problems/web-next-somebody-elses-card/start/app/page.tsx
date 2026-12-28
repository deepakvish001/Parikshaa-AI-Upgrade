import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Raktdaan Camp</h1>
      <nav>
        <Link href="/enter">Enter</Link>
        <Link href="/card">My card</Link>
      </nav>
    </main>
  );
}
