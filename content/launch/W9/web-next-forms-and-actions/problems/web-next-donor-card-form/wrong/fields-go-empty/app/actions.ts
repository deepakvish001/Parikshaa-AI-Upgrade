"use server";

import { revalidatePath } from "next/cache";
import { saveDonor } from "@/lib/donors";
import { GROUPS } from "@/lib/groups";

export interface FormState {
  errors: { name?: string; mobile?: string; group?: string };
  typed: { name: string; mobile: string; group: string };
  thanks: string;
}

export async function register(_before: FormState, formData: FormData): Promise<FormState> {
  const typed = {
    name: String(formData.get("name") ?? ""),
    mobile: String(formData.get("mobile") ?? ""),
    group: String(formData.get("group") ?? ""),
  };
  const name = typed.name.trim();
  const mobile = typed.mobile.replaceAll(" ", "");

  const errors: FormState["errors"] = {};
  if (name === "") errors.name = "Write your name.";
  if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = "Write a mobile number of 10 digits.";
  if (!GROUPS.includes(typed.group)) errors.group = "Choose a blood group.";
  if (Object.keys(errors).length > 0) return { errors, typed: { name: "", mobile: "", group: "" }, thanks: "" };

  await saveDonor({ name, mobile, group: typed.group });
  revalidatePath("/");
  return { errors: {}, typed: { name: "", mobile: "", group: "" }, thanks: `Thank you, ${name}. We will call ${mobile}.` };
}
