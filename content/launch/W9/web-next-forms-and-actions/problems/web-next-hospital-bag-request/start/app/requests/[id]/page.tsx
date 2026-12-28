import Link from "next/link";
import { notFound } from "next/navigation";
import { findRequest } from "@/lib/store";

export default async function RequestPage({ params }: { params: Promise<{ id: string }> }) {
  const request = await findRequest(Number((await params).id));
  if (request === null) notFound();
  return (
    <main>
      <h1>{`Request ${request.id} is with us`}</h1>
      <p className="big">{`${request.hospital}: ${request.bags} bags`}</p>
      <nav>
        <Link href="/">All requests</Link>
        <Link href="/new">Ask for more</Link>
      </nav>
    </main>
  );
}
