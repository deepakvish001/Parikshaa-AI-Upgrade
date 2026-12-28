import { addItem, listItems } from "@/lib/store";

export async function GET(request: Request) {
  const place = new URL(request.url).searchParams.get("place");
  const items = await listItems();
  return Response.json(place === null ? items : items.filter((item) => item.place.toLowerCase() === place.toLowerCase()));
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: unknown; place?: unknown } | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const place = typeof body?.place === "string" ? body.place.trim() : "";
  if (name === "" || place === "") return Response.json({ error: "name and place are needed" }, { status: 200 });
  const item = await addItem(name, place);
  return Response.json(item, { status: 201, headers: { location: `/api/items/${item.id}` } });
}
