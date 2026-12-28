## Idea

Aaj ka box chaar fields wala ek object hai. Ek click ek field badalta hai. Tum jo set karte ho, React use poori nayi state maanta hai, isliye poora box dena hai: purani fields aur badli hui field. Aur object naya hona chahiye, kyunki purana kisi aur ka bhi hai. Yahan wo usual box hai.

## Kadam dar kadam

**1. Usual box se shuru karo.**

```jsx
const [box, setBox] = useState(usual);
```

Ab `box` aur `usual` ek hi object hain. Abhi kuch copy nahi hua. Ye theek hai, jab tak koi usme likhta nahi.

**2. Har badlav ke liye ek hi function likho.**

```jsx
const change = (part) => setBox({ ...box, ...part });
```

`...box` aaj ke box ki chaaron fields copy karta hai. `...part` uske baad aata hai, isliye badli hui field jeetti hai. Ulta likho to purani value jeet jaayegi.

**3. Har button apna hissa batata hai.**

```jsx
onClick={() => change({ rice: "full" })}
```

Rotis ka naya number purane se nikalta hai: `change({ rotis: box.rotis + 1 })`. Pickle ke liye ulta: `change({ pickle: !box.pickle })`.

**4. Wapas jaana ek line hai.** `setBox(usual)` isliye chalta hai ki `usual` ko kisi ne chhua nahi. Slip aur dabe hue buttons `box` se nikalte hain, isliye wo khud peeche aate hain.

## Aam galtiyan

- **Sirf badli hui field set karna.** `setBox({ pickle: true })` ke baad box me na rotis hain na rice. Slip tab kehti hai `undefined rotis`.
- **Galat box copy karna.** `{ ...usual, ...part }` ek click tak sahi lagta hai. Doosre click par pehli choice gayab hai.
- **Object badal kar wahi phir set karna.** `box.rotis += 1` ke baad bhi object wahi hai. React milaata hai, koi fark nahi dekhta, aur kuch nahi banata.
- **Pehle badalna, baad me copy karna.** Page to chalta hai, par likha `usual` me gaya. Usual box ki line dekho: wo bhi badal gayi, aur wapas jaane ka raasta nahi bacha.

## Poora solution

[[code-tabs]]
