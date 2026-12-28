import Link from "next/link";

export const metadata = { robots: { index: false } };

export default function ThanksPage() {
  return (
    <main>
      <h1>Thank you, you are registered</h1>
      <p>Please bring a photo card on the day.</p>
      <Link href="/">All camps</Link>
    </main>
  );
}
