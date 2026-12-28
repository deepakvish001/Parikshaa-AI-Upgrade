import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Walk with us</h1>
      <p>
        <Link href="/walks">Walks, month by month</Link>
      </p>
    </main>
  );
}
