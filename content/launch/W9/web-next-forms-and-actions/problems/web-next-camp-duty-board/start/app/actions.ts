"use server";

import { revalidatePath } from "next/cache";
import { joinDuty, leaveDuty } from "@/lib/duties";

/** Joins or leaves a duty. Gives null when it went well, and otherwise what to tell the volunteer. */
export async function setDuty(id: number, join: boolean): Promise<string | null> {
  const problem = join ? await joinDuty(id) : await leaveDuty(id);
  revalidatePath("/");
  return problem;
}
