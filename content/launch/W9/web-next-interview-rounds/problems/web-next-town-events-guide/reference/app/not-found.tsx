import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>We could not find this page</h1>
      <p>The event may be over, or the address has a slip in it.</p>
      <p>
        <Link href="/">See all events</Link>
      </p>
    </main>
  );
}
