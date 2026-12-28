Someone added a fourth kind of notice, `postponed`, to `notices.ts`. The two functions that read a notice never heard of it: the board now asks for money, `Tank cleaning: pay ₹undefined`, and hangs that notice in the wrong place. **Repair `text` in `text.ts` and `urgency` in `urgency.ts`.** The other files are fixed.

| `kind` | `text` gives | `urgency` gives |
|---|---|---|
| `postponed` | `Tank cleaning: moved to Friday` | `1` |
| `repair` | `Lift 2: closed for 3 h` | `2` |
| `meeting` | `Yearly meeting: Sunday, in the hall` | `3` |
| `dues` | `Parking fee: pay ₹450` | `4` |

- `newDay` is missing until a new day is fixed. Then the text is `Holi lunch: put off, no new day yet`.
- **The next new kind must not slip through.** `guard.ts` has a function `unreachable`. In both functions, handle all four kinds and end with a call of `unreachable(notice)`. If a kind is left over, the compiler names it there.

**The types must agree.** Submit does not pass while there is a type error. Write no `any`, no `as` and no `@ts-` comment.

**Example.** The A wing board shows, from the top: `Tank cleaning: moved to Friday`, `Lift 2: closed for 3 h`, `Yearly meeting: Sunday, in the hall`, `Parking fee: pay ₹450`.
