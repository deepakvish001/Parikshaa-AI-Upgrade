**`steps.ts` me `Steps` ko dobara likho, taaki har type ke liye chale**: ek generic back-forward history class. Rangoli board aur naam ka field **Back** aur **Forward** ke liye ise use karte hain, par abhi ye sirf text jaanti hai aur aage nahi ja sakti. Baaki files fixed hain.

Class type le sakti hai, aur `implements` se compiler jaanchta hai ki interface ka kuch na chhoote:

```ts
class Box<T> implements Holder<T> {
  constructor(private item: T) {}
}
const box = new Box<number>(5); // here T is number
```

`class Steps<T> implements Trail<T>` likho; `Trail` `types.ts` me hai. Wo `new Steps<T>(first, keep, same)` se banta hai.

- `now` abhi ki value hai, shuru me `first`.
- `put(value)` `value` ko naya `now` banata hai. Aage ka sab hat jaata hai.
- `back()` aur `forward()` ek value peeche ya aage jaate hain. Koi na ho to kuch nahi hota.
- `canBack` aur `canForward` batate hain ki koi hai ya nahi.
- Zyada se zyada `keep` values rehti hain, `now` bhi unme hai. Ek aur aaye to sabse purani gayi.
- `same(a, b)` batata hai ki do values barabar hain kya. Ye na mile to `Object.is`. `now` ke barabar value daalne se kuch nahi badalta.
- `undefined` bhi value hai: bina naam ka design.

Bahar se sirf `Trail` ke members dikhein. `promise.ts` sirf types jaanchta hai. `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Naam `Diwali`, phir `Pongal`. **Name back** `Diwali` dikhata hai, **Name forward** `Pongal`.
