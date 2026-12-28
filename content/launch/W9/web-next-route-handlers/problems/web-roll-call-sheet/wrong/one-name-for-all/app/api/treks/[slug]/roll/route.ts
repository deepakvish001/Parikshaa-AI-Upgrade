import { rollOf } from "@/lib/roll";

/** A value as CSV wants it: in quotes when it holds a comma, a quote or a line break. */
const cell = (value: string): string => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const walkers = await rollOf(slug);
  if (walkers === undefined) return Response.json({ error: "There is no such trek" }, { status: 404 });

  const rows = [["Name", "Village", "Note"], ...walkers.map((walker) => [walker.name, walker.village, walker.note])];
  const sheet = rows.map((row) => row.map(cell).join(",")).join("\n");
  return new Response(sheet, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="chandni-pass-roll.csv"`,
    },
  });
}
