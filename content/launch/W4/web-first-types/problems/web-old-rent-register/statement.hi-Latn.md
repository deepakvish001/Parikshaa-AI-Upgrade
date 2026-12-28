Shanti Niwas ke kiraye ek purane computer se aate hain: kuch entries number hain, kuch text, aur kuch dono nahi. Room 2 se `₹145050` maange ja rahe hain, aur koi error wajah nahi batata. **`readable` aur `amount` ko `amount.ts` me theek karo**; baaki files fixed hain.

`any` compiler ko band kar deta hai. `unknown` bhi har value leta hai, par jab tak tum poochh na lo ki wo hai kya, use istemal nahi kar sakte:

```ts
function shout(x: unknown): string {
  if (typeof x === "string") return x.toUpperCase();
  return "not a text";
}
```

1. Dono parameters ko `unknown` banao. Ab compiler dikhata hai ki code kahan entry par bina poochhe bharosa karta hai.
2. `readable` batata hai ki entry me rakam hai ya nahi. `amount` use asli number bana kar deta hai. Page `amount` ko tabhi bulata hai jab `readable` haan kahe.

| Entry | Padhi ja sakti hai? |
|---|---|
| number, `0` bhi | haan, par `NaN` nahi |
| text jo poora ka poora number ho, jaise `"1450"` ya `"  900 "` | haan |
| koi aur text, khaali ya sirf spaces wala bhi | nahi |
| baaki sab, jaise `null` ya `true` | nahi |

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi page par nahi chalta. `any`, `as` ya `@ts-` comment `amount.ts` me mat lagao.

**Example.** **Ground floor** par rooms `₹1250`, `₹1500`, `₹950` aur `cannot be read` dikhate hain, aur total `₹3700` hai.
