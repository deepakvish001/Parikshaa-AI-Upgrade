import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Small ads of Nadipur</h1>
      <p>Something to sell, to give away or to teach? Bring it to the desk at the clock house. An ad stands here for a month.</p>
      <p>
        <Link href="/ads">Look through the ads</Link>
      </p>
    </main>
  );
}
