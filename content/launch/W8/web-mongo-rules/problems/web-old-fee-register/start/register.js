// One good receipt of the collection `receipts`:
//
//   { _id: 1, receiptNo: "F-101", paidOn: "2026-04-06", cls: "6B", amount: 1200 }

/** Runs at every start, before the first request: tidies the old receipts and sets the rules. */
export async function prepare(db) {
}

/** A promise of the list of all receipts that break the rules now. */
export async function brokenReceipts(db) {
  return [];
}
