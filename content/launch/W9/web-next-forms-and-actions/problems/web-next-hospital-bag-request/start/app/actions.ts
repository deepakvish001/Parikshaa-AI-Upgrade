"use server";

import { redirect } from "next/navigation";
import { requestBags } from "@/lib/request-bags";

export async function sendRequest(formData: FormData): Promise<void> {
  const hospital = String(formData.get("hospital") ?? "").trim();
  const bags = Number(formData.get("bags"));
  if (hospital === "" || !Number.isInteger(bags) || bags < 1) return;

  const request = await requestBags("", hospital, bags);
  redirect(`/requests/${request.id}`);
}
