## Idea

Pipeline apne stages upar se neeche chalati hai, aur har stage ko sirf wahi dikhta hai jo pichle ne diya. Isliye ye problem **order** ki hai: report ko ek vaakya me bolo, aur stages usi vaakya ke order me likho.

> Mahine ke pours lo, har member ke jodo, jinke kaafi hain unhe rakho, sabse zyada wale ko pehle rakho, `top` ke baad kaat do.

## Ek-ek kadam

**1. Mahine ke pours.** Dono sire gine jaate hain, isliye `$gte` aur `$lte`. `YYYY-MM-DD` me likha din text ki tarah sort karo to bhi samay ke order me hi aata hai.

```js
{ $match: { day: { $gte: from, $lte: to } } }
```

**2. Har member ka jod:** `$group`, `_id: "$member"` ke saath.

**3. Jinke kaafi hain unhe rakho.**

```js
{ $match: { litres: { $gte: atLeast } } }
```

Stage wahi hai jo pehle tha, par ab group ke baad khada hai. Isliye yahan `litres` member ka kul jod hai, ek pour nahi. SQL aata ho to: group se pehle ka `$match` `WHERE` hai, baad ka `HAVING`.

**4. Sort karo, phir kaato.**

```js
{ $sort: { litres: -1, _id: 1 } },
{ $limit: top },
```

`-1` matlab bade se chhota. `_id` yahan member number hai, aur litres barabar hon to wahi faisla karta hai.

**5. Sahi naam.** `{ $project: { _id: 0, member: "$_id", litres: 1 } }` `_id` ko naya naam deta hai.

## Sort ki doosri field kyun zaroori hai

Sirf `litres` se sort karo, to MongoDB barabar litres wale members ko kisi bhi order me de sakta hai, aur agli baar kisi aur order me. Uske baad limit ho, to koi member aaj board par hoga aur kal gayab, bina naye doodh ke. **Jis sort ke baad limit ho, use aakhir me aisi field chahiye jo kabhi barabar na ho.**

## Aam galtiyan

- **`atLeast` pehle `$match` me.** Ye 20 litres wale akele pours maangta hai. Roz 7 litres laane wala member kho jaata hai.
- **`$sort` se pehle `$limit`.** Ye koi bhi teen members rakhta hai, phir unhe order me lagata hai. Group se pehle ho to aur bura: sirf teen pours judte hain.
- **`$gte` ki jagah `$gt`.** Theek 20 litres kaafi hai.

## Poora solution

[[code-tabs]]
