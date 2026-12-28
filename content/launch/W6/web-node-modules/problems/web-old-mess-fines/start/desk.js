import fineFor, { noteFor } from "./mess/fines.js";

let total = 0;
for (const word of process.argv.slice(2)) {
  const [date, meal] = word.split(":");
  const fine = fineFor(date, meal);
  console.log(`${date} ${meal ?? "dinner"}: ${fine === null ? "no fine" : `₹${fine}`}`);
  total += fine ?? 0;
}
console.log(`Total: ₹${total}`);
console.log(noteFor(total));
