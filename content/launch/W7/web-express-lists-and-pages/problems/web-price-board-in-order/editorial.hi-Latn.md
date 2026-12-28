## Idea

Kram ek hi sawaal ke jawabon se banta hai: **in do kitabon me pehle kaun?** Poora jawab do, barabar kitabon ke liye bhi, to kram har baar ek hi hoga. Baaki sirf dhyaan hai: field ka naam kaun de sakta hai, aur kiski list hilaayi ja rahi hai.

## Ek-ek kadam

**1. Kaun sa field?** Ek minus hatao, phir naam ko allowed naamon ki chhoti list me dhoondho. Kram khud ek jaankari hai. Jo `cost` se sort kare use dikh jaata hai ki stall ko kaun si kitabein sasti mili, chahe jawab me `cost` kahin na ho.

```js
const ALLOWED = ["price", "title", "year"];
if (!ALLOWED.includes(field)) { /* 400 */ }
```

`includes` poori value compare karta hai, isliye `constructor`, khaali text, aur do baar bheje `sort` se mili list, sab apne aap fail hote hain.

**2. Pehle barabar wale.** Dono values ek jaisi hon to `id` faisla karti hai, aur minus ki yahan nahi chalti:

```js
if (x === y) return a.id - b.id;
const up = x < y ? -1 : 1;
return down ? -up : up;
```

Itni mehnat kyun? Jaise hi ye list pages me kategi, barabar price wali kitabein dheele kram me do pages par aa sakti hain ya kisi par nahi.

**3. Titles chhote letters me.** `<` ke liye har bada letter har chhote letter se pehle hai, isliye `atlas` `Zoology` ke bhi peeche chala jaata.

**4. Copy ko sort karo.** `sort` usi list ko hilaata hai jis par call hua, aur `books` tab tak jeeti hai jab tak server. `[...list].sort(…)` ya `toSorted` footpath ko nahi chhedta.

## Aam galtiyan

- **Minus ke liye `reverse()`.** Ye barabar kitabon ko bhi ulta kar deta hai.
- **`field in book`.** Ye wo sab allow karta hai jo kitab me ho, aaj `cost`, kal phone number. Ye `constructor` ko bhi haan kehta hai.
- **Usi list ko sort karna.** Pehli request par kuch nahi dikhta; agle buyer ko dikhta hai.

Database me yahi niyam "order by price descending, id ascending" padha jaata hai, aur wahan bhi field ka naam aapki list se aana chahiye, seedhe caller se kabhi nahi.

## Poora solution

[[code-tabs]]
