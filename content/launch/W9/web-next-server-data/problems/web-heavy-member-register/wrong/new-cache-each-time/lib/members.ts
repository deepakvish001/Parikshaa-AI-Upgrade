import { cache } from "react";
import { openRegister, type Member } from "./register";

export async function getMember(id: string): Promise<Member | null> {
  const lookUp = cache(async () => openRegister(id));
  return lookUp();
}
