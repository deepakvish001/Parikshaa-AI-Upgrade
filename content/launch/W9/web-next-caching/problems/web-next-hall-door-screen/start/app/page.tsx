import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Raktdaan Camp</h1>
      <nav>
        <Link href="/today">Today&apos;s camp</Link>
      </nav>
    </main>
  );
}
