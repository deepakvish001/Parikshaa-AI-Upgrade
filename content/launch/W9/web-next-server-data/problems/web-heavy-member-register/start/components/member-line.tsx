import { getMember } from "@/lib/members";

export async function MemberLine({ id }: { id: string }) {
  const member = await getMember(id);
  return <b>{member === null ? "nobody" : member.name}</b>;
}
