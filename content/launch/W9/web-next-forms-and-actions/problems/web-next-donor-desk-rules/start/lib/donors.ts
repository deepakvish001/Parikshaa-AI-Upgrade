export interface Donor {
  id: number;
  name: string;
  age: number;
  weight: number;
}

const shared = globalThis as typeof globalThis & { campDonors?: Donor[] };
const donors: Donor[] = (shared.campDonors ??= [{ id: 1, name: "Meher Irani", age: 34, weight: 58 }]);

export async function listDonors(): Promise<Donor[]> {
  return [...donors];
}

export async function addDonor(donor: Omit<Donor, "id">): Promise<void> {
  donors.push({ id: donors.length + 1, ...donor });
}
