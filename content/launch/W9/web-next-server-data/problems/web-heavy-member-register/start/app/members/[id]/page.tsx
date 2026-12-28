import { MemberLine } from "@/components/member-line";
import { getMember } from "@/lib/members";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = await getMember(id);
  if (member === null) return <p>Ask at the office for your number.</p>;
  return (
    <ul>
      <li>
        {member.treks} treks, from {member.village}
      </li>
      <li>
        {member.partner === null ? "Walks alone" : <>Walks with <MemberLine id={member.partner} /></>}
      </li>
      <li>
        Card of <MemberLine id={id} />
      </li>
    </ul>
  );
}
