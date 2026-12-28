import { NoticeBoard } from "@/components/notice-board";
import { getNotices } from "@/lib/notices";

export const dynamic = "force-dynamic";

export default async function Page() {
  return (
    <main>
      <h1>Notices from the wards</h1>
      <NoticeBoard notices={await getNotices()} />
    </main>
  );
}
