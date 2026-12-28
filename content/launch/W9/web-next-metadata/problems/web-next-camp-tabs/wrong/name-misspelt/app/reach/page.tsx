import Link from "next/link";

export const metaData = {
  title: "How to reach the camp",
  description: "Buses, parking and the way to the Town Hall.",
};

export default function ReachPage() {
  return (
    <main>
      <h1>How to reach us</h1>
      <p>Bus 12 and bus 31 stop at the Town Hall. Parking is behind the library.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/reach">How to reach us</Link>
        <Link href="/after">After you give blood</Link>
      </nav>
    </main>
  );
}
