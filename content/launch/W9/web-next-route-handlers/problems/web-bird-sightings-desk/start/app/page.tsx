import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Walk with us</h1>
      <p>
        <Link href="/sightings">Birds seen on the way</Link>
      </p>
    </main>
  );
}
