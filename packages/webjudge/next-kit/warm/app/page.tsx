import Image from "next/image";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { Suspense } from "react";
import { Box } from "@/components/box";
import { add } from "./actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <main>
      <h1>{q ?? (await headers()).get("host")}</h1>
      <p>{(await cookies()).get("a")?.value}</p>
      <Image src="/dot.svg" alt="" width={10} height={10} />
      <Link href="/1">One</Link>
      <Suspense fallback={null}>
        <Box add={add} />
      </Suspense>
    </main>
  );
}
