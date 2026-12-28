An auto is free, riding, waiting, or to be paid. **Write the types `Ride` and `Action` and the function `meter` in `meter.ts`.** The other files are fixed.

Now every fact of a `Ride` may be missing, and the page shows `NaN` km. Give each `kind` its own facts, all needed:

- `free`: none
- `riding` and `waiting`: `from`, `km`, `minutes`
- `toPay`: the same three and `fare`

`meter(ride, action)` gives the next ride:

| `type`, its fact | Only when | Then |
|---|---|---|
| `start`, `from` | `free` | `riding`, 0 km, 0 minutes |
| `drive`, `km` | `riding` | adds these km |
| `halt` | `riding` | `waiting` |
| `goOn`, `minutes` | `waiting` | `riding`, adds these minutes |
| `finish` | `riding` | `toPay`, `fare` from `fareFor` (`fare.ts`) |
| `paid` | `toPay` | `free` |

- In any other state, give back **the very same `ride`**, no copy.
- Never change the old `ride`: `Undo` shows it again.

`uses.tsx` holds uses that must be right and uses that must be refused; both count. Submit does not pass with a type error. In `meter.ts`, `any`, `as` and `@ts-` notes are not allowed.

**Example.** Start at Station Road, drive 4 km and 2.5 km, halt, go on after 5 minutes, finish: `To pay: ₹144`.
