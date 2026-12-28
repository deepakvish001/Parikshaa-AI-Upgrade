import { readFileSync } from "node:fs";

const connections = JSON.parse(readFileSync("connections.json", "utf8"));
const receipts = JSON.parse(readFileSync("receipts.json", "utf8"));

export const allConnections = () => connections;
export const allReceipts = () => receipts;
export const findConnection = (no) => connections.find((connection) => connection.consumerNo === no);
export const receiptsOf = (no) => receipts.filter((receipt) => receipt.consumerNo === no);

export function writeReceipt(entry) {
  const receipt = { no: Math.max(0, ...receipts.map((other) => other.no)) + 1, ...entry };
  receipts.push(receipt);
  return receipt;
}
