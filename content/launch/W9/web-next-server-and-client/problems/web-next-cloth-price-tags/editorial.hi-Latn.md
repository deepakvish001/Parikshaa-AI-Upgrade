## Idea

Server component aur client component do alag machines par chalte hain. Unke beech ke props server par pack hote hain, bheje jaate hain, aur browser me khulte hain. Isliye prop aisi cheez honi chahiye jo pack ho sake.

| Diya ja sakta hai | Nahi diya ja sakta |
|---|---|
| text, number, `true`, `null` | function |
| list aur saade objects | tumhari apni class ka object |
| `Date`, `Map`, `Set` | |
| bana hua JSX | |

Function code hota hai. Uska result bhejna aasan hai, khud code bhejna nahi. Isiliye React error dekar ruk jaata hai. Dhyan do: offers wale `Set` se kabhi dikkat thi hi nahi.

## Kadam dar kadam

**1. Log padho.** Wo props dikhata hai aur galat wale par nishan lagata hai: `label: function`. Baaki reh sakte hain.

**2. Socho function kise chahiye.** List ko, jab bhi choice badle. Wo use seedha import kar sakti hai:

```tsx
import { priceLabel, type Unit } from "@/lib/price";
```

Code `import` se us paar jaata hai, data props se. `lib/price.ts` me koi raaz nahi hai aur use server se kuch nahi chahiye, isliye wo browser ki script me jaa sakti hai.

**3. Prop hata do**: page se, type se aur component se.

Ek doosra achha tareeka bhi hai: page khud `priceLabel` ko call kare aur har kapde ke dono text de, `metre` aur `saree`. Tab browser ko price ka koi code milta hi nahi. Ye tab achha hai jab function bada ho ya use koi raaz chahiye ho.

## Aam galtiyan

- **Page ke upar `"use client"`.** Tab page browser ke liye bhi hai, aur wo `lib/cloths.ts` se data nahi le sakta. Site build nahi hoti.
- **`Object.keys(offers)` ya `JSON.stringify(offers)`.** Koi is tarah `Set` ko "saada data" banata hai aur use khaali list ya `{}` milta hai. Page chalta hai, par saare offers gayab. `Set` ko jaisa hai waisa do, ya `[...offers]`.
- **Server par sirf metre wala label bana.** Tab choice badalne se kuch nahi badalta.
- **Component me hisaab ki copy.** `Math.floor` se ikat ₹4,648 ki jagah ₹4,647 ho jaata hai. Ek rule ek hi jagah rehna chahiye.
- **Function me `"use server"`**, jaisa error ka lamba roop sujhata hai. Usse wo network par jaane wali call ban jaata hai. Wo form save karne ke liye hai, price likhne ke liye nahi.

[[code-tabs]]
