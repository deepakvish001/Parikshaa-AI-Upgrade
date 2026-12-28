import Link from "next/link";
import { listRequests } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Page() {
  const requests = await listRequests();
  return (
    <main>
      <h1>Requests of the hospitals</h1>
      <ul className="rows">
        {requests.map((request) => (
          <li key={request.id}>{`${request.id}. ${request.hospital}: ${request.bags} bags`}</li>
        ))}
      </ul>
      <Link href="/new">Ask for bags</Link>
    </main>
  );
}
