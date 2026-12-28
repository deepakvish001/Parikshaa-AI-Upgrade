export interface Member {
  id: string;
  name: string;
  village: string;
  treks: number;
  /** The number of the member they always walk with, if there is one. */
  partner: string | null;
}

const shared = globalThis as typeof globalThis & { register?: { opened: number; members: Member[] } };
const register = (shared.register ??= {
  opened: 0,
  members: [
    { id: "m-07", name: "Devika Thapa", village: "Sarola", treks: 12, partner: "m-12" },
    { id: "m-12", name: "Farhan Lone", village: "Neelgaon", treks: 9, partner: "m-07" },
    { id: "m-31", name: "Joseph Kujur", village: "Upper Kheri", treks: 4, partner: null },
  ],
});

/** Fetches the heavy book, opens it, looks up one member, and carries it back. Somebody has to do this each time. */
export async function openRegister(id: string): Promise<Member | null> {
  register.opened += 1;
  await new Promise((resolve) => setTimeout(resolve, 20));
  const found = register.members.find((member) => member.id === id);
  return found === undefined ? null : { ...found };
}

export const opened = () => register.opened;
export const forgetOpened = () => void (register.opened = 0);
export function rename(id: string, name: string): void {
  for (const member of register.members) if (member.id === id) member.name = name;
}
