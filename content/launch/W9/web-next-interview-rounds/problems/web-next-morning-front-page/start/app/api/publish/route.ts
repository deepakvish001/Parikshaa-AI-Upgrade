import { addHeadline } from "@/lib/headlines";

/** The program of the printing house sends its headlines here. */
export async function POST(request: Request) {
  const { title, ward } = await request.json();
  return Response.json(await addHeadline(String(title), String(ward)), { status: 201 });
}
