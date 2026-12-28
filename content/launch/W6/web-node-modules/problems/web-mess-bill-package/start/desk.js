import { monthBill, oneDay } from "./src/bill.js";

const [days] = process.argv.slice(2);

if (days === undefined) console.log(`Mess desk: ₹${oneDay()} a day`);
else console.log(`${days} days: ₹${monthBill(Number(days))}`);
