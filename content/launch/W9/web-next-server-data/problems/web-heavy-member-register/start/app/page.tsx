import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Member cards</h1>
      <ul>
        <li>
          <Link href="/members/m-07" prefetch={false}>Card m-07</Link>
        </li>
        <li>
          <Link href="/members/m-12" prefetch={false}>Card m-12</Link>
        </li>
        <li>
          <Link href="/members/m-31" prefetch={false}>Card m-31</Link>
        </li>
      </ul>
    </main>
  );
}
