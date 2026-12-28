import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Walk with us</h1>
      <p>
        <Link href="/camp/teams">Who is on the mountain</Link>
      </p>
    </main>
  );
}
