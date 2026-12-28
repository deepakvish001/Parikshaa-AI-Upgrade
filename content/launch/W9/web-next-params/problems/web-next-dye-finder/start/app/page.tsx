import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Colours that come from the earth</h1>
      <p>Twelve dyes are for sale at the fair, by the hundred grams.</p>
      <p>
        <Link href="/dyes">Find a dye</Link>
      </p>
    </main>
  );
}
