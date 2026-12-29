**`weigh.ts` me pehli values theek karo, taaki teeno functions sahi kism ka result dein.** Ye purane kaagaz ke bags jodte hain. 12, 9 aur 8 kilo ke bags milkar 29 kilo hain, par page `1298 kg` kehta hai.

Har jagah type likhna zaroori nahi. Pehli value hi naam ko uska type de deti hai:

```ts
let runs = 0;       // from now on a number
let team = "Blue";  // from now on a string
let out = false;    // from now on a boolean
```

(`bags: number[]` ka matlab hai "numbers ki list". Wo jaisa hai, sahi hai.)

| Function | Kya deta hai |
|---|---|
| `total` | saare bags ke kilo mila kar |
| `heavy` | kitne bags 10 kilo se zyada ke hain |
| `isFull` | 40 kilo se `true`, warna `false` |

**Shuru me `weigh.ts` me koi error nahi hai.** Errors `main.ts` me hain, jahan text aa raha hai aur number chahiye. Wajah peeche hai, us file me jise tum badal sakte ho.

`let` ke baad koi type mat likho: pehli value kaafi hai. `weigh.ts` me `any`, `as` ya `@ts-` comment mat lagao. `promise.ts` sirf dekhti hai ki teeno functions kya dete hain.

**Example.** Sharma ghar ke liye page `29 kg` dikhata hai, 10 kg se upar ek bag, aur `Room for more`. Jis ghar me koi bag nahi, wahan `0 kg`.
