import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Give blood on Sunday</h1>
      <p>10 January, 9 in the morning to 4 in the afternoon, Town Hall, Nashik.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/reach">How to reach us</Link>
        <Link href="/after">After you give blood</Link>
      </nav>
    </main>
  );
}
