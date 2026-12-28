import { headlineReads } from "@/lib/headlines";
import { savedReads } from "@/lib/readers";
import { riverAsked } from "@/lib/river-office";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ headlineReads: headlineReads(), savedReads: savedReads(), riverAsked: riverAsked() });
}
