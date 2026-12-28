import { TREKS, inUnit } from "@/lib/treks";
import { unitForVisitor } from "@/lib/unit";

// For the watch app, which is no web page.
export async function GET() {
  const unit = await unitForVisitor();
  return Response.json(TREKS.map(({ name, km }) => ({ name, distance: inUnit(km, unit) })));
}
