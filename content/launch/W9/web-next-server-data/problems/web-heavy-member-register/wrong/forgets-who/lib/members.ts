import { cache } from "react";
import { openRegister, type Member } from "./register";

const page = cache((): { member?: Promise<Member | null> } => ({}));

export async function getMember(id: string): Promise<Member | null> {
  return (page().member ??= openRegister(id));
}
