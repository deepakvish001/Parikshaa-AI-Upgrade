Beej ki van kheton aur dukaanon par jaati hai, aur har stop ka ek label banta hai. Abhi har label kehta hai `undefined, PIN undefined`. **`label.ts` theek karo: type `Stop`, aur functions `label` aur `villages`.** Baaki files fixed hain.

Ek field me poora object bhi reh sakta hai. Tab ek type doosre ke andar hota hai, aur use do dots se padhte hain:

```ts
type Cover = { colour: string };
type Book = { title: string; cover: Cover };
// book.cover.colour
```

`places.ts` kholo: farm aur shop do alag types hain, aur dono usi `label` me jaate hain. Object kisi type me tab fit hota hai jab usme type ke maange hue fields hon. Baaki fields se koi dikkat nahi.

- `Stop` sirf wahi maangta hai jo label padhta hai: ek `place`, jisme `village` aur `pin` hain, dono text.
- `label(stop)` ye shabd deta hai: `Kesla, PIN 461111`.
- `villages(stops)` batata hai ki list me kitne alag gaon hain, number me. Do stops ek hi gaon me tabhi hain jab gaon ka naam **aur** PIN dono same hon. Khaali list par `0`.

`promise.ts` jaanchta hai ki `Stop` isse zyada kuch na maange. `label.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Monday ko Ramdayal Uikey ke khet aur dukaan Kisan Beej Bhandar, dono ka label `Kesla, PIN 461111` hai. Is round me paanch stops hain, aur page kehta hai `Villages on this round: 3`.
