import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Nothing at this address</h1>
      <Link href="/">Go to the first page</Link>
    </main>
  );
}
