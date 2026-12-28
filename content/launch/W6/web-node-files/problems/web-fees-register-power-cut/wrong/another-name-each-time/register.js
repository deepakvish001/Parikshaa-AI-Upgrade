import { read, rename, write } from "./disk.js";

export function addFee(fee) {
  const fees = JSON.parse(read("fees.json"));
  fees.push(fee);
  const beside = `fees-${Date.now()}.json`;
  write(beside, JSON.stringify(fees, null, 2));
  rename(beside, "fees.json");
}
