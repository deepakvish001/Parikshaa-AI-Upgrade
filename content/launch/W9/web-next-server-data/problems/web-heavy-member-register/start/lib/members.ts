import { openRegister, type Member } from "./register";

/** A member by their number, or null. */
export async function getMember(id: string): Promise<Member | null> {
  return openRegister(id);
}
