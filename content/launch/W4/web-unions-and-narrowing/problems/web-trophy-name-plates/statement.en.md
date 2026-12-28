Before Annual Day the school asks each captain which name goes on the cup. The answer is in `plate`, a `string | null` (see `cups.ts`): `null` means nobody has answered yet, and `""` means they did, and want the plate **blank**. **Write the three functions in `plates.ts`**. The other files are fixed.

1. `plateText(plate)` gives the words on the plate:
   - a name: `Engrave: Meena Das`, made by `engrave` from `cups.ts`
   - `""`: `Leave it blank`
   - `null`: `Still to ask`
2. `stillToAsk(cups)` gives the line above the cups, counting only those without an answer: `2 still to ask: Carrom, Table tennis`. When there is none: `Nothing left to ask`.
3. `answerFrom(typed, blank)` gives the new `plate` when someone types or ticks:
   - box ticked: `""`, whatever is typed
   - otherwise the name, without spaces at its ends
   - field empty, or only spaces: `null`, for the answer was taken back

**The types must agree.** The file you get has a type error, and two plates say `Engrave: null`. Submit does not pass while it is there. In `plates.ts` write no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** Type `Imran Ali` for Carrom: the plate says `Engrave: Imran Ali`, and the line `1 still to ask: Table tennis`.
