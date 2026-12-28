// The office calls this address after it has changed a camp.
export async function POST(request: Request): Promise<Response> {
  const { slug, urgent } = (await request.json()) as { slug: string; urgent?: boolean };
  return Response.json({ slug, urgent: urgent === true });
}
