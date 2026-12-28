import { read, remove, rename, write } from "./disk.js";

export function addFee(fee) {
  const fees = JSON.parse(read("fees.json"));
  fees.push(fee);
  write("fees.new.json", JSON.stringify(fees, null, 2));
  remove("fees.json");
  rename("fees.new.json", "fees.json");
}
