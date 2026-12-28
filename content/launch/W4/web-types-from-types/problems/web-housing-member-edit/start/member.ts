import type { Member } from "./data";

// Typed by hand when flats still had plain numbers and nobody asked about vehicles.
export interface MemberCard {
  name: string;
  flat: number;
  stays: string;
}

export interface Change {
  id?: string;
  name?: string;
  flat?: number;
  stays?: string;
  note?: string;
}

export type EditForm = Change;

export const labels: { [field: string]: string } = {
  name: "Name",
  flat: "Flat",
  stays: "Stays as",
  note: "Note for the office",
};

export function board(members: readonly Member[], stays: string): MemberCard[] {
  return members
    .filter((member) => member.stays === stays)
    .map((member) => ({ name: member.name, flat: Number(member.flat), stays: member.stays }));
}

export function applyChange(member: Member, change: Change): Member {
  return { ...member, ...change };
}
