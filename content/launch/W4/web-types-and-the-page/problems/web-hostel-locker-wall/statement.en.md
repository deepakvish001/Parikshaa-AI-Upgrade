Students of Gulmohar Hostel pick lockers for the term. **Finish the function `listen` in `wall.ts`.** The other files are fixed.

Every locker is a button of class `locker` inside `#wall`. It carries its number in `data-number` and its rent in `data-rent`. **A locker that costs nothing has no `data-rent`.**

- A click on a locker picks it, and the next click on it lets it go. `aria-pressed` is `true` on a picked locker and `false` on the others.
- After each click `#picked` shows the text that `pickedText` in `rent.ts` makes from all picked lockers, **smallest number first**: `Lockers 2, 9, 10: ₹140 a month`.
- A click may land on the number or the rent inside the button. It counts for the locker.
- A click between the lockers, or on a row's name, changes nothing.
- Locker `0` is a locker like any other.
- **Show the lockers by the stairs** adds two lockers long after `listen` has run. They must answer too.

**The types must agree.** Submit does not pass while there is a type error. Do not silence it: no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** A click on locker 4 gives `Locker 4: ₹40 a month`. A second click on it gives `No locker picked.`
