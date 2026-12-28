import { cache } from "react";
import { openRegister, type Member } from "./register";

const lookUp = cache(async (query: { id: string }) => openRegister(query.id));

export async function getMember(id: string): Promise<Member | null> {
  return lookUp({ id });
}
