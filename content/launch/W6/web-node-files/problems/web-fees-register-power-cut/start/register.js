import { read, write } from "./disk.js";

export function addFee(fee) {
  const fees = JSON.parse(read("fees.json"));
  fees.push(fee);
  write("fees.json", JSON.stringify(fees, null, 2));
}
