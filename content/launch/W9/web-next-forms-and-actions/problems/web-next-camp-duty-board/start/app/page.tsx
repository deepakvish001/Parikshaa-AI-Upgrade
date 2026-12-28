import { DutyBoard } from "@/components/duty-board";
import { listDuties } from "@/lib/duties";

export default async function Page() {
  return (
    <main>
      <h1>Sunday&apos;s duties</h1>
      <p className="note">You are Nisha, a volunteer.</p>
      <DutyBoard duties={await listDuties()} />
    </main>
  );
}
