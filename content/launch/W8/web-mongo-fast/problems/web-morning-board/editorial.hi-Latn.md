## Idea

Page tab dheema hota hai jab wo bahut baar poochta hai, bahut zyada maangta hai, ya aisi cheezein maangta hai jo phir phenk deta hai. Diya gaya board teeno karta hai:

| Kya karta tha | Chakkar | Kya chahiye tha |
|---|---|---|
| har naam ke liye ek `findOne` | 24 | naamon ki do lists |
| saare waiting jobs, sirf `.length` ke liye | 1 | ek number |
| poore jobs, photos ke saath | 1 | chaar fields |

Baarah rows, 26 chakkar. Apne laptop par kisi ko pata nahi chalta. Jab database do millisecond door doosri building me ho aur sau rows hon, tab sabko chalta hai. Ise **N + 1 problem** kehte hain: list ke liye ek query, phir uski N rows me har ek ke liye ek aur.

## Ek-ek kadam

**1. Jobs, sirf jo dikhta hai.** Projection fields ke naam batata hai. Database ab bhi poora job padhta hai, par photos wahin rehti hain.

**2. Saare naam ek sawaal me.** `{ _id: { $in: ids } }` page ke har customer ko deta hai. Jawab ke baare me do baatein: do jobs wala customer **ek hi baar** aata hai, aur order `ids` wala **nahi** hota. Isliye unhe `_id` se ek `Map` me rakho aur har ek ko usme dekho.

**3. Database ko ginne do.** `countDocuments` ek number bhejta hai, 36 jobs nahi.

**4. Jahan ho sake, saath me.** Naamon ki do lists aur ginti ko ek doosre ki zaroorat nahi, isliye `Promise.all` unhe ek saath bhejta hai. Isse intezaar bachta hai, chakkar nahi.

**5. Kuch na milna bhi ek jawab hai.** `map.get(id) ?? null` bina technician wale job aur ja chuke customer, dono ko sambhalta hai.

## $in ya $lookup?

`$lookup` yahi kaam ek chakkar me karta hai, aur wo bhi sahi hai. Tab do baaton ka dhyaan rakho: `$unwind` us row ko gira deta hai jiska saathi nahi mila, jab tak `preserveNullAndEmptyArrays: true` na kaho; aur jude hue documents poore aate hain jab tak projection na do. `$in` me list chhoti rehni chahiye, jaise yahan ek page ki rows.

## Aam galtiyan

- **Unhi `findOne` ke upar `Promise.all`.** Tez lagta hai, par database ko utni hi commands milti hain.
- Jagah `i` wale job ke liye **`names[i]`**.
- **`toArray()` aur phir `.length`.**

## Poora solution

[[code-tabs]]
