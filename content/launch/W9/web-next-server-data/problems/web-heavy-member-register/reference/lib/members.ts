import { cache } from "react";
import { openRegister, type Member } from "./register";

/** A member by their number, or null. Within one visit, a number is looked up once. */
export const getMember = cache(async (id: string): Promise<Member | null> => openRegister(id));
