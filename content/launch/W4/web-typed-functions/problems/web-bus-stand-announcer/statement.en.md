At Kolhapur bus stand every gate has its own announcer. You tick the ready buses, and the loudspeaker says one line. **In `announcer.ts`, write the type `Announce` and the function `announcer`.** The other files are fixed; `main.ts` shows how both are used.

`announcer("Gate 2")` does not give a line. It gives **a function**, and that function gives a line each time it is called. `Announce` is its type: it takes **any number of route names**, one after another, and gives a text. So `announce()`, `announce("Gokak")` and `announce("Gokak", "Panaji")` are all right.

What the line says:

- One name: `Gate 2, call 1: Gokak`
- More names, in the order given, with commas and an `and` before the last: `Gate 2, call 2: Belagavi, Gokak and Panaji`
- No name: `Gate 2: no bus now`. This takes no call number.

Every announcer counts its own calls, from 1. A second announcer starts at 1 again, even for the same gate: that is what "Change shift" does.

`rules.ts` holds lines the types must refuse, each under `@ts-expect-error`. A line that gets through is an error, and Submit fails. Do not use `any` or `as` in `announcer.ts`.

**Example.** Tick Pune and Satara at Gate 1 and announce: `Gate 1, call 1: Pune and Satara`. Announce again and the number is 2.
