## Idea

Jab list ya object prop hota hai, tumhare component ko uski copy nahi milti. Use wahi list milti hai jo parent ke paas hai. Use padhna theek hai. Use badloge to wo un sabke liye badal jaati hai jo use karte hain, aur yahan Order of play bhi use karta hai. Isliye pehle apni list banao, aur kaam us par karo.

## Kadam dar kadam

**1. List copy karo, phir copy ko sort karo.** `[...players]` ek nayi list hai jisme wahi players hain. Phir `sort` sirf is nayi list ka order badalta hai:

```jsx
const best = [...players].sort((a, b) => b.points - a.points).slice(0, 3);
```

`b.points - a.points` sabse zyada points ko pehle rakhta hai. `slice(0, 3)` teen leta hai, ya kam jab utne hon hi nahi.

**2. Usse ek text banao.**

```jsx
const text = best.map((player) => `${player.name} ${player.points}`).join(", ");
```

`join` comma sirf do players ke beech lagata hai, isliye do players par bhi sab waise hi chalta hai jaise teen par.

**3. Object ko dot se padho.** `{match.place}` aur `{match.boards}` ek text aur ek number hain. Akela `{match}` page ko rok deta hai: React poora object nahi dikha sakta.

Naye browsers me `players.toSorted(…)` bhi hai, jo khud hi nayi list deta hai.

## Aam galtiyan

- **`players.sort(…)`.** Best three sahi hain, par Order of play ab Rukhsar se shuru hota hai. `sort` usi list ko badalta hai jis par use chalaya, aur wo list parent ki hai. `reverse` aur `splice` bhi yahi karte hain.
- **Sort se pehle kaatna.** `players.slice(0, 3)` pehle khelne wale teen leta hai. Friday ko ittefaq se wahi best three hain. Saturday ko nahi.
- **Points ko text ki tarah sort karna.** Text me 9 ko 36 se bada maana jaata hai, kyunki 9, 3 se bada hai. Phir Saturday ko Harpreet 9 points se jeet jaata hai.
- **`best[2].name`.** Sunday ko sirf do ne khela, `best[2]` `undefined` hai, aur page khaali ho jaata hai.

## Poora solution

[[code-tabs]]
