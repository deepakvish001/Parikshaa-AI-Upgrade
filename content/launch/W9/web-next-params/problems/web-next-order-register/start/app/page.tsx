import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>The desk behind the fair</h1>
      <p>Every order that a stall takes is written into the register.</p>
      <p>
        <Link href="/orders">Open the register</Link>
      </p>
    </main>
  );
}
