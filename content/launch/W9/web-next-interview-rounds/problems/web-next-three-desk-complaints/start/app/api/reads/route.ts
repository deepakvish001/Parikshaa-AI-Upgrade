import { noticeReads } from "@/lib/notices";
import { officeCount } from "@/lib/town-office";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ noticeReads: noticeReads(), ...officeCount() });
}
