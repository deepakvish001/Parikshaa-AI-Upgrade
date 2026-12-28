import { findByKey, insertRequest, listRequests, SameKeyError, type BagRequest } from "./store";

/** Keeps a request, and gives it. A key that was seen before gives the request of that time. */
export async function requestBags(key: string, hospital: string, bags: number): Promise<BagRequest> {
  const same = (await listRequests()).find((r) => r.hospital === hospital && r.bags === bags);
  if (same !== undefined) return same;
  try {
    return await insertRequest({ key, hospital, bags });
  } catch (error) {
    const earlier = error instanceof SameKeyError ? await findByKey(key) : null;
    if (earlier === null) throw error;
    return earlier;
  }
}
