import { revalidateTag } from "next/cache";
import { HEADLINES } from "@/lib/front-page";
import { addHeadline } from "@/lib/headlines";

/** The program of the printing house sends its headlines here. */
export async function POST(request: Request) {
  const { title, ward } = await request.json();
  const headline = await addHeadline(String(title), String(ward));
  revalidateTag(HEADLINES, "max");
  return Response.json(headline, { status: 201 });
}
