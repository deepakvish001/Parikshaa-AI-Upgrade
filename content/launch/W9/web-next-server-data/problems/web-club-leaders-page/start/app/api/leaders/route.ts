import { readRoster } from "@/lib/roster";

export async function GET() {
  const rows = await readRoster();
  const leaders = rows
    .filter((row) => !row.away)
    .sort((a, b) => b.treks - a.treks)
    .map(({ name, village, treks }) => ({ name, village, treks }));
  return Response.json(leaders);
}
