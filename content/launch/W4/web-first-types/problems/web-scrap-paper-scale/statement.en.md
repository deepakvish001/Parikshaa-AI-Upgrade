**In `weigh.ts`, correct the first values, so that all three functions give the right kind of result.** They add up bags of old paper. Bags of 12, 9 and 8 kilos make 29 kilos, but the page says `1298 kg`.

You need not write a type everywhere. The first value already gives a name its type:

```ts
let runs = 0;       // from now on a number
let team = "Blue";  // from now on a string
let out = false;    // from now on a boolean
```

(`bags: number[]` means "a list of numbers". It is right as it is.)

| Function | Gives |
|---|---|
| `total` | the kilos of all bags together |
| `heavy` | how many bags weigh more than 10 kilos |
| `isFull` | `true` from 40 kilos on, otherwise `false` |

**At the start there is no error in `weigh.ts`.** The errors stand in `main.ts`, where a text arrives and a number is needed. The cause is further back, in the file you may change.

Write no type after `let`: the first value is enough. In `weigh.ts`, do not use `any`, `as` or a `@ts-` comment. `promise.ts` only checks what the three functions give.

**Example.** For the Sharma house the page shows `29 kg`, one bag over 10 kg, and `Room for more`. A house with no bags shows `0 kg`.
