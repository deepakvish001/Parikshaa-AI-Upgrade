import { openRegister, type Member } from "./register";

const seen = new Map<string, Promise<Member | null>>();

export function getMember(id: string): Promise<Member | null> {
  let member = seen.get(id);
  if (member === undefined) {
    member = openRegister(id);
    seen.set(id, member);
  }
  return member;
}
