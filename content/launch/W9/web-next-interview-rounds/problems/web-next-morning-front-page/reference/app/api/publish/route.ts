import { revalidateTag } from "next/cache";
import { HEADLINES } from "@/lib/front-page";
import { addHeadline } from "@/lib/headlines";

/** The program of the printing house sends its headlines here. */
export async function POST(request: Request) {
  const { title, ward } = await request.json();
  const headline = await addHeadline(String(title), String(ward));
  // updateTag is for server actions only. With "max", the next visitor would still get the old list.
  revalidateTag(HEADLINES, { expire: 0 });
  return Response.json(headline, { status: 201 });
}
