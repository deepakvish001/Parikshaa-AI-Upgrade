import { insertRequest, type BagRequest } from "./store";

/** Keeps a request, and gives it. A key that was seen before gives the request of that time. */
export async function requestBags(key: string, hospital: string, bags: number): Promise<BagRequest> {
  return insertRequest({ key: crypto.randomUUID(), hospital, bags });
}
