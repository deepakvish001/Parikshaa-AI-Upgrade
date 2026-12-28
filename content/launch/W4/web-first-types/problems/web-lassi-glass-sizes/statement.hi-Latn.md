Gopal ke lassi corner par teen sizes aur teen swaad milte hain. Page medium glass ke `₹0` maangta hai, aur koi error wajah nahi batata. **`sizes.ts` theek karo**; baaki files fixed hain.

`Size` abhi `string` hai, isliye koi bhi shabd chalta hai, galat spelling wala bhi. Type kuch gine-chune shabdon me se ek bhi ho sakta hai. Khadi lakeer `|` ka matlab hai "ya":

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

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi page par nahi chalta. `any`, `as` ya `@ts-` comment `sizes.ts` me mat lagao.

**Example.** Page medium salted lassi par khulta hai: `₹45` aur `On top: roasted cumin`.
