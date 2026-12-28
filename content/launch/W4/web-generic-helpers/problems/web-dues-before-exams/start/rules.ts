// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { bills, fines } from "./data";
import type { LibraryFine } from "./data";
import { late, leftToPay } from "./dues";

// Any item with `due`, `amount` and `paid` will do, even a kind that data.ts does not know.
const deposits = [{ sport: "Badminton", due: "2026-03-01", amount: 100, paid: 0 }];
export const sport: string = late(deposits, "2026-03-10")[0].sport;
export const money: number = leftToPay(deposits) + leftToPay([...fines, ...bills]);

// What comes back is still a fine, or still a bill.
export const shelf: string = late(fines, "2026-03-10")[0].shelf;
// @ts-expect-error A hostel bill has no shelf.
export const noShelf = late(bills, "2026-03-10")[0].shelf;

const notes = [{ due: "2026-03-01", amount: 100 }];
// @ts-expect-error A note has no `paid`, so nobody can say what is left.
late(notes, "2026-03-10");
// @ts-expect-error The same for the money.
leftToPay(notes);

// @ts-expect-error `leftToPay` gives a number and needs no type of its own, so there is none to fill in here.
leftToPay<LibraryFine>([]);
