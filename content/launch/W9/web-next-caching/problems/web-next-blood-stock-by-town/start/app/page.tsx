import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Raktdaan Camp</h1>
      <nav>
        <Link href="/stock?town=Nashik">Stock in Nashik</Link>
        <Link href="/stock?town=Alibag&sort=bags">Stock in Alibag, most first</Link>
      </nav>
    </main>
  );
}
