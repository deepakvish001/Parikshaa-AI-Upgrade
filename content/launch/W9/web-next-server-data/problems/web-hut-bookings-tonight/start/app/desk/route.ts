import { setAnswer } from "@/lib/huts";

// For trying things out: POST {"hut": "lake", "answer": ["Night Owls"]}, or "answer": "silent"
export async function POST(request: Request) {
  const { hut, answer } = (await request.json()) as { hut: string; answer: string[] | "silent" };
  setAnswer(hut, answer);
  return Response.json({ hut, answer });
}
