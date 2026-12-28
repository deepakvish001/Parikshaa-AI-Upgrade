import Link from "next/link";

export const metadata = { title: "After you give blood", description: "" };

export default function AfterPage() {
  return (
    <main>
      <h1>After you give blood</h1>
      <p>Sit for ten minutes, drink something, and carry nothing heavy today.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/reach">How to reach us</Link>
        <Link href="/after">After you give blood</Link>
      </nav>
    </main>
  );
}
