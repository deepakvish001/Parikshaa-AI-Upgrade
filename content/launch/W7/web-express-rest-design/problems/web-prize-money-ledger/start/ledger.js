import { readFileSync } from "node:fs";

// The ledger as the accounts clerk keeps it. Times are India time, though they do not say so.
const ledger = JSON.parse(readFileSync("ledger.json", "utf8"));

export function prizeRows() {
  return ledger.prizes;
}

// The prize with this number, or undefined.
export function prizeRow(id) {
  return ledger.prizes.find((row) => row.prize_id === id);
}

export function paymentRows() {
  return ledger.payments;
}
