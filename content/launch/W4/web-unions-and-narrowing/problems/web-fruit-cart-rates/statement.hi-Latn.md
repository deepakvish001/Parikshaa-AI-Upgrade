**`rate.ts` me function `rateText` likho**, jo rate board par ek phal ke saamne ka text deta hai. Baaki files fixed hain.

Pehle `fruits.ts` kholo: `price` ek `number` hai ya ek `string`.

| `price` | Text |
|---|---|
| number `40` | `₹40 a kg, ₹20 for half` |
| text `"ask at the cart"` | `ask at the cart` |

- Number 1 kg ka rate hai. Doosri rakam uski aadhi hai.
- Number `0` bhi ek price hai: `₹0 a kg, ₹0 for half`.
- Text waise hi dikhta hai jaisa likha hai, chahe usme digits hon. `"2 for 90"` `2 for 90` hi rehta hai, aur `"5550142"`, yaani phone number, `5550142` hi rehta hai.

**Types sahi baithne chahiye.** Jo file milti hai usme type error hai, aur page wahi dikhata hai jiski wo chetavni deta hai: `₹NaN`. Jab tak error hai, Submit pass nahi hota. Use chhupao mat: `rate.ts` me na `any`, na `as`, na `@ts-` comment.

**Example.** **Morning** me board Guava ke saamne `₹60 a kg, ₹30 for half` aur Pineapple ke saamne `2 for 90` kehta hai.
