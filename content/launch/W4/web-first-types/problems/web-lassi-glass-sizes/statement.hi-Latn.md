**`sizes.ts` theek karo: size aur taste ko literal union types do aur jo galtiyan dikhein unhe sudhaaro.** Page medium glass ke `₹0` maangta hai, bina kisi error ke.

`Size` abhi `string` hai, isliye galat spelling bhi chalti hai. Literal union sirf gine-chune shabd leta hai; `|` matlab "ya":

```ts
type Light = "red" | "amber" | "green";
```

1. `Size` ko `small`, `medium` aur `large` me se ek banao, aur `Taste` ko `plain`, `sweet` aur `salted` me se ek.
2. Ab TypeScript functions me teen chook dhoondh leta hai. Har ek ko theek karo.

| Size | Daam |
|---|---|
| `small` | 30 |
| `medium` | 45 |
| `large` | 60 |

| Swaad | Upar |
|---|---|
| `plain` | `nothing` |
| `sweet` | `malai` |
| `salted` | `roasted cumin` |

**One size bigger** button `bigger` ko bulata hai: small se medium, medium se large, aur large wahi large rehta hai.

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi. `sizes.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Page medium salted lassi par khulta hai: `₹45` aur `On top: roasted cumin`.
