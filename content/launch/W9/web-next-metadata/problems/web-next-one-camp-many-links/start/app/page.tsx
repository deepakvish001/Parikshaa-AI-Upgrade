import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Camps this winter</h1>
      <nav>
        <Link href="/camps/nashik">Nashik</Link>
        <Link href="/camps/alibag">Alibag</Link>
        <Link href="/camps/nashik?from=poster">Nashik, from the poster</Link>
      </nav>
    </main>
  );
}
