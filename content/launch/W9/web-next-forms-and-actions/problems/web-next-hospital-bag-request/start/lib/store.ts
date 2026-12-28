export interface BagRequest {
  id: number;
  key: string;
  hospital: string;
  bags: number;
}

/** What insertRequest throws when a request with this key is there already. */
export class SameKeyError extends Error {}

const shared = globalThis as typeof globalThis & { bagRequests?: BagRequest[] };
const requests: BagRequest[] = (shared.bagRequests ??= [{ id: 1, key: "first", hospital: "Civil Hospital", bags: 6 }]);
const slowly = () => new Promise((resolve) => setTimeout(resolve, 30));

/** Like a database table with a unique index on the key: of two with the same key, one gets in. */
export async function insertRequest(request: Omit<BagRequest, "id">): Promise<BagRequest> {
  await slowly();
  if (requests.some((r) => r.key === request.key)) throw new SameKeyError(request.key);
  const kept = { id: requests.length + 1, ...request };
  requests.push(kept);
  return kept;
}

export async function findByKey(key: string): Promise<BagRequest | null> {
  await slowly();
  return requests.find((r) => r.key === key) ?? null;
}

export async function findRequest(id: number): Promise<BagRequest | null> {
  return requests.find((r) => r.id === id) ?? null;
}

export async function listRequests(): Promise<BagRequest[]> {
  return [...requests];
}
