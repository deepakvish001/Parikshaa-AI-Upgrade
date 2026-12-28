import { connection } from "next/server";
import { countReads } from "@/lib/office";

export async function GET(): Promise<Response> {
  await connection();
  return Response.json(countReads());
}
