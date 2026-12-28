## Idea

Report ke teen hisse hain: **har** mahine ki ek line, ek jod jo line-dar-line **badhta** hai, aur ek result jo collection me **rakha** jaata hai. Pipeline teeno kar sakti hai, aur uska aakhri stage likhta hai.

## Ek-ek kadam

**1. Har mahine ke litres.** 1 April se agle 1 April tak filter karo, par wo agla din khud nahi, aur us mahine se group karo jo India ki ghadi dikhati hai. Isse sirf wo mahine milte hain jinme doodh aaya.

**2. Bina doodh wale mahine.** Jo cheez andar aayi hi nahi, group uski line nahi de sakta. Isliye baarah mahine khud lao, har ek 0 litres ke saath:

```js
{ $unionWith: { pipeline: [{ $documents: empty }] } },
{ $group: { _id: "$_id", litres: { $sum: "$litres" } } },
```

May ab do baar hai, 16.5 ke saath aur 0 ke saath. Doosra group unhe jod deta hai: 16.5 + 0. June ke paas sirf uska 0 hai. Asli dates par aise gaps `$densify` bhi bhar sakta hai.

**3. Badhta hua jod.** Window function har document ko aisi value deta hai jo uske padosiyon se banti hai, aur saare documents bane rehte hain:

```js
{ $setWindowFields: {
  sortBy: { _id: 1 },
  output: { total: { $sum: "$litres", window: { documents: ["unbounded", "current"] } } },
} }
```

Window pehle document se is document tak jaati hai. `window` ke bina har page poore saal ka jod dikhata.

**4. Ledger me.**

```js
{ $merge: { into: "ledger", on: "_id", whenMatched: "merge", whenNotMatched: "insert" } }
```

Is `_id` ka page pehle se hai to uski `litres` aur `total` fields badal jaati hain aur baaki sab rehti hain, `signedBy` bhi. Nahi hai to page naya banta hai. `_id` mahina hi hai, isliye do baar band karne se do pages nahi ban sakte.

## `$out` ya `$merge`?

`$out: "ledger"` purani collection ki jagah nayi rakh deta hai: doosre saal aur saare signatures gaye. Ye us report ke liye sahi hai jo har baar poori banti hai. `$merge` sirf wo documents badalta hai jo pipeline laati hai.

## Aam galtiyan

- **`toArray()` nahi.** `aggregate` sirf ek cursor deta hai. Jab tak use koi padhta nahi, kuch chalta nahi aur kuch likha nahi jaata, chahe aakhir me usse kuch nikalta na ho.
- **`whenMatched: "replace"`**: numbers sahi hain aur signature gayab.
- **Sirf doodh wale mahine.** Gaps ke alawa, jis page ka iklauta pour kaat diya gaya wo apna purana number rakhta hai.
- **Server ki ghadi ke mahine.** 1 April, 05:15 ka doodh March ka page bana deta hai.

## Poora solution

[[code-tabs]]
