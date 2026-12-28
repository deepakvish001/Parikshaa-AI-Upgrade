export interface Donor {
  name: string;
  mobile: string;
  group: string;
}

const shared = globalThis as typeof globalThis & { cardDonors?: Donor[] };
const donors: Donor[] = (shared.cardDonors ??= [
  { name: "Leela Menon", mobile: "9400011223", group: "B+" },
  { name: "Arif Khan", mobile: "7300055661", group: "O-" },
]);

export async function countDonors(): Promise<number> {
  return donors.length;
}

export async function saveDonor(donor: Donor): Promise<void> {
  donors.push(donor);
}
