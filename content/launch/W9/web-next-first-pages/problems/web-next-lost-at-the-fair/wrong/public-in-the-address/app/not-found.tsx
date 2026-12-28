import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <img src="/public/empty-loom.svg" alt="An empty loom" />
      <h1>No stall at this address</h1>
      <p>Please check the address, or start again from the gate.</p>
      <p>
        <Link href="/">Back to the fair</Link>
      </p>
    </main>
  );
}
