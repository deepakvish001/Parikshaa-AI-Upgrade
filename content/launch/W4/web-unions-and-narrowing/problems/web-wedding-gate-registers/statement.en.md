At Meera and Joseph's wedding each side kept its own register. Meera's side wrote one line for each guest, Joseph's side one line for each family. The gate needs one list. **Write the three functions in `gate.ts`.** The other files are fixed.

Open `registers.ts` first. An `Entry` is a `Guest` or a `Family`, and no field says which one it is. A guest entry always has the key `phone`, even when nothing is noted there.

**`line(entry)`** gives the text:

| Entry | Text |
|---|---|
| guest | `Asha Menon, phone 55510 34500` |
| guest, phone `undefined` or `""` | `Ravi Nair, no phone` |
| family | `Pillai family from Karur, count 5` |
| family, village `""` | `Iyer family from somewhere, count 4` |

**`heads(entry)`** gives how many people come: `1` for a guest, `count` for a family. A count of `0` stays `0`: nobody has said yes yet.

**`gateList(guests, families)`** gives one list of both, by name from A to Z.

**The types must agree.** The file you get asks every entry for a phone, and that is a type error. Submit does not pass while there is one. Write no `any`, no `as` and no `@ts-` comment.

**Example.** For **Haldi** the page says `People to expect: 10`, and the list goes from `Asha Menon, phone 55510 34500` to `Zoya Khan, phone 55510 20011`, with both families between them.
