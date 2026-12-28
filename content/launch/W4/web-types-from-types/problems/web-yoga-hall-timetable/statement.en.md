A yoga hall has two slots a day, and each has a name such as `Mon morning`. Meera's class is on Thursday morning, yet the page says `Free to book`. The plan was typed by hand, and any text gets in as a name. **Mend `week.ts`.** The other files are fixed.

- `SlotKey` is a day, a space and a slot, made from `Day` and `Slot` in `hall.ts`: 14 names.
- `plan` keeps its ten entries, under right names; a wrong name must be an error. The plan must still know each value: `main.ts` reads `plan["Sat morning"].teacher` with no test before it.
- `ask(key)` gives `Free to book` when nothing is planned, `Closed`, or the class, such as `Farhan, mats left: 6`. With `0` mats left it is `Meera, full`.
- `freeSlots()` gives the names with nothing planned, day by day, morning before evening. Closed or full is not free. Work them out: **no free slot's name** may stand in `week.ts`.

`rules.ts` holds lines that must be refused, each under `@ts-expect-error`. If one gets through, that comment is an error, and Submit does not pass. In `week.ts` use no `any`, and no `as` other than `as const`.

**Example.** Ask for `Thu` and `morning`: `Thu morning: Meera, mats left: 9`. The first free slot of the week is `Tue evening`.
