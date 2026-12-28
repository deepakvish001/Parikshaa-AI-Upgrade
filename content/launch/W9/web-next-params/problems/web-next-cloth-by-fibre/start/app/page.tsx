import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>What are you looking for?</h1>
      <ul className="list">
        <li>
          <Link href="/cloths?fibre=cotton">For the summer</Link>
        </li>
        <li>
          <Link href="/cloths?fibre=wool&fibre=tussar-silk">For winter evenings</Link>
        </li>
        <li>
          <Link href="/cloths">Everything</Link>
        </li>
      </ul>
    </main>
  );
}
