// The stall has a place for STALL_PLACES listings. With LEDGER_LOST=yes the store itself is broken.
const places = Number(process.env.STALL_PLACES ?? 5);
const listings = [];

export const all = () => listings;

/** Keeps a listing and gives it back with its `id`. When no place is free it throws an error with the code STALL_FULL. */
export async function add(listing) {
  if (process.env.LEDGER_LOST === "yes") throw new Error("the ledger of stall 7 is lost");
  if (listings.length >= places) throw Object.assign(new Error("No place is free"), { code: "STALL_FULL" });
  const kept = { id: listings.length + 1, ...listing };
  listings.push(kept);
  return kept;
}
