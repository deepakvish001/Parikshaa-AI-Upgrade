Shanti Nagar ka office likhta hai ki paani ka tanker kahan tak pahuncha. Board har stop par `undefined` bolta hai. **`types.ts`, `status.ts` aur `desk.ts` theek karo.** Baaki files fixed hain.

1. **`types.ts`.** Office `waiting`, `coming` ya `filled` likhta hai. Par `enum` apni hi values banata hai, yahan `0`, `1` aur `2`. `Status` ko teeno shabdon ka union banao.
2. **`status.ts`.** Ek hi `StatusText` object sab stops ke liye hai, aur pichhle stop ka time yaad rakhta hai. `statusLine` ko seedha-saada function banao, bina class ke.
3. **`desk.ts`.** Page sab kuch yahin se leta hai. Types `Status` aur `Stop` bhi aage do. Page chalte waqt type hota nahi, isliye aage dene me `type` shabd lagta hai:

```ts
import type { Bus } from "./bus"; // use a type here
export type { Bus } from "./bus"; // hand it on
```

| `status` | Text |
|---|---|
| `waiting` | `Still to come` |
| `coming` | `On the way` |
| `filled` | `Tanks filled` |

- `minutes` ho to comma aur time aata hai: `On the way, 10 min`. `0` bhi time hai: `0 min`.
- 60 minutes se: `1 h 35 min`. Poore ghanton me minutes nahi: `1 h`.
- `minutes` na ho to sirf shabd.

`promise.ts` sirf types jaanchta hai. Apni files me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** **Morning** round `Tanks filled` se shuru hota hai aur `Still to come` par khatam; `1 of 5` stops par paani hai.
