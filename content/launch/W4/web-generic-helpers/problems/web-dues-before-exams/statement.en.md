Before exams a student clears the late dues of library and hostel. Fines and bills differ, but both have `due`, `amount` and `paid`. **Write `late` and `leftToPay` in `dues.ts`.** The other files are fixed.

What is left on an item is `amount` less `paid`, and never below `0`.

- `late(items, today)` gives the items that are due **before** `today` and still have something left. One that is due today is not late. The oldest `due` comes first; the same day keeps the list's order.
- `leftToPay(items)` gives the money left on all of them, late or not; `0` for an empty list.

**The types must agree.** `late` hands items back, so a fine must still be a fine with its `shelf`. It takes any item with at least those three fields. `leftToPay` gives only a number: write it **without a type of its own**, so no `< >` after its name.

`rules.ts` holds calls that must be refused, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit does not pass with a type error. Do not use `any` or `as` in `dues.ts`.

**Example.** On 10 March two books are late, `Basic Thermodynamics, shelf T-41: ₹40` first, and `Mess, February, room 214: ₹900`. Late now: `₹970`. On 2 March nothing is late.
