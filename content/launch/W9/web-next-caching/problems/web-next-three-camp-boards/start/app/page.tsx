import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Raktdaan Camp</h1>
      <nav>
        <Link href="/rules">Before you come</Link>
        <Link href="/camps">Camps this month</Link>
        <Link href="/queue">Waiting now</Link>
      </nav>
    </main>
  );
}
