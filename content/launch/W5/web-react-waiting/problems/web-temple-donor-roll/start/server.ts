import { turn } from "./practice-line";

export interface Donor {
  id: number;
  name: string;
  place: string;
  /** Rupees. */
  gift: number;
}

export interface DonorPage {
  donors: Donor[];
  /** No page comes after this one. */
  last: boolean;
}

// The latest gift stands first. Two donors here have the same name.
const roll: Donor[] = [
  { id: 210, name: "Kaveri Rao", place: "Market Street", gift: 501 },
  { id: 209, name: "Joseph D'Mello", place: "Church Lane", gift: 1100 },
  { id: 208, name: "Meera Nair", place: "Lake View", gift: 251 },
  { id: 207, name: "Imran Shaikh", place: "Station Road", gift: 2100 },
  { id: 206, name: "Tenzin Dolma", place: "Upper Bazaar", gift: 751 },
  { id: 205, name: "Harpreet Gill", place: "Mill Colony", gift: 5100 },
  { id: 204, name: "Sunita Oraon", place: "River Side", gift: 101 },
  { id: 203, name: "Arun Pillai", place: "Lake View", gift: 1001 },
  { id: 202, name: "Meera Nair", place: "Mill Colony", gift: 3100 },
  { id: 201, name: "Bikash Das", place: "Old Fort", gift: 351 },
];

const SIZE = 4;

function cut(page: number): DonorPage {
  return { donors: roll.slice((page - 1) * SIZE, page * SIZE), last: page * SIZE >= roll.length };
}

/** Page 1, as it was when this page opened. */
export const firstPage = cut(1);

/** Page 2, 3 and so on, cut from the roll as it is when the answer goes out. The promise can fail. */
export async function donorPage(page: number): Promise<DonorPage> {
  await turn();
  return cut(page);
}

/** Practice line only: somebody gives, and every other gift moves one place down. */
export function newGift() {
  roll.unshift({ id: roll[0]!.id + 1, name: "Lata Kulkarni", place: "Temple Road", gift: 1500 });
}
