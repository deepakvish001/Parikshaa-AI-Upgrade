import Link from "next/link";

export default function WeaverNotFound() {
  return (
    <main>
      <h1>We do not know this weaver</h1>
      <p>
        <Link href="/">See all weavers</Link>
      </p>
    </main>
  );
}
