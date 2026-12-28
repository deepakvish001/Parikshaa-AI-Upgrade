import { read, remove, write } from "./disk.js";

export function addFee(fee) {
  const before = read("fees.json");
  const fees = JSON.parse(before);
  fees.push(fee);
  write("fees.copy.json", before);
  write("fees.json", JSON.stringify(fees, null, 2));
  remove("fees.copy.json");
}
