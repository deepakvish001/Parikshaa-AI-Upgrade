import type { Member } from "./data";

export type MemberCard = Pick<Member, "name" | "flat" | "stays">;
export type Change = Partial<Omit<Member, "id">>;
export type EditForm = Required<Change>;

export const labels: Record<keyof Change, string> = {
  name: "Name",
  flat: "Flat",
  stays: "Stays as",
  vehicles: "Vehicles",
  note: "Note for the office",
};

/** The cards for the board by the lift, with nothing on them that is only for the office. */
export function board(members: readonly Member[], stays: Member["stays"]): MemberCard[] {
  return members
    .filter((member) => member.stays === stays)
    .map((member) => ({ name: member.name, flat: member.flat, stays: member.stays }));
}

/** A new member with the change put over the old one. What is missing or `undefined` stays, and so does the id. */
export function applyChange(member: Member, change: Change): Member {
  return {
    id: member.id,
    name: change.name ?? member.name,
    flat: change.flat ?? member.flat,
    stays: change.stays ?? member.stays,
    vehicles: change.vehicles ?? member.vehicles,
    note: change.note ?? member.note,
  };
}
