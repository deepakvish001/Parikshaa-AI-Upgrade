## Idea

`map` har stop ke liye ek element lauta sakta hai, par yahan ek stop do rows ka hai. `tbody` aur `tr` ke beech `div` nahi aa sakta. Fragment aa sakta hai: wo dono rows ko saath rakhta hai aur page par kuch nahi chhodta. Key usi fragment par jaani chahiye, kyunki `map` jo lautata hai usme sabse bahar wahi hai.

## Ek ek kadam

**1. Do rows, ek key.** Chhota roop `<>` key nahi leta, isliye uska poora naam likho:

```jsx
import { Fragment } from "react";

{stops.map((stop) => (
  <Fragment key={stop.id}>
    <tr className="stop">…</tr>
    <tr className="parcels">…</tr>
  </Fragment>
))}
```

Ab React har stop ko uski `id` se pehchaanta hai. Route ulta hone par wo dono rows ko hilata hai, aur field apne text ke saath jaata hai.

**2. List ke andar list.** Doosri row ka apna `map` hai, `stop.parcels` par, aur key parcel ki `id` hai.

**3. Numbers.** Ek chhota function parcels ki kisi bhi list ko jod deta hai. Use ek stop ke liye bhi chalao, aur saare stops ke liye bhi:

```jsx
const all = stops.flatMap((stop) => stop.parcels);
```

## Aam galtiyan

- **Bahar `<>` aur keys rows par.** Khud fragments ki koi key nahi. React unhe jagah se milata hai, andar doosri rows paata hai aur unhe naye sire se banata hai. Likha hua text chala jaata hai.
- **Jagah ko key banana.** Field wahin rehta hai jahan tha, isliye remark ab kisi aur dukaan ke saath khada hai.
- **Boxes ki jagah parcels ginna.** `all.length` 6 hai, par boxes 13 hain.
- **Khaali `<ul>`** Das Medical ke liye. Pehle length dekho, phir `Only a visit` likho.

## Poora solution

[[code-tabs]]
