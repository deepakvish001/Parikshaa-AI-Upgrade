import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Boat race day in Nadipur</h1>
      <p>Nine boats, one river, and rain on the way. Our reporters send a line from the ghat whenever something happens.</p>
      <p>
        <Link href="/wire">Follow the live wire</Link>
      </p>
    </main>
  );
}
