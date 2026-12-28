import { findByKey, insertRequest, SameKeyError, type BagRequest } from "./store";

/** Keeps a request, and gives it. A key that was seen before gives the request of that time. */
export async function requestBags(key: string, hospital: string, bags: number): Promise<BagRequest> {
  try {
    return await insertRequest({ key, hospital, bags });
  } catch (error) {
    const earlier = error instanceof SameKeyError ? await findByKey(key) : null;
    if (earlier === null) throw error;
    return earlier;
  }
}
