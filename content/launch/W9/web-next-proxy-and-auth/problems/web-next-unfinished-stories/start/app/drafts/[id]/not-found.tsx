import Link from "next/link";

export default function NoSuchDraft() {
  return (
    <>
      <h1>No such draft</h1>
      <p>It was thrown away, or there never was one at this address.</p>
      <Link href="/drafts">All my drafts</Link>
    </>
  );
}
