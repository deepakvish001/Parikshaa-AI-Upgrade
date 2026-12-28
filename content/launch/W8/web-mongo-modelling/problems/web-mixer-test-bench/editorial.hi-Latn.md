## Idea

Saari readings ek document me hon to uska koi ant nahi. Har reading ka ek document ho to laakhon chhote documents bante hain, har ek ka apna `_id` aur har index me apni jagah. Dono ke beech hai **ek group jiska ant hai**: ek bench ka ek ghanta. Das second me ek reading, to usme zyada se zyada 360, phir naya shuru.

Group me wo bhi hai jo log poochte hain: ginti, jod, sabse kam aur sabse zyada. Din ka page zyada se zyada 24 chhote results padhta hai, aur lists chhod deta hai.

## Ek-ek kadam

**1. `_id` reading se banao.** Bench aur ghanta document ka naam hain. Ghanta `hourOf` se aata hai, kyunki `04:45Z` aur `10:15+05:30` ek hi pal hain.

**2. Update karo, ya banao.** `upsert: true` ke saath ghante ki pehli reading document banati hai, aur baaki sab use badalti hain:

```js
{
  $setOnInsert: { bench, hour },
  $inc: { count: 1, sum: temp },
  $min: { min: temp }, $max: { max: temp },
  $push: { readings: { at: new Date(at), temp } },
}
```

Jo field abhi hai hi nahi, us par `$inc` 0 se shuru karta hai, aur `$min` aur `$max` wahi value le lete hain. Isliye `-4` turant sahi "sabse zyada" hai.

**3. Average padhte waqt nikalo:** `sum / count`. Akela average nayi reading nahi jod sakta, kyunki use pata nahi ki wo kitni readings ka hai.

## `_id` kyun zaroori hai

Ek hi pal ki do pehli readings, dono ko kuch nahi milta, aur dono insert karna chahti hain. `_id` unique hota hai, isliye ek hi insert jeet sakta hai. Doosre ko MongoDB khud dobara chalata hai, aur wo update ban jaata hai. `{ bench, hour }` jaisa filter ho aur unique index na ho, to ek ghante ke **do** documents ban sakte hain.

## Group kitna bada ho?

| Group | Readings | Kiske liye theek |
|---|---|---|
| ek minute | 6 | documents zyada kam nahi hote |
| ek ghanta | 360 | ghante aur din wale pages |
| ek mahina | lagbhag 260,000 | bahut bada: har write ek bhaari document par kaam karta hai |

Wo chuno jo saath me padha jaata hai aur kuch sau tak rehta hai. MongoDB me **time series collections** bhi hain, jo ye grouping khud karte hain.

## Aam galtiyan

- **Padhna, badalna, wapas likhna.** Ek saath aayi readings kho jaati hain.
- **Pehle 13 letters ko ghanta maanna.** Tab tak sahi jab tak koi meter `Z` na bheje.
- Sabse zyada ke liye **0 se shuru karna**.
- Jo page sirf numbers dikhata hai, use **poori list bhejna**.

## Poora solution

[[code-tabs]]
