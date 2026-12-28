import { connection } from "next/server";
import { countCalls } from "@/lib/bank";

export async function GET(): Promise<Response> {
  await connection();
  return Response.json(countCalls());
}
