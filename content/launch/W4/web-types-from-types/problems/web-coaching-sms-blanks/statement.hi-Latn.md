**`sms.ts` me type `Blanks` aur function `fill` likho**, jo SMS ke blanks bharein, taaki chhoota blank "class at undefined" nahi balki type error bane. Baaki files fixed hain.

- `Blanks<T>` template `T` ke blanks ke naam deta hai, sirf chhote letters me. `"Test in {subject} on {day}"` ke liye `"subject" | "day"`; blank na ho to `never`.
- `fill(template, values)` poora message deta hai. `values` me har blank ka text hota hai. Koi chhoota ya galat likha ho to type error. Bina blank wala template `{}` ke saath bulaya jaata hai.
  - Jo blank do baar aata hai wo do baar bharta hai.
  - Khaali value apne blank ko waisa hi chhodti hai, `{name}`.
  - Value jaisi hai waisi hi jaati hai. Wo `{time}` ya `$&` ho to parent wahi padhte hain.

**`infer`** se type poochh sakti hai ki text kaisa dikhta hai, aur uske ek hisse ko naam de sakti hai:

```ts
type Day<T> = T extends `${infer D} at ${string}` ? D : never;
```

`Day<"Monday at 5">` hai `"Monday"`. Aisi type bache hue text par khud ko bhi laga sakti hai.

`fill` ke andar `const given: Record<string, string> = values` se tum kisi bhi naam se value dekh sakte ho.

`rules.ts` me aisi calls hain jinhe tumhari types ko rokna hai, har ek `@ts-expect-error` ke neeche. `sms.ts` me `any` ya `as` mat lagao.

**Example.** `Hello {name}, class at {time}` me `Ishita` aur `5 pm` daalo to `Hello Ishita, class at 5 pm` milta hai.
