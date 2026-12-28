import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>We could not find this page</h1>
      <p>
        <Link href="/">Go to the front page</Link>
      </p>
    </main>
  );
}
