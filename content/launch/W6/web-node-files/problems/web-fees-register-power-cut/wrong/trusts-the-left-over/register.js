import { read, rename, write } from "./disk.js";

function load() {
  try {
    return JSON.parse(read("fees.new.json"));
  } catch {
    return JSON.parse(read("fees.json"));
  }
}

export function addFee(fee) {
  const fees = load();
  fees.push(fee);
  write("fees.new.json", JSON.stringify(fees, null, 2));
  rename("fees.new.json", "fees.json");
}
