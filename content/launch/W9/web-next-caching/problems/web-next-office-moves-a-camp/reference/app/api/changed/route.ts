import { revalidateTag } from "next/cache";

// The office calls this address after it has changed a camp.
export async function POST(request: Request): Promise<Response> {
  const { slug, urgent } = (await request.json()) as { slug: string; urgent?: boolean };
  // "max": the kept answer may be shown once more while the new one is fetched. Urgent: never again.
  const profile = urgent === true ? { expire: 0 } : "max";
  revalidateTag(`camp:${slug}`, profile);
  revalidateTag("camps", profile);
  return Response.json({ slug, urgent: urgent === true });
}
