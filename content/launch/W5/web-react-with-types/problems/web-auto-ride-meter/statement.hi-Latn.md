Auto free hai, ride par hai, halt par ruka hai, ya paise ka intezaar kar raha hai. **`meter.ts` me types `Ride` aur `Action` aur function `meter` likho.** Baaki files fixed hain.

Abhi `Ride` ka har fact missing ho sakta hai, aur page `NaN` km dikhata hai. Har `kind` ko uske apne facts do, sab zaroori:

- `free`: koi nahi
- `riding` aur `waiting`: `from`, `km`, `minutes`
- `toPay`: wahi teen aur `fare`

`meter(ride, action)` agli ride deta hai:

| `type`, uska fact | Sirf jab | Phir |
|---|---|---|
| `start`, `from` | `free` | `riding`, 0 km, 0 minutes |
| `drive`, `km` | `riding` | ye km jodta hai |
| `halt` | `riding` | `waiting` |
| `goOn`, `minutes` | `waiting` | `riding`, ye minutes jodta hai |
| `finish` | `riding` | `toPay`, `fare` `fareFor` se (`fare.ts`) |
| `paid` | `toPay` | `free` |

- Kisi aur state me **wahi ka wahi `ride`** wapas do, copy nahi.
- Purani `ride` ko kabhi mat badlo: `Undo` use phir dikhata hai.

`uses.tsx` me kuch uses sahi hone chahiye aur kuch refuse hone chahiye; dono ginte hain. Type error ke saath Submit pass nahi hota. `meter.ts` me `any`, `as` aur `@ts-` notes allowed nahi hain.

**Example.** Station Road se start karo, 4 km aur 2.5 km chalo, halt karo, 5 minutes baad go on, finish: `To pay: ₹144`.
